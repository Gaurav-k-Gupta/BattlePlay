import "server-only";

import { cache } from "react";

import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import {
  computeWalletSummaryFromTransactions,
  CREDIT_TX_TYPES,
  type WalletLedgerEntry,
  type WalletSummary,
} from "@/lib/wallet-summary-math";

export { computeWalletSummaryFromTransactions, CREDIT_TX_TYPES, type WalletLedgerEntry, type WalletSummary };

type DbClient = Pick<typeof prisma, "transaction"> | Prisma.TransactionClient;

export async function getWalletSummary(userId: string, db: DbClient = prisma): Promise<WalletSummary> {
  const transactions = await db.transaction.findMany({
    where: { userId, status: "SUCCESS" },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    select: { type: true, amount: true, relatedMatchId: true },
  });

  return computeWalletSummaryFromTransactions(transactions);
}

export const getWalletBalance = cache(async (userId: string) => {
  const summary = await getWalletSummary(userId, prisma);
  return summary.balance;
});
