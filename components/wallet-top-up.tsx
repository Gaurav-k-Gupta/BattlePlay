"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getTopUpOffer, TOPUP_OFFERS } from "@/lib/topup-offers";

type CreateOrderResponse = { orderId: string; paymentUrl: string };

function isCreateOrderResponse(value: unknown): value is CreateOrderResponse {
  return Boolean(
    value &&
      typeof value === "object" &&
      "orderId" in value &&
      "paymentUrl" in value &&
      typeof value.orderId === "string" &&
      typeof value.paymentUrl === "string",
  );
}

export function WalletTopUp({ initialAmount = 100 }: { initialAmount?: number }) {
  const [amount, setAmount] = useState(initialAmount);
  const [isPending, setIsPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [profileUrl, setProfileUrl] = useState<string | null>(null);

  const isValidAmount = Number.isInteger(amount) && amount >= 10 && amount <= 10_000;
  const activeOffer = isValidAmount ? getTopUpOffer(amount) : null;
  const creditedTokens = isValidAmount ? amount + (activeOffer?.bonusAmount ?? 0) : 0;

  async function startTopUp() {
    setMessage(null);
    setProfileUrl(null);
    setIsPending(true);

    try {
      const response = await fetch("/api/wallet/topup/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const result: unknown = await response.json();

      if (!response.ok || !isCreateOrderResponse(result)) {
        const error =
          result && typeof result === "object" && "error" in result && typeof result.error === "string"
            ? result.error
            : "We could not start this top-up.";
        if (result && typeof result === "object" && "profileUrl" in result && typeof result.profileUrl === "string") {
          setProfileUrl(result.profileUrl);
        }
        throw new Error(error);
      }

      window.location.assign(result.paymentUrl);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not start this top-up.");
      setIsPending(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6" tone="elevated">
      <p className="text-xs font-bold tracking-[0.18em] text-violet-400">ADD TOKENS</p>
      <h2 className="mt-2 font-display text-2xl font-black text-white">Top up securely</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Choose a bonus pack or enter a custom amount, then pay on TranzUPI&apos;s secure hosted page. Bonus tokens credit automatically after confirmation.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {TOPUP_OFFERS.map((offer) => {
          const selected = amount === offer.payAmount;
          return (
            <button
              className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                selected
                  ? "border-violet-400 bg-violet-700/25 shadow-[0_0_16px_rgba(112,77,255,0.25)]"
                  : "border-line bg-canvas hover:border-violet-500/60"
              }`}
              key={offer.payAmount}
              onClick={() => setAmount(offer.payAmount)}
              type="button"
            >
              <span className="flex w-full items-center justify-between gap-1">
                <span className="text-sm font-black text-white">₹{offer.payAmount}</span>
                <span className="rounded-full bg-green-500/15 px-2 py-0.5 text-[10px] font-bold text-green-400">
                  +{offer.bonusAmount}
                </span>
              </span>
              <span className="mt-1 text-xs font-semibold text-violet-300">Get {offer.totalTokens} Tokens</span>
            </button>
          );
        })}
      </div>

      <label className="mt-5 block text-sm font-semibold text-white" htmlFor="topup-amount">
        Custom amount
        <span className="mt-2 flex items-center rounded-xl border border-line bg-canvas px-3 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-600/25">
          <span className="text-muted">₹</span>
          <input
            className="min-h-11 w-full bg-transparent px-2 text-white outline-none"
            id="topup-amount"
            max="10000"
            min="10"
            onChange={(event) => setAmount(Number(event.target.value))}
            step="1"
            type="number"
            value={Number.isFinite(amount) ? amount : ""}
          />
        </span>
      </label>

      {isValidAmount ? (
        <div className="mt-4 rounded-xl border border-violet-500/25 bg-violet-700/10 px-3.5 py-2.5 text-xs font-semibold text-violet-300">
          {activeOffer ? (
            <span>
              Offer applied: Pay <strong className="text-white">₹{amount}</strong> &rarr; Receive{" "}
              <strong className="text-green-400">{creditedTokens} Tokens</strong> (+{activeOffer.bonusAmount} bonus)
            </span>
          ) : (
            <span>
              Pay <strong className="text-white">₹{amount}</strong> &rarr; Receive <strong className="text-white">{creditedTokens} Tokens</strong> (select ₹50, ₹100, ₹200, or ₹500 for bonus tokens)
            </span>
          )}
        </div>
      ) : null}

      <Button className="mt-4 w-full" disabled={isPending || !isValidAmount} onClick={startTopUp} type="button">
        {isPending ? "Opening secure payment…" : `Pay ₹${isValidAmount ? amount : 0} · Get ${creditedTokens} Tokens`}
      </Button>
      <p className="mt-3 text-xs text-muted">Minimum ₹10 · Maximum ₹10,000 per top-up</p>
      {message ? (
        <p aria-live="polite" className="mt-4 rounded-xl border border-ember-500/35 bg-ember-700/15 p-3 text-sm font-medium text-ember-400">
          {message}
          {profileUrl ? (
            <a className="ml-1 underline" href={profileUrl}>
              Update profile
            </a>
          ) : null}
        </p>
      ) : null}
    </Card>
  );
}
