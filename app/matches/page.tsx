import Image from "next/image";
import Link from "next/link";

import { GameModesGrid } from "@/components/game-modes-grid";
import { MatchCard } from "@/components/match-card";
import type { MatchCategory } from "@/generated/prisma/client";
import { MATCH_CATEGORY_MAP } from "@/lib/match-categories";
import { prisma } from "@/lib/prisma";

function isMatchCategory(value: string | undefined): value is MatchCategory {
  return Boolean(value && value in MATCH_CATEGORY_MAP);
}

export default async function MatchesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;

  if (isMatchCategory(category)) {
    const modeMeta = MATCH_CATEGORY_MAP[category];
    const matches = await prisma.match.findMany({
      where: {
        status: "UPCOMING",
        matchTime: { gte: new Date() },
        category,
      },
      orderBy: { matchTime: "asc" },
      take: 200,
      include: { registrations: { select: { slotNumber: true } } },
    });

    return (
      <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-10">
        <Link
          className="inline-flex items-center text-sm font-semibold text-violet-400 transition-colors hover:text-violet-300"
          href="/matches"
        >
          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          BACK TO ARENAS
        </Link>

        {/* Category Hero Header */}
        <section className={`relative overflow-hidden rounded-3xl p-px bg-gradient-to-b ${modeMeta.accent} shadow-panel`}>
          <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-surface p-6 sm:p-10">
            <Image
              alt=""
              className="object-cover opacity-35"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              src={modeMeta.image}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas via-canvas/85 to-canvas/35" />

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-glow">Arena Mode</p>
                <h1 className="mt-2 font-display text-3xl font-black uppercase tracking-wide text-white sm:text-5xl">
                  {modeMeta.label} Matches
                </h1>
                <p className="mt-2 text-sm text-muted sm:text-base">{modeMeta.tagline}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 bg-canvas/80 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-300 backdrop-blur-sm">
                <span aria-hidden="true" className="size-2 rounded-full bg-green-400 animate-pulse" />
                {matches.length} Upcoming
              </span>
            </div>
          </div>
        </section>

        <section>
          {matches.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line p-8 text-center text-muted">
              No upcoming matches in this category right now.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {matches.map((match) => (
                <MatchCard
                  key={match.id}
                  match={{
                    id: match.id,
                    title: match.title,
                    gameType: match.gameType,
                    category: match.category,
                    paymentType: match.paymentType,
                    map: match.map,
                    entryFee: Number(match.entryFee),
                    prizePool: Number(match.prizePool),
                    prizePerFinish: Number(match.prizePerFinish),
                    winnerPrize: Number(match.winnerPrize),
                    runnerUpPrize: Number(match.runnerUpPrize),
                    placementPrizes: match.placementPrizes,
                    lobbySize: match.lobbySize,
                    matchTime: match.matchTime,
                    filledSlots: match.registrations.length,
                  }}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    );
  }

  // Show all categories with live upcoming counts
  const upcomingCounts = await prisma.match.groupBy({
    by: ["category"],
    where: { status: "UPCOMING", matchTime: { gte: new Date() } },
    _count: { _all: true },
  });

  const counts = upcomingCounts.reduce((acc, curr) => {
    acc[curr.category] = curr._count._all;
    return acc;
  }, {} as Record<string, number>);

  return (
    <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-10">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-900/40 via-canvas to-ember-900/20 p-7 sm:p-11">
        <Image
          alt=""
          className="object-cover opacity-25"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          src="/images/modes/full-map.jpg"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas via-canvas/85 to-canvas/40" />
        <div className="relative z-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-400">Tournaments</p>
              <h1 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
                Choose Your Arena
              </h1>
              <p className="mt-3 max-w-xl text-base text-muted sm:text-lg">
                Select a game mode and lock in your squad. Daily matches run every 30 minutes from 9 AM to 11 PM IST.
              </p>
            </div>
            <Link
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] transition hover:bg-violet-500"
              href="/profile/history"
            >
              My Matches
            </Link>
          </div>
        </div>
      </div>

      <section className="space-y-5">
        <h2 className="font-display text-2xl font-black uppercase tracking-wide text-white">Game Modes</h2>
        <GameModesGrid counts={counts} />
      </section>
    </main>
  );
}
