import Link from "next/link";

import { Card } from "@/components/ui/card";
import { TOPUP_OFFERS } from "@/lib/topup-offers";

export function TopupOffersCard({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <section className="mt-2 border-t border-white/10 pt-14">
      <Card
        className="relative overflow-hidden border-violet-500/35 bg-gradient-to-br from-violet-900/25 via-surface to-ember-900/15 p-6 sm:p-8"
        tone="elevated"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-ember-600/15 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/40 bg-ember-700/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-ember-400">
              Limited Time · Token Bonus Offers
            </span>
            <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              Boost your wallet, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-ember-400">get up to 30% extra tokens</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Pick a bonus pack below to get instant extra tournament tokens credited automatically once your UPI payment is confirmed.
            </p>
          </div>
          <Link
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-violet-400 transition-colors hover:text-violet-300"
            href={isSignedIn ? "/wallet" : "/api/auth/signin?callbackUrl=%2Fwallet"}
          >
            OPEN WALLET &rarr;
          </Link>
        </div>

        <div className="relative z-10 mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPUP_OFFERS.map((offer) => {
            const targetHref = isSignedIn
              ? `/wallet?amount=${offer.payAmount}`
              : `/api/auth/signin?callbackUrl=${encodeURIComponent(`/wallet?amount=${offer.payAmount}`)}`;

            return (
              <Link className="group block" href={targetHref} key={offer.payAmount}>
                <div
                  className={`relative flex h-full flex-col justify-between rounded-2xl border p-5 transition-all duration-300 group-hover:-translate-y-1.5 ${
                    offer.featured
                      ? "border-ember-500/60 bg-gradient-to-b from-ember-700/20 via-canvas/90 to-canvas shadow-[0_0_30px_rgba(239,107,53,0.16)] group-hover:border-ember-400"
                      : "border-white/10 bg-canvas/85 group-hover:border-violet-500/60 group-hover:shadow-[0_10px_28px_rgba(112,77,255,0.18)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                      Add ₹{offer.payAmount}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] ${
                        offer.featured
                          ? "border-ember-400/50 bg-ember-600/25 text-ember-400"
                          : "border-violet-500/40 bg-violet-700/25 text-violet-400"
                      }`}
                    >
                      {offer.badge}
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="font-display text-4xl font-black tracking-tight text-white">
                      {offer.totalTokens}
                      <span className="ml-1.5 text-base font-bold text-violet-400">Tokens</span>
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-green-500/10 px-2.5 py-1 text-xs font-bold text-green-400 border border-green-500/20">
                      +{offer.bonusAmount} Free Tokens ({offer.bonusPercent}% Extra)
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-bold">
                    <span className="text-muted">Pay ₹{offer.payAmount}</span>
                    <span className="text-white transition-transform group-hover:translate-x-1">
                      Claim Offer &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Card>
    </section>
  );
}
