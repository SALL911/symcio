/**
 * 每日補同步：把還沒送到 HubSpot 的會員重送一次。
 * 涵蓋：驗證當下 HubSpot 暫時失敗、HubSpot 設定完成前就註冊的會員。
 * 尚未驗證 Email 或沒有同意紀錄的會員不會送出（見 src/lib/sync/member.ts）。
 *
 * 保護：Vercel Cron 會帶 Authorization: Bearer $CRON_SECRET；未設定時一律拒絕。
 */
import { NextResponse } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { hubspotToken } from "@/lib/sync/hubspot";
import { syncMemberById } from "@/lib/sync/member";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BATCH = 40;

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const sb = adminClient();
  if (!sb) return NextResponse.json({ ok: false, error: "supabase-not-configured" }, { status: 503 });
  if (!hubspotToken()) return NextResponse.json({ ok: true, skipped: "hubspot-not-configured" });

  const { data, error } = await sb
    .from("members")
    .select("id")
    .is("crm_synced_at", null)
    .order("created_at")
    .limit(BATCH);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  let synced = 0;
  let failed = 0;
  let skipped = 0;
  for (const row of data ?? []) {
    const r = await syncMemberById(row.id as string);
    if (r.status === "ok") synced++;
    else if (r.status === "failed") failed++;
    else skipped++;
  }
  return NextResponse.json({ ok: failed === 0, processed: data?.length ?? 0, synced, skipped, failed });
}
