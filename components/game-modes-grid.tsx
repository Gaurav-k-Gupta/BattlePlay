import Image from "next/image";
import Link from "next/link";

import { MATCH_CATEGORIES } from "@/lib/match-categories";

export function GameModesGrid({ counts }: { counts: Record<string, number> }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {MATCH_CATEGORIES.map((mode) => {
        const count = counts[mode.key] || 0;
        return (
          <Link
            className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            href={`/matches?category=${mode.key}`}
            key={mode.key}
          >
            <article className={`relative overflow-hidden rounded-2xl p-px bg-gradient-to-b ${mode.accent} shadow-panel transition-transform duration-300 group-hover:-translate-y-1`}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[calc(1rem-1px)] bg-surface">
                <Image
                  alt=""
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  src={mode.image}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/95 via-canvas/25 to-transparent" />

                {mode.key === "FREE" ? (
                  <span className="absolute right-2 top-2 rounded-full border border-gold-400/50 bg-canvas/80 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-gold-400 backdrop-blur-sm sm:right-2.5 sm:top-2.5 sm:px-2.5 sm:text-[10px]">
                    3x Daily · Free
                  </span>
                ) : null}

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 border-t border-white/10 bg-canvas/65 px-3 py-2.5 backdrop-blur-md sm:px-4">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-sm font-black uppercase tracking-wide text-white sm:text-base">
                      {mode.label}
                    </h3>
                    <p className="hidden truncate text-[11px] font-medium text-muted sm:block">{mode.tagline}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-2 py-0.5 text-[11px] font-bold text-white">
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${count > 0 ? "bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse" : "bg-muted/50"}`}
                    />
                    <span>{count}</span>
                  </span>
                </div>
              </div>
            </article>
          </Link>
        );
      })}
    </div>
  );
}
