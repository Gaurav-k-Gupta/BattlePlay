import Link from "next/link";

import { CalendarClockIcon, LivePlayIcon, TrophyCheckIcon } from "@/components/icons";

export function MyMatchesStrip({
  counts,
  isSignedIn,
}: {
  counts: { ongoing: number; upcoming: number; past: number };
  isSignedIn: boolean;
}) {
  const tiles = [
    {
      id: "ongoing",
      label: "Ongoing",
      count: counts.ongoing,
      href: isSignedIn ? "/profile/history?tab=ongoing" : "/api/auth/signin?callbackUrl=%2Fprofile%2Fhistory%3Ftab%3Dongoing",
      badgeClass: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
      icon: LivePlayIcon,
    },
    {
      id: "upcoming",
      label: "Upcoming",
      count: counts.upcoming,
      href: isSignedIn ? "/profile/history?tab=upcoming" : "/api/auth/signin?callbackUrl=%2Fprofile%2Fhistory%3Ftab%3Dupcoming",
      badgeClass: "bg-cyan-glow/15 text-cyan-glow border-cyan-glow/40",
      icon: CalendarClockIcon,
    },
    {
      id: "past",
      label: "Completed",
      count: counts.past,
      href: isSignedIn ? "/profile/history?tab=past" : "/api/auth/signin?callbackUrl=%2Fprofile%2Fhistory%3Ftab%3Dpast",
      badgeClass: "bg-gold-400/15 text-gold-400 border-gold-400/40",
      icon: TrophyCheckIcon,
    },
  ] as const;

  return (
    <section aria-labelledby="my-matches-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-black uppercase tracking-wide text-white" id="my-matches-heading">
          My Matches
        </h2>
        <Link
          className="text-xs font-bold uppercase tracking-wider text-violet-400 transition-colors hover:text-violet-300"
          href={isSignedIn ? "/profile/history" : "/matches"}
        >
          {isSignedIn ? "Full History →" : "All Lobbies →"}
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <Link
              className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              href={tile.href}
              key={tile.id}
            >
              <article className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface p-2.5 text-center shadow-panel transition-all duration-200 group-hover:-translate-y-1 group-hover:border-violet-500/50 group-hover:bg-elevated sm:p-5">
                <span className={`grid size-10 place-items-center rounded-xl border sm:size-12 ${tile.badgeClass}`}>
                  <Icon className="size-5 sm:size-6" />
                </span>
                <p className="mt-2 font-display text-xs font-bold text-white sm:mt-2.5 sm:text-base">{tile.label}</p>
                <p className="mt-0.5 text-[10px] font-semibold text-muted sm:text-[11px]">
                  {isSignedIn ? `${tile.count} match${tile.count === 1 ? "" : "es"}` : "View tab"}
                </p>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
