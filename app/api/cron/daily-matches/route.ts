import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

import { syncDailyMatches } from "@/lib/daily-matches";

export const dynamic = "force-dynamic";

function isAuthorizedCronRequest(request: Request): { ok: true } | { ok: false; status: 401 | 500; error: string } {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return { ok: false, status: 500, error: "CRON_SECRET is not configured." };
  }

  const provided = request.headers.get("authorization") ?? "";
  const expected = `Bearer ${secret}`;
  const providedBuf = Buffer.from(provided, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");

  if (providedBuf.length !== expectedBuf.length || !timingSafeEqual(providedBuf, expectedBuf)) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  return { ok: true };
}

export async function GET(request: Request) {
  const auth = isAuthorizedCronRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const result = await syncDailyMatches(new Date(), { skipPastSlots: true });
    return NextResponse.json({ ok: true, ...result }, { status: 200 });
  } catch (error) {
    console.error("Daily match cron sync failed", error);
    return NextResponse.json({ error: "Daily match sync failed." }, { status: 500 });
  }
}
