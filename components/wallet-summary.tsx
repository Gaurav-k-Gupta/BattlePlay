"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TokenCoinIcon, WalletIcon } from "@/components/icons";

export function WalletSummary({ initialBalance, isLoggedIn }: { initialBalance: string; isLoggedIn: boolean }) {
  const [balance, setBalance] = useState(initialBalance);
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoggedIn) return;

    // Fetch fresh balance on navigation
    fetch("/api/wallet/balance")
      .then((res) => res.json())
      .then((data) => {
        if (data.balance) {
          setBalance(data.balance);
        }
      })
      .catch(console.error);
  }, [pathname, isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="flex items-center gap-2 text-xs font-semibold text-muted">
        <WalletIcon className="size-4 text-violet-400" />
        <span>Sign in to view wallet</span>
      </div>
    );
  }

  return (
    <Link
      aria-label={`Wallet balance ${balance} tokens, tap to open wallet`}
      className="group relative inline-flex items-center gap-1.5 rounded-full border border-gold-400/45 bg-gradient-to-r from-elevated via-surface to-violet-950/60 py-1 pl-9 pr-1.5 text-sm font-extrabold text-white shadow-[0_0_18px_rgba(254,185,45,0.2)] transition-all hover:border-cyan-glow/70 hover:shadow-[0_0_22px_rgba(73,255,253,0.28)]"
      href="/wallet"
    >
      {/* Overlapping 3D gold token coin */}
      <span className="absolute -left-1.5 grid size-9 place-items-center rounded-full drop-shadow-[0_2px_10px_rgba(254,185,45,0.55)] transition-transform duration-200 group-hover:scale-110">
        <TokenCoinIcon className="size-8" />
      </span>
      <span className="font-mono text-xs font-extrabold tracking-tight text-white sm:text-sm">{balance}</span>
      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400">TKN</span>
      <span
        aria-hidden="true"
        className="ml-0.5 grid size-5 place-items-center rounded-full bg-violet-600 text-xs font-black text-white shadow-[0_0_10px_rgba(112,77,255,0.6)] transition-colors group-hover:bg-cyan-glow group-hover:text-canvas"
      >
        +
      </span>
    </Link>
  );
}
