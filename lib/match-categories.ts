import type { MatchCategory } from "@/generated/prisma/client";

export type MatchCategoryMeta = {
  key: MatchCategory;
  label: string;
  tagline: string;
  image: string;
  accent: string;
};

export const MATCH_CATEGORIES: readonly MatchCategoryMeta[] = [
  {
    key: "FULL_MAP",
    label: "Full Map",
    tagline: "48-player Bermuda lobbies · Solo & Duo",
    image: "/images/modes/full-map.jpg",
    accent: "from-[#49fffd]/65 via-violet-500/35 to-transparent",
  },
  {
    key: "CS",
    label: "Clash Squad",
    tagline: "Fast 1v1 & 2v2 tactical rounds",
    image: "/images/modes/cs.jpg",
    accent: "from-[#49fffd]/65 via-blue-500/35 to-transparent",
  },
  {
    key: "LW",
    label: "Lone Wolf",
    tagline: "Iron Cage head-to-head duels",
    image: "/images/modes/lw.jpg",
    accent: "from-violet-400/65 via-[#49fffd]/35 to-transparent",
  },
  {
    key: "HEAD",
    label: "Headshot",
    tagline: "Precision Desert Eagle / headshot rules",
    image: "/images/modes/head.jpg",
    accent: "from-ember-400/70 via-violet-500/35 to-transparent",
  },
  {
    key: "LW_HEAD",
    label: "LW Headshot",
    tagline: "Cage duel with headshot-only stakes",
    image: "/images/modes/lw-head.jpg",
    accent: "from-violet-400/70 via-ember-500/35 to-transparent",
  },
  {
    key: "FREE",
    label: "Free Arena",
    tagline: "3x daily · 60 Tokens prize pool",
    image: "/images/modes/free.jpg",
    accent: "from-[#feb92d]/75 via-violet-500/40 to-transparent",
  },
];

export const MATCH_CATEGORY_MAP: Record<MatchCategory, MatchCategoryMeta> = Object.fromEntries(
  MATCH_CATEGORIES.map((item) => [item.key, item]),
) as Record<MatchCategory, MatchCategoryMeta>;
