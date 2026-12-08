import { GameType, MatchCategory, MatchPaymentType, Prisma } from "../generated/prisma/client";

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

export type MatchTemplate = {
  slug: string;
  title: string;
  category: MatchCategory;
  gameType: GameType;
  paymentType: MatchPaymentType;
  map: string;
  entryFee: number;
  prizePool: number;
  prizePerFinish: number;
  winnerPrize: number;
  runnerUpPrize: number;
  placementPrizes?: Record<string, number>;
  lobbySize: number;
  description: string;
  rules: string;
};

export const PAID_MATCH_TEMPLATES: readonly MatchTemplate[] = [
  {
    slug: "full-map-solo",
    title: "Full Map Solo",
    category: MatchCategory.FULL_MAP,
    gameType: GameType.SOLO,
    paymentType: MatchPaymentType.PAID,
    map: "Bermuda",
    entryFee: 8,
    prizePool: 32,
    prizePerFinish: 7,
    winnerPrize: 25,
    runnerUpPrize: 7,
    lobbySize: 48,
    description: "Full Map Solo competitive lobby.",
    rules: "1. No teaming up.\n2. No hacks or third-party apps.\n3. Room details open 30 minutes before the match.",
  },
  {
    slug: "full-map-duo",
    title: "Full Map Duo",
    category: MatchCategory.FULL_MAP,
    gameType: GameType.DUO,
    paymentType: MatchPaymentType.PAID,
    map: "Bermuda",
    entryFee: 8,
    prizePool: 32,
    prizePerFinish: 7,
    winnerPrize: 25,
    runnerUpPrize: 7,
    lobbySize: 48,
    description: "Full Map Duo competitive lobby.",
    rules: "1. No teaming up with other duos.\n2. No hacks or third-party apps.\n3. Room details open 30 minutes before the match.",
  },
  {
    slug: "cs-1v1",
    title: "CS 1v1",
    category: MatchCategory.CS,
    gameType: GameType.SOLO,
    paymentType: MatchPaymentType.PAID,
    map: "Clash Squad",
    entryFee: 25,
    prizePool: 40,
    prizePerFinish: 0,
    winnerPrize: 40,
    runnerUpPrize: 0,
    lobbySize: 2,
    description: "CS 1v1 competitive lobby.",
    rules: "1. Standard Clash Squad rules.\n2. Fair play required. Room details open 30 minutes before the match.",
  },
  {
    slug: "cs-2v2",
    title: "CS 2v2",
    category: MatchCategory.CS,
    gameType: GameType.DUO,
    paymentType: MatchPaymentType.PAID,
    map: "Clash Squad",
    entryFee: 15,
    prizePool: 40,
    prizePerFinish: 0,
    winnerPrize: 40,
    runnerUpPrize: 0,
    lobbySize: 4,
    description: "CS 2v2 competitive lobby.",
    rules: "1. Standard Clash Squad rules.\n2. Fair play required. Room details open 30 minutes before the match.",
  },
  {
    slug: "lw-1v1",
    title: "LW 1v1",
    category: MatchCategory.LW,
    gameType: GameType.SOLO,
    paymentType: MatchPaymentType.PAID,
    map: "Iron Cage",
    entryFee: 25,
    prizePool: 40,
    prizePerFinish: 0,
    winnerPrize: 40,
    runnerUpPrize: 0,
    lobbySize: 2,
    description: "LW 1v1 competitive lobby.",
    rules: "1. Standard Lone Wolf rules.\n2. Fair play required. Room details open 30 minutes before the match.",
  },
  {
    slug: "lw-2v2",
    title: "LW 2v2",
    category: MatchCategory.LW,
    gameType: GameType.DUO,
    paymentType: MatchPaymentType.PAID,
    map: "Iron Cage",
    entryFee: 15,
    prizePool: 40,
    prizePerFinish: 0,
    winnerPrize: 40,
    runnerUpPrize: 0,
    lobbySize: 4,
    description: "LW 2v2 competitive lobby.",
    rules: "1. Standard Lone Wolf rules.\n2. Fair play required. Room details open 30 minutes before the match.",
  },
  {
    slug: "head-1v1",
    title: "Head 1v1",
    category: MatchCategory.HEAD,
    gameType: GameType.SOLO,
    paymentType: MatchPaymentType.PAID,
    map: "Clash Squad",
    entryFee: 25,
    prizePool: 40,
    prizePerFinish: 0,
    winnerPrize: 40,
    runnerUpPrize: 0,
    lobbySize: 2,
    description: "Head 1v1 competitive lobby.",
    rules: "1. Headshots only. Body shots will not count.\n2. Room details open 30 minutes before the match.",
  },
  {
    slug: "head-2v2",
    title: "Head 2v2",
    category: MatchCategory.HEAD,
    gameType: GameType.DUO,
    paymentType: MatchPaymentType.PAID,
    map: "Clash Squad",
    entryFee: 15,
    prizePool: 40,
    prizePerFinish: 0,
    winnerPrize: 40,
    runnerUpPrize: 0,
    lobbySize: 4,
    description: "Head 2v2 competitive lobby.",
    rules: "1. Headshots only. Body shots will not count.\n2. Room details open 30 minutes before the match.",
  },
  {
    slug: "lw-head-1v1",
    title: "LW Head 1v1",
    category: MatchCategory.LW_HEAD,
    gameType: GameType.SOLO,
    paymentType: MatchPaymentType.PAID,
    map: "Iron Cage",
    entryFee: 25,
    prizePool: 40,
    prizePerFinish: 0,
    winnerPrize: 40,
    runnerUpPrize: 0,
    lobbySize: 2,
    description: "LW Head 1v1 competitive lobby.",
    rules: "1. Lone Wolf mode, headshots only.\n2. Room details open 30 minutes before the match.",
  },
];

export const FREE_MATCH_TEMPLATE: MatchTemplate = {
  slug: "free",
  title: "Free Arena 300",
  category: MatchCategory.FREE,
  gameType: GameType.SOLO,
  paymentType: MatchPaymentType.FREE,
  map: "Bermuda",
  entryFee: 0,
  prizePool: 60,
  prizePerFinish: 0,
  winnerPrize: 20,
  runnerUpPrize: 10,
  placementPrizes: { "1": 20, "2": 10, "3": 10, "4": 10, "5": 10 },
  lobbySize: 300,
  description: "Free 300-player tournament. Top 5 players win tokens (#1: 20, #2-#5: 10 each).",
  rules: "1. Massive 300-player free lobby!\n2. Prize Pool: 60 Tokens (#1: 20, #2-#5: 10 each).\n3. No teaming, hacks, or third-party apps.\n4. Room details open 30 minutes before the match.",
};

export const FREE_MATCH_SLOTS_IST = [
  { hour: 12, minute: 0 },
  { hour: 17, minute: 0 },
  { hour: 21, minute: 0 },
] as const;

export function getIstDateParts(date: Date) {
  const shifted = new Date(date.getTime() + IST_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth(),
    day: shifted.getUTCDate(),
  };
}

export function createIstDate(year: number, month: number, day: number, hour: number, minute: number): Date {
  return new Date(Date.UTC(year, month, day, hour, minute, 0, 0) - IST_OFFSET_MS);
}

export function getIstDayBounds(date: Date) {
  const { year, month, day } = getIstDateParts(date);
  const start = createIstDate(year, month, day, 0, 0);
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000 - 1);
  const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { year, month, day, start, end, dateKey };
}

function toCreateInput(
  template: MatchTemplate,
  dateKey: string,
  hour: number,
  minute: number,
  matchTime: Date,
  createdBy: string,
): Prisma.MatchCreateManyInput {
  const hhmm = `${String(hour).padStart(2, "0")}${String(minute).padStart(2, "0")}`;
  return {
    id: `daily-${dateKey}-${hhmm}-${template.slug}`,
    title: template.title,
    description: template.description,
    gameType: template.gameType,
    category: template.category,
    paymentType: template.paymentType,
    map: template.map,
    entryFee: template.entryFee,
    prizePool: template.prizePool,
    prizePerFinish: template.prizePerFinish,
    winnerPrize: template.winnerPrize,
    runnerUpPrize: template.runnerUpPrize,
    placementPrizes: template.placementPrizes ?? Prisma.JsonNull,
    lobbySize: template.lobbySize,
    matchTime,
    rules: template.rules,
    status: "UPCOMING",
    createdBy,
  };
}

/**
 * Build the complete daily schedule for the IST calendar day containing `targetDate`:
 * - Paid templates every 30 minutes from 09:00 to 23:00 IST (29 slots x 9 = 261 matches)
 * - Free tournament 3 times per day at 12:00, 17:00, and 21:00 IST
 */
export function buildDailyMatchesForIstDate(
  targetDate: Date,
  options: { createdBy?: string; minMatchTime?: Date } = {},
): { dateKey: string; start: Date; end: Date; matches: Prisma.MatchCreateManyInput[] } {
  const { year, month, day, start, end, dateKey } = getIstDayBounds(targetDate);
  const createdBy = options.createdBy ?? "system:cron";
  const matches: Prisma.MatchCreateManyInput[] = [];

  for (let hour = 9; hour <= 23; hour += 1) {
    for (const minute of [0, 30]) {
      if (hour === 23 && minute === 30) continue;
      const matchTime = createIstDate(year, month, day, hour, minute);
      if (options.minMatchTime && matchTime < options.minMatchTime) continue;

      for (const template of PAID_MATCH_TEMPLATES) {
        matches.push(toCreateInput(template, dateKey, hour, minute, matchTime, createdBy));
      }
    }
  }

  for (const slot of FREE_MATCH_SLOTS_IST) {
    const matchTime = createIstDate(year, month, day, slot.hour, slot.minute);
    if (options.minMatchTime && matchTime < options.minMatchTime) continue;

    matches.push(toCreateInput(FREE_MATCH_TEMPLATE, dateKey, slot.hour, slot.minute, matchTime, createdBy));
  }

  return { dateKey, start, end, matches };
}
