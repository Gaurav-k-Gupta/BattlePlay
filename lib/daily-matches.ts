import { prisma } from "@/lib/prisma";
import { buildDailyMatchesForIstDate } from "@/lib/match-schedule";

const DAILY_SYNC_LOCK_KEY = 84729103;

export type DailyMatchSyncResult = {
  dateKey: string;
  cancelledCount: number;
  createdCount: number;
};

/**
 * Atomically cancel stale previous-day matches with 0 registrations while leaving
 * populated past matches intact for admin settlement, then idempotently generate
 * today's full IST match schedule (paid every 30 min, 3 free matches/day).
 */
export async function syncDailyMatches(
  now: Date = new Date(),
  options: { skipPastSlots?: boolean } = {},
): Promise<DailyMatchSyncResult> {
  const skipPastSlots = options.skipPastSlots ?? true;
  const schedule = buildDailyMatchesForIstDate(now, {
    createdBy: "system:cron",
    minMatchTime: skipPastSlots ? now : undefined,
  });

  return prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(${DAILY_SYNC_LOCK_KEY})`;

    const cancelled = await tx.match.updateMany({
      where: {
        matchTime: { lt: schedule.start },
        status: { in: ["UPCOMING", "LIVE"] },
        registrations: { none: {} },
      },
      data: {
        status: "CANCELLED",
        lastEditedBy: "system:cron",
      },
    });

    const existingToday = await tx.match.findMany({
      where: {
        matchTime: { gte: schedule.start, lte: schedule.end },
      },
      select: { matchTime: true, category: true, gameType: true },
    });

    const existingKeys = new Set(
      existingToday.map((match) => `${match.matchTime.toISOString()}|${match.category}|${match.gameType}`),
    );

    const matchesToInsert = schedule.matches.filter((candidate) => {
      const timeIso = new Date(candidate.matchTime).toISOString();
      return !existingKeys.has(`${timeIso}|${candidate.category}|${candidate.gameType}`);
    });

    let createdCount = 0;
    if (matchesToInsert.length > 0) {
      const created = await tx.match.createMany({
        data: matchesToInsert,
        skipDuplicates: true,
      });
      createdCount = created.count;
    }

    return {
      dateKey: schedule.dateKey,
      cancelledCount: cancelled.count,
      createdCount,
    };
  });
}
