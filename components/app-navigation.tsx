"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { HomeIcon, LeaderboardIcon, MatchesIcon, ProfileIcon, WalletIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

const regularItems = [
  { label: "Home", href: "/", icon: HomeIcon },
  { label: "Matches", href: "/matches", icon: MatchesIcon },
  { label: "Wallet", href: "/wallet", icon: WalletIcon },
  { label: "Leaderboard", href: "/leaderboard", icon: LeaderboardIcon },
  { label: "Profile", href: "/profile", icon: ProfileIcon },
] as const;

const adminItems = [
  { label: "Dashboard", href: "/admin", icon: HomeIcon },
  { label: "Matches", href: "/admin/matches", icon: MatchesIcon },
  { label: "Withdrawals", href: "/admin/withdrawals", icon: WalletIcon },
  { label: "Users", href: "/admin/users", icon: ProfileIcon },
  { label: "Promos", href: "/admin/promos", icon: LeaderboardIcon },
];

function isActive(pathname: string, href: string) {
  if (href === "/profile") return pathname.startsWith("/profile") || pathname === "/terms" || pathname === "/account";
  if (href === "/admin") return pathname === "/admin";
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function AppNavigation({ variant, isAdmin = false }: { variant: "bottom" | "sidebar"; isAdmin?: boolean }) {
  const pathname = usePathname();
  const items = isAdmin ? adminItems : regularItems;

  return (
    <nav aria-label="Primary navigation" className={cn(variant === "bottom" ? "grid grid-cols-5 gap-1" : "grid gap-2")}>
      {items.map((item) => {
        const Icon = item.icon;
        const active = isActive(pathname, item.href);
        const className = cn(
          "group relative flex items-center justify-center rounded-xl text-muted transition-all duration-200",
          variant === "bottom"
            ? "min-h-16 flex-col gap-1 px-1 text-[10px] font-bold"
            : "min-h-12 justify-start gap-3 px-3.5 text-sm font-bold",
          active
            ? "border border-violet-400/40 bg-gradient-to-r from-violet-600/30 via-violet-700/20 to-cyan-glow/10 text-white shadow-[0_0_18px_rgba(112,77,255,0.22)]"
            : "border border-transparent hover:bg-elevated/90 hover:text-white",
        );

        const iconBadgeClass = cn(
          "grid place-items-center rounded-lg transition-all duration-200",
          variant === "bottom" ? "size-7" : "size-8",
          active
            ? "bg-violet-500/25 text-cyan-glow drop-shadow-[0_0_8px_rgba(73,255,253,0.65)]"
            : "text-muted group-hover:scale-105 group-hover:text-violet-300",
        );

        return (
          <Link aria-current={active ? "page" : undefined} className={className} href={item.href} key={item.label}>
            <span className={iconBadgeClass}>
              <Icon className="size-5" />
            </span>
            <span className="truncate">{item.label}</span>
            {active ? (
              <span
                className={cn(
                  "absolute bg-gradient-to-r from-cyan-glow to-violet-400",
                  variant === "bottom" ? "top-0 h-0.5 w-8 rounded-full" : "left-0 h-7 w-1 rounded-r-full",
                )}
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
