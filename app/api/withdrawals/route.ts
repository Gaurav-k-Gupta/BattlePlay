import { Prisma } from "@/generated/prisma/client";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { withdrawalRequestSchema } from "@/lib/validation/withdrawals";
import { getWalletSummary } from "@/lib/wallet-balance";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = withdrawalRequestSchema.safeParse(body);

  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Invalid withdrawal request.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication is required." }, { status: 401 });
  }

  try {
    const withdrawal = await prisma.$transaction(
      async (tx) => {
        const { balance, maxWithdrawable } = await getWalletSummary(user.id, tx);
        const withdrawalAmount = new Prisma.Decimal(parsed.data.amount);

        if (balance.lessThan(withdrawalAmount)) {
          throw new Error("INSUFFICIENT_BALANCE");
        }
        if (maxWithdrawable.lessThan(withdrawalAmount)) {
          throw new Error(`EXCEEDS_WITHDRAWABLE:${maxWithdrawable.toFixed(2)}`);
        }

        const requestRow = await tx.withdrawalRequest.create({
          data: {
            userId: user.id,
            amount: withdrawalAmount,
            upiId: parsed.data.upiId,
            status: "PENDING",
          },
        });

        await tx.transaction.create({
          data: {
            userId: user.id,
            type: "WITHDRAWAL",
            amount: withdrawalAmount,
            status: "SUCCESS",
            relatedWithdrawalId: requestRow.id,
            note: `Withdrawal request to ${parsed.data.upiId}`,
          },
        });

        return requestRow;
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );

    return NextResponse.json({ withdrawal }, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "INSUFFICIENT_BALANCE") {
        return NextResponse.json({ error: "Insufficient wallet balance." }, { status: 400 });
      }
      if (error.message.startsWith("EXCEEDS_WITHDRAWABLE:")) {
        const limit = error.message.split(":")[1] ?? "0.00";
        return NextResponse.json(
          { error: `Maximum withdrawable amount is ${limit} Tokens (winnings + 60% of unspent deposits).` },
          { status: 400 },
        );
      }
    }
    return NextResponse.json({ error: "Withdrawal request could not be completed." }, { status: 500 });
  }
}
