"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  badge: string;
};

const SLIDES: readonly Slide[] = [
  {
    id: "arena",
    eyebrow: "Daily Competitive Lobbies",
    title: "Battle Every 30 Minutes",
    description: "Solo & Duo lobbies across Bermuda, Clash Squad, Lone Wolf, and Headshot arenas from 9 AM to 11 PM IST.",
    ctaLabel: "Browse Matches",
    ctaHref: "/matches",
    image: "/images/modes/full-map.jpg",
    badge: "9 AM – 11 PM IST",
  },
  {
    id: "free-arena",
    eyebrow: "Free Tournament Series",
    title: "Free Arena · 60 Tokens Pool",
    description: "Three daily 300-player free lobbies at 12 PM, 5 PM & 9 PM IST. Top 5 ranks win guaranteed tokens.",
    ctaLabel: "Play Free Arena",
    ctaHref: "/matches?category=FREE",
    image: "/images/modes/free.jpg",
    badge: "Zero Entry Fee",
  },
  {
    id: "topup-bonus",
    eyebrow: "Limited Time Token Packs",
    title: "Get Up To 30% Extra Tokens",
    description: "Add ₹50 → 60, ₹100 → 125, ₹200 → 250, or ₹500 → 650 tokens instantly after UPI confirmation.",
    ctaLabel: "Claim Bonus",
    ctaHref: "/wallet?amount=500",
    image: "/images/modes/cs.jpg",
    badge: "+150 Bonus Max",
  },
];

export function HomeHeroBanner({ isSignedIn }: { isSignedIn: boolean }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    setActive((prev) => (delta > 0 ? (prev + 1) % SLIDES.length : (prev - 1 + SLIDES.length) % SLIDES.length));
  };

  const current = SLIDES[active];
  const ctaHref =
    current.ctaHref.startsWith("/wallet") && !isSignedIn
      ? `/api/auth/signin?callbackUrl=${encodeURIComponent(current.ctaHref)}`
      : current.ctaHref;

  return (
    <div className="relative overflow-hidden rounded-2xl p-px bg-gradient-to-b from-cyan-glow/70 via-violet-500/40 to-transparent shadow-panel">
      <div
        className="relative flex min-h-[250px] w-full flex-col justify-between overflow-hidden rounded-[calc(1rem-1px)] bg-surface sm:min-h-[290px] lg:aspect-[21/9] lg:min-h-[300px]"
        onTouchEnd={handleTouchEnd}
        onTouchStart={handleTouchStart}
      >
        {SLIDES.map((slide, index) => (
          <Image
            alt=""
            className={`object-cover object-[68%_22%] transition-opacity duration-700 sm:object-center ${
              index === active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            fetchPriority={index === 0 ? "high" : "low"}
            fill
            key={slide.id}
            loading={index === 0 ? "eager" : "lazy"}
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 1200px"
            src={slide.image}
          />
        ))}

        {/* High-contrast gradient scrim for crisp readable overlay text across mobile and desktop */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/75 to-canvas/35 sm:bg-gradient-to-r sm:from-canvas sm:via-canvas/85 sm:to-canvas/20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/85 via-canvas/35 to-transparent sm:hidden" />

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-4 sm:gap-8 sm:p-7 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-glow/40 bg-canvas/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-cyan-glow backdrop-blur-sm sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-[0.16em]">
              {current.eyebrow}
            </span>
            <span className="rounded-full border border-gold-400/40 bg-canvas/80 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-400 backdrop-blur-sm sm:px-3 sm:py-1 sm:text-[11px]">
              {current.badge}
            </span>
          </div>

          <div className="max-w-xl">
            <h2 className="font-display text-xl font-black uppercase leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              {current.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-2 sm:line-clamp-2 sm:text-sm">
              {current.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Link
                className="inline-flex min-h-10 items-center justify-center rounded-xl bg-violet-600 px-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(112,77,255,0.55)] transition hover:bg-violet-500 sm:min-h-11 sm:px-6 sm:text-sm"
                href={ctaHref}
              >
                {current.ctaLabel} &rarr;
              </Link>

              <div className="flex items-center gap-3">
                <div aria-label="Banner slides" className="flex items-center gap-2" role="tablist">
                  {SLIDES.map((slide, index) => (
                    <button
                      aria-label={`Show slide ${index + 1}: ${slide.title}`}
                      aria-selected={index === active}
                      className={`h-2 rounded-full transition-all ${
                        index === active ? "w-7 bg-cyan-glow" : "w-2 bg-white/30 hover:bg-white/60"
                      }`}
                      key={slide.id}
                      onClick={() => setActive(index)}
                      role="tab"
                      type="button"
                    />
                  ))}
                </div>
                <button
                  aria-label={paused ? "Play banner slides" : "Pause banner slides"}
                  className="grid size-7 place-items-center rounded-full border border-white/20 bg-black/40 text-white/80 transition hover:border-cyan-glow/60 hover:text-white"
                  onClick={() => setPaused((prev) => !prev)}
                  type="button"
                >
                  {paused ? (
                    <svg aria-hidden="true" className="size-3.5" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M4.5 3.25a.75.75 0 0 1 1.14-.64l7.25 4.5a.75.75 0 0 1 0 1.28l-7.25 4.5A.75.75 0 0 1 4.5 12.25v-9Z" />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" className="size-3.5" fill="currentColor" viewBox="0 0 16 16">
                      <rect height="9.5" rx="1" width="3" x="4" y="3.25" />
                      <rect height="9.5" rx="1" width="3" x="9" y="3.25" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
