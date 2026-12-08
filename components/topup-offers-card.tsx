import Link from "next/link";

import { TokenCoinIcon } from "@/components/icons";
import { Card } from "@/components/ui/card";
import { TOPUP_OFFERS } from "@/lib/topup-offers";

export function TopupOffersCard({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <section aria-labelledby="topup-offers-heading" className="space-y-4">
      <Card
        className="relative overflow-hidden border-violet-500/35 bg-gradient-to-br from-violet-900/25 via-surface to-ember-900/15 p-5 sm:p-8"
        tone="elevated"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-ember-600/15 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/40 bg-ember-700/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-ember-400">
              <TokenCoinIcon className="size-4" />
              Limited Time · Token Bonus Offers
            </span>
            <h2
              className="mt-3 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-4xl"
              id="topup-offers-heading"
            >
              Boost your wallet,{" "}
              <span className="bg-gradient-to-r from-violet-400 to-ember-400 bg-clip-text text-transparent">
                get up to 30% extra tokens
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Pick a bonus pack below to receive instant bonus tournament tokens automatically once your UPI payment is confirmed.
            </p>
          </div>
          <Link
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-violet-400 transition-colors hover:text-violet-300"
            href={isSignedIn ? "/wallet" : "/api/auth/signin?callbackUrl=%2Fwallet"}
          >
            OPEN WALLET &rarr;
          </Link>
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TOPUP_OFFERS.map((offer) => {
            const targetHref = isSignedIn
              ? `/wallet?amount=${offer.payAmount}`
              : `/api/auth/signin?callbackUrl=${encodeURIComponent(`/wallet?amount=${offer.payAmount}`)}`;

            return (
              <Link
                className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                href={targetHref}
                key={offer.payAmount}
              >
                <article
                  className={`relative flex h-full flex-col justify-between rounded-2xl border p-3.5 transition-all duration-300 group-hover:-translate-y-1.5 sm:p-5 ${
                    offer.featured
                      ? "border-gold-400/60 bg-gradient-to-b from-ember-700/20 via-canvas/90 to-canvas shadow-[0_0_30px_rgba(254,185,45,0.16)] group-hover:border-gold-400"
                      : "border-white/10 bg-canvas/85 group-hover:border-violet-500/60 group-hover:shadow-[0_10px_28px_rgba(112,77,255,0.2)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Add ₹{offer.payAmount}</span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.1em] ${
                        offer.featured
                          ? "border-gold-400/50 bg-gold-400/15 text-gold-400"
                          : "border-violet-500/40 bg-violet-700/25 text-violet-400"
                      }`}
                    >
                      {offer.badge}
                    </span>
                  </div>

                  <div className="mt-3 sm:mt-4">
                    <div className="flex items-center gap-2">
                      <TokenCoinIcon className="size-6 shrink-0 sm:size-8" />
                      <p className="font-display text-xl font-black tracking-tight text-white sm:text-3xl">
                        {offer.totalTokens}
                        <span className="ml-1 text-[11px] font-bold text-violet-400 sm:text-sm">Tokens</span>
                      </p>
                    </div>
                    <p className="mt-2 inline-flex items-center gap-1 rounded-lg border border-green-500/25 bg-green-500/10 px-2 py-1 text-[10px] font-bold text-green-400 sm:mt-2.5 sm:text-[11px]">
                      +{offer.bonusAmount} Free ({offer.bonusPercent}% Extra)
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-bold">
                    <span className="text-muted">Pay ₹{offer.payAmount}</span>
                    <span className="text-white transition-transform group-hover:translate-x-1">Claim &rarr;</span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </Card>
    </section>
  );
}
