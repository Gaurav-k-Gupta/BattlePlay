import { BattlePlayLogo } from "@/components/battleplay-logo";

export function GamifiedLoader({
  label = "Loading Arena",
  subtitle = "Syncing live tournament data...",
}: {
  label?: string;
  subtitle?: string;
}) {
  return (
    <main className="mx-auto flex min-h-[60dvh] w-full max-w-5xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-10">
      <div className="relative flex flex-col items-center rounded-3xl border border-violet-500/25 bg-surface/80 px-10 py-10 shadow-panel backdrop-blur-md">
        {/* Ambient radial cyber glow */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-radial from-violet-600/15 via-transparent to-transparent" />

        {/* Multi-layer cyber HUD spinner + centered BattlePlay shield */}
        <div className="relative grid size-28 place-items-center">
          {/* Outer dashed HUD radar ring */}
          <svg
            aria-hidden="true"
            className="bp-hud-ring pointer-events-none absolute inset-0 size-28 text-cyan-glow/40"
            fill="none"
            viewBox="0 0 112 112"
          >
            <circle cx="56" cy="56" r="51" stroke="currentColor" strokeDasharray="6 8 2 8" strokeWidth="1.5" />
          </svg>

          {/* Accessible indeterminate <progress> neon trail ring */}
          <progress aria-label={label} className="bp-spinner" />

          {/* Centered circular BattlePlay mascot emblem */}
          <div className="pointer-events-none absolute grid size-12 place-items-center rounded-full bg-canvas/90 ring-1 ring-violet-400/30">
            <BattlePlayLogo size={42} />
          </div>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-glow/30 bg-canvas/80 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-cyan-glow">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-cyan-glow animate-pulse" />
          <span>{label}</span>
        </p>
        <p className="mt-2.5 text-xs font-medium text-muted sm:text-sm">{subtitle}</p>
      </div>
    </main>
  );
}
