import "dotenv/config";

import { prisma } from "../lib/prisma";
import { syncDailyMatches } from "../lib/daily-matches";

async function main() {
  const result = await syncDailyMatches(new Date(), { skipPastSlots: true });
  console.log(
    `Daily sync complete for ${result.dateKey} (IST): cancelled ${result.cancelledCount} empty past matches, created ${result.createdCount} matches.`,
  );
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
