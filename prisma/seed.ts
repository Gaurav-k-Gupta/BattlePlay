import "dotenv/config";

import { prisma } from "../lib/prisma";
import { buildDailyMatchesForIstDate } from "../lib/match-schedule";

async function main() {
  const emails = process.env.ADMIN_EMAIL?.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean) || [];

  if (emails.length === 0) {
    throw new Error("ADMIN_EMAIL must be set before seeding an admin user.");
  }

  const name = process.env.ADMIN_NAME?.trim() || "BattlePlay Admin";

  for (const email of emails) {
    const admin = await prisma.user.upsert({
      where: { email },
      update: { name, role: "ADMIN" },
      create: { name, email, role: "ADMIN" },
    });
    console.log(`Seeded admin user: ${admin.email}`);
  }

  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const candidates = [
    ...buildDailyMatchesForIstDate(now, { createdBy: "seed", minMatchTime: now }).matches,
    ...buildDailyMatchesForIstDate(tomorrow, { createdBy: "seed" }).matches,
  ];

  const created = await prisma.match.createMany({
    data: candidates,
    skipDuplicates: true,
  });

  console.log(`Seeded ${created.count} new scheduled matches (${candidates.length} total slots checked).`);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
