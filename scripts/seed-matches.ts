import "dotenv/config";

import { prisma } from "../lib/prisma";
import { syncDailyMatches } from "../lib/daily-matches";

async function main() {
  console.log("Running daily match sync (IST)...");
  const result = await syncDailyMatches(new Date(), { skipPastSlots: true });
  console.log(
    `Date ${result.dateKey}: cancelled ${result.cancelledCount} empty past matches, created ${result.createdCount} matches.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
