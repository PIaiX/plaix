import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const row = getDb().prepare("SELECT 1 AS ok").get() as { ok: number };
    return NextResponse.json({ ok: row.ok === 1, service: "plaix-site", time: new Date().toISOString() });
  } catch {
    return NextResponse.json({ ok: false, service: "plaix-site" }, { status: 503 });
  }
}
