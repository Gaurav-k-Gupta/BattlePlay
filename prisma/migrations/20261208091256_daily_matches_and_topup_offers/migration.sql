-- AlterEnum
ALTER TYPE "TxType" ADD VALUE 'TOPUP_BONUS';

-- AlterTable
ALTER TABLE "Match" ADD COLUMN     "placementPrizes" JSONB;

-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN     "bonusAmount" DECIMAL(10,2);

-- CreateIndex
CREATE INDEX "Match_status_matchTime_idx" ON "Match"("status", "matchTime");

-- CreateIndex
CREATE INDEX "Match_category_status_matchTime_idx" ON "Match"("category", "status", "matchTime");
