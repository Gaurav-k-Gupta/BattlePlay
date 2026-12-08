"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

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

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[active];
  const ctaHref =
    current.ctaHref.startsWith("/wallet") && !isSignedIn
      ? `/api/auth/signin?callbackUrl=${encodeURIComponent(current.ctaHref)}`
      : current.ctaHref;

  return (
    <div className="relative overflow-hidden rounded-2xl p-px bg-gradient-to-b from-cyan-glow/70 via-violet-500/40 to-transparent shadow-panel">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[calc(1rem-1px)] bg-surface sm:aspect-[21/9]">
        {SLIDES.map((slide, index) => (
          <Image
            alt=""
            className={`object-cover transition-opacity duration-700 ${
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

        {/* High-contrast gradient scrim for crisp readable overlay text */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas via-canvas/85 to-canvas/20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/90 via-transparent to-black/25" />

        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-8 lg:p-10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-glow/40 bg-canvas/75 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-glow backdrop-blur-sm">
              {current.eyebrow}
            </span>
            <span className="rounded-full border border-gold-400/40 bg-canvas/75 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-gold-400 backdrop-blur-sm">
              {current.badge}
            </span>
          </div>

          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-black uppercase tracking-tight text-white sm:text-4xl">
              {current.title}
            </h2>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">{current.description}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <Link
                className="inline-flex min-h-10 items-center justify-center rounded-xl bg-violet-600 px-5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(112,77,255,0.55)] transition hover:bg-violet-500 sm:min-h-11 sm:px-6 sm:text-sm"
                href={ctaHref}
              >
                {current.ctaLabel} &rarr;
              </Link>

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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
