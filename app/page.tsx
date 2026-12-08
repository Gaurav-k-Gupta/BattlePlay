import Link from "next/link";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { GameModesGrid } from "@/components/game-modes-grid";
import { HomeHeroBanner } from "@/components/home-hero-banner";
import { MatchCard } from "@/components/match-card";
import { MyMatchesStrip } from "@/components/my-matches-strip";
import { PwaInstallPrompt } from "@/components/pwa-install-prompt";
import { SignInButton } from "@/components/sign-in-button";
import { TopupOffersCard } from "@/components/topup-offers-card";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  const [upcomingMatches, modeCountsRaw, userRegistrations] = await Promise.all([
    prisma.match.findMany({
      where: { status: "UPCOMING", matchTime: { gte: new Date() } },
      orderBy: { matchTime: "asc" },
      take: 4,
      include: { registrations: { select: { slotNumber: true } } },
    }),
    prisma.match.groupBy({
      by: ["category"],
      where: { status: "UPCOMING", matchTime: { gte: new Date() } },
      _count: { _all: true },
    }),
    userId
      ? prisma.registration.findMany({
          where: { userId },
          select: { match: { select: { status: true } } },
        })
      : Promise.resolve([]),
  ]);

  const modeCounts = modeCountsRaw.reduce((acc, row) => {
    acc[row.category] = row._count._all;
    return acc;
  }, {} as Record<string, number>);

  const myMatchCounts = userRegistrations.reduce(
    (acc, reg) => {
      if (reg.match.status === "LIVE") acc.ongoing += 1;
      else if (reg.match.status === "UPCOMING") acc.upcoming += 1;
      else acc.past += 1;
      return acc;
    },
    { ongoing: 0, upcoming: 0, past: 0 },
  );

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-6 sm:px-6 lg:px-10">
      {/* Live Ticker Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-glow/25 bg-surface/80 px-4 py-2.5 text-xs font-semibold text-white">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse" />
          <span>Daily lobbies open 9:00 AM – 11:00 PM IST · 3x Free Arena lobbies (60 Tokens pool)</span>
        </span>
        <Link className="font-bold text-gold-400 hover:underline" href={userId ? "/wallet?amount=500" : "/matches?category=FREE"}>
          {userId ? "Up to +30% Bonus Tokens →" : "Join Free Lobby →"}
        </Link>
      </div>

      {/* Hero Showcase */}
      <section className="space-y-6">
        <HomeHeroBanner isSignedIn={Boolean(userId)} />

        <div className="flex flex-col gap-5 pt-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400">BattlePlay · Esports Arena</p>
          <h1 className="max-w-4xl font-display text-4xl font-black uppercase leading-tight tracking-tight text-white sm:text-6xl">
            Fantasy esports,{" "}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-glow to-ember-400 bg-clip-text text-transparent">
              built for fair play.
            </span>
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Compete in organized tournaments, track every placement and finish transparently, and unlock instant token top-up bonuses.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {session?.user ? (
              <>
                <Link
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-violet-600 px-8 text-sm font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all hover:scale-105 hover:bg-violet-500"
                  href="/matches"
                >
                  Browse Tournaments
                </Link>
                <Link
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-8 text-sm font-bold text-white transition-all hover:scale-105 hover:bg-white/10"
                  href="/wallet"
                >
                  Wallet &amp; Offers
                </Link>
              </>
            ) : (
              <>
                <SignInButton />
                <Link
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-8 text-sm font-bold text-white transition-all hover:scale-105 hover:bg-white/10"
                  href="/matches"
                >
                  Browse Tournaments
                </Link>
              </>
            )}
          </div>

          <PwaInstallPrompt />
        </div>
      </section>

      {/* My Matches Quick Strip */}
      <MyMatchesStrip counts={myMatchCounts} isSignedIn={Boolean(userId)} />

      {/* Esports Game Modes Visual Grid */}
      <section aria-labelledby="esports-modes-heading" className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-black uppercase tracking-wide text-white" id="esports-modes-heading">
              Esports Arenas
            </h2>
            <p className="mt-1 text-xs font-medium text-muted sm:text-sm">Pick a battle mode to see today&apos;s live and upcoming lobbies</p>
          </div>
          <Link className="text-xs font-bold uppercase tracking-wider text-violet-400 transition-colors hover:text-violet-300" href="/matches">
            All Modes &rarr;
          </Link>
        </div>
        <GameModesGrid counts={modeCounts} />
      </section>

      {/* Top-Up Bonus Offers Showcase */}
      <TopupOffersCard isSignedIn={Boolean(userId)} />

      {/* Starting Soon Lobbies */}
      {upcomingMatches.length > 0 && (
        <section aria-labelledby="starting-soon-heading" className="space-y-5 border-t border-white/10 pt-10">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-black uppercase tracking-wide text-white sm:text-3xl" id="starting-soon-heading">
              Starting Soon
            </h2>
            <Link className="text-sm font-bold text-violet-400 transition-colors hover:text-violet-300" href="/matches">
              VIEW ALL &rarr;
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {upcomingMatches.map((match) => (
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
        </section>
      )}
    </main>
  );
}
