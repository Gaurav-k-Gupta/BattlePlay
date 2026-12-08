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
        <WalletIcon className="size-4" />
        <span>Sign in to view wallet</span>
      </div>
    );
  }

  return (
    <Link
      aria-label={`Wallet balance ${balance} tokens`}
      className="relative inline-flex items-center rounded-full border border-violet-500/45 bg-elevated/90 py-1.5 pl-9 pr-3.5 text-sm font-extrabold text-white shadow-[0_0_16px_rgba(112,77,255,0.22)] transition hover:border-cyan-glow/60 hover:bg-elevated"
      href="/wallet"
    >
      <span className="absolute left-1 grid size-7 place-items-center rounded-full bg-canvas/80 ring-1 ring-gold-400/50">
        <TokenCoinIcon className="size-5" />
      </span>
      <span className="font-mono text-xs font-extrabold tracking-tight sm:text-sm">{balance}</span>
      <span className="ml-1 text-[10px] font-bold uppercase tracking-wider text-violet-300">TKN</span>
    </Link>
  );
}
