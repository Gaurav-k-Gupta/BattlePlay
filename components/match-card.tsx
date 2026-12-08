import Image from "next/image";
import Link from "next/link";

import { TokenCoinIcon } from "@/components/icons";
import type { GameType, MatchCategory, MatchPaymentType } from "@/generated/prisma/client";
import { MATCH_CATEGORY_MAP } from "@/lib/match-categories";
import { getDisplayPrizePool, parsePlacementPrizes } from "@/lib/match-prizes";

export type MatchCardItem = {
  id: string;
  title: string;
  gameType: GameType;
  category: MatchCategory;
  paymentType: MatchPaymentType;
  map: string;
  entryFee: number;
  prizePool: number;
  prizePerFinish: number;
  winnerPrize: number;
  runnerUpPrize: number;
  placementPrizes?: unknown;
  lobbySize: number;
  matchTime: Date | string;
  filledSlots: number;
};

const TEAM_SIZE: Record<GameType, number> = {
  SOLO: 1,
  DUO: 2,
  SQUAD: 4,
};

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function MatchCard({ match }: { match: MatchCardItem }) {
  const matchDate = match.matchTime instanceof Date ? match.matchTime : new Date(match.matchTime);
  const totalSlots = Math.max(1, Math.floor(match.lobbySize / TEAM_SIZE[match.gameType]));
  const isFull = match.filledSlots >= totalSlots;
  const fillPercent = Math.min(100, Math.round((match.filledSlots / totalSlots) * 100));
  const categoryMeta = MATCH_CATEGORY_MAP[match.category];
  const placementMap = parsePlacementPrizes(match.placementPrizes);
  const shownPrize = placementMap
    ? getDisplayPrizePool({
        prizePool: match.prizePool,
        winnerPrize: match.winnerPrize,
        runnerUpPrize: match.runnerUpPrize,
        placementPrizes: match.placementPrizes,
      })
    : match.winnerPrize;

  return (
    <Link
      aria-disabled={isFull || undefined}
      className={`group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
        isFull ? "pointer-events-none opacity-60" : ""
      }`}
      href={`/matches/${match.id}`}
    >
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-panel transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-violet-500/60 group-hover:shadow-[0_14px_34px_rgba(112,77,255,0.22)]">
        {/* Character Art Header */}
        <div className="relative aspect-[16/7] w-full overflow-hidden bg-elevated">
          <Image
            alt=""
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            src={categoryMeta.image}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-black/30" />

          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <span className="rounded-lg border border-white/15 bg-canvas/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
              {formatDate(matchDate)}
            </span>
            <span className="rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-[0_0_14px_rgba(112,77,255,0.65)]">
              {formatTime(matchDate)}
            </span>
          </div>

          <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
            <span className="rounded-md border border-white/15 bg-canvas/80 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-cyan-glow backdrop-blur-sm">
              {match.gameType} · {match.map}
            </span>
            <span className="rounded-md border border-white/15 bg-canvas/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted backdrop-blur-sm">
              {categoryMeta.label}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="line-clamp-1 font-display text-lg font-black uppercase tracking-wide text-white">
            {match.title}
          </h3>

          {/* 3-Column Stats Matrix */}
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/5 bg-canvas/65 p-3 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                {placementMap ? "Prize Pool" : "Win Prize"}
              </p>
              <p className="mt-1 inline-flex items-center justify-center gap-1 font-mono text-sm font-extrabold text-green-400">
                <TokenCoinIcon className="size-4 shrink-0" />
                <span>{shownPrize.toFixed(0)}</span>
              </p>
            </div>
            <div className="border-x border-white/10 px-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                {placementMap ? "Winners" : "Per Finish"}
              </p>
              <p className="mt-1 inline-flex items-center justify-center gap-1 font-mono text-sm font-extrabold text-white">
                {placementMap ? (
                  <span>Top {Object.keys(placementMap).length}</span>
                ) : (
                  <>
                    <TokenCoinIcon className="size-4 shrink-0" />
                    <span>{match.prizePerFinish.toFixed(0)}</span>
                  </>
                )}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Entry Fee</p>
              <p
                className={`mt-1 inline-flex items-center justify-center gap-1 font-mono text-sm font-extrabold ${
                  match.paymentType === "FREE" ? "text-gold-400" : "text-white"
                }`}
              >
                {match.paymentType === "FREE" ? (
                  <span>FREE</span>
                ) : (
                  <>
                    <TokenCoinIcon className="size-4 shrink-0" />
                    <span>{match.entryFee.toFixed(0)}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Slot Progress & Action */}
          <div className="mt-auto pt-4">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-muted">
              <span>Slots Filled</span>
              <span className="font-mono text-white">
                {match.filledSlots}/{totalSlots}
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-glow transition-all duration-500"
                style={{ width: `${fillPercent}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-xs font-extrabold uppercase tracking-wider">
              <span className={isFull ? "text-muted" : "text-violet-400"}>
                {isFull ? "Lobby Full" : `${totalSlots - match.filledSlots} Spots Left`}
              </span>
              <span className="text-white transition-transform group-hover:translate-x-1">
                {isFull ? "Closed" : "Join Now →"}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
