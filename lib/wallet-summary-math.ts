import { Prisma, type TxType } from "../generated/prisma/client";

export const CREDIT_TX_TYPES = new Set<TxType>([
  "TOPUP",
  "TOPUP_BONUS",
  "WINNINGS",
  "PROMO_BONUS",
  "REFERRAL_BONUS",
  "REFUND",
]);

const DEPOSIT_WITHDRAWABLE_RATIO = new Prisma.Decimal("0.60");

export type WalletLedgerEntry = {
  type: TxType;
  amount: Prisma.Decimal;
  relatedMatchId: string | null;
};

export type WalletSummary = {
  balance: Prisma.Decimal;
  maxWithdrawable: Prisma.Decimal;
  playableOnly: Prisma.Decimal;
};

/**
 * Pure chronological 2-bucket calculation over SUCCESS ledger entries:
 * - WINNINGS: 100% withdrawable
 * - TOPUP: 60% withdrawable + 40% playable-only
 * - TOPUP_BONUS / PROMO_BONUS / REFERRAL_BONUS: 100% playable-only
 * - MATCH_FEE: consumes playable-only first, then withdrawable
 * - REFUND: restores the exact split taken by the matching MATCH_FEE
 * - WITHDRAWAL: consumes withdrawable first (falling back to playableOnly for legacy rows)
 */
export function computeWalletSummaryFromTransactions(transactions: readonly WalletLedgerEntry[]): WalletSummary {
  let totalBalance = new Prisma.Decimal(0);
  let withdrawable = new Prisma.Decimal(0);
  let playableOnly = new Prisma.Decimal(0);
  const matchFeeSplits = new Map<string, Array<{ fromPlayable: Prisma.Decimal; fromWithdrawable: Prisma.Decimal }>>();

  for (const entry of transactions) {
    const amount = entry.amount;
    if (CREDIT_TX_TYPES.has(entry.type)) {
      totalBalance = totalBalance.plus(amount);
    } else {
      totalBalance = totalBalance.minus(amount);
    }

    switch (entry.type) {
      case "TOPUP": {
        const withdrawablePart = amount.mul(DEPOSIT_WITHDRAWABLE_RATIO).toDecimalPlaces(2);
        const playablePart = amount.minus(withdrawablePart);
        withdrawable = withdrawable.plus(withdrawablePart);
        playableOnly = playableOnly.plus(playablePart);
        break;
      }
      case "TOPUP_BONUS":
      case "PROMO_BONUS":
      case "REFERRAL_BONUS": {
        playableOnly = playableOnly.plus(amount);
        break;
      }
      case "WINNINGS": {
        withdrawable = withdrawable.plus(amount);
        break;
      }
      case "MATCH_FEE": {
        const fromPlayable = Prisma.Decimal.min(playableOnly, amount);
        const remaining = amount.minus(fromPlayable);
        const fromWithdrawable = Prisma.Decimal.min(withdrawable, remaining);
        playableOnly = playableOnly.minus(fromPlayable);
        withdrawable = withdrawable.minus(fromWithdrawable);

        if (entry.relatedMatchId) {
          const stack = matchFeeSplits.get(entry.relatedMatchId) ?? [];
          stack.push({ fromPlayable, fromWithdrawable });
          matchFeeSplits.set(entry.relatedMatchId, stack);
        }
        break;
      }
      case "REFUND": {
        const stack = entry.relatedMatchId ? matchFeeSplits.get(entry.relatedMatchId) : undefined;
        const previousSplit = stack?.pop();
        if (previousSplit && previousSplit.fromPlayable.plus(previousSplit.fromWithdrawable).equals(amount)) {
          playableOnly = playableOnly.plus(previousSplit.fromPlayable);
          withdrawable = withdrawable.plus(previousSplit.fromWithdrawable);
        } else {
          playableOnly = playableOnly.plus(amount);
        }
        break;
      }
      case "WITHDRAWAL": {
        const fromWithdrawable = Prisma.Decimal.min(withdrawable, amount);
        const remainder = amount.minus(fromWithdrawable);
        withdrawable = withdrawable.minus(fromWithdrawable);
        if (remainder.greaterThan(0)) {
          playableOnly = Prisma.Decimal.max(0, playableOnly.minus(remainder));
        }
        break;
      }
    }
  }

  const clampedBalance = Prisma.Decimal.max(0, totalBalance);
  const maxWithdrawable = Prisma.Decimal.max(0, Prisma.Decimal.min(clampedBalance, withdrawable));
  const finalPlayableOnly = Prisma.Decimal.max(0, clampedBalance.minus(maxWithdrawable));

  return {
    balance: totalBalance,
    maxWithdrawable,
    playableOnly: finalPlayableOnly,
  };
}
