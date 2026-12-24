/**
 * 會員資料同步到 HubSpot。
 *
 * 規則：
 *   1. 只同步註冊時勾選同意的會員（同意紀錄存在帳號的 user_metadata.consent_at）。
 *      沒有同意紀錄的帳號（例如在 Supabase 後台手動建立的）不會送出，記為 skipped。
 *   2. 失敗不影響登入；結果寫入 member_sync_log，失敗的由每日排程重試。
 *   3. 成功或 skipped 都會標記 crm_synced_at，避免每天重複處理。
 */
import { adminClient } from "@/lib/supabase/admin";
import { syncToHubSpot } from "./hubspot";
import { MEMBER_COLUMNS, toMemberRecord, type MemberRow } from "./from-member-row";
import type { SyncResult } from "./types";

export async function syncMemberById(memberId: string): Promise<SyncResult> {
  const sb = adminClient();
  if (!sb) return { target: "hubspot", status: "skipped", error: "supabase-not-configured" };

  const { data: row, error } = await sb
    .from("members")
    .select(MEMBER_COLUMNS)
    .eq("id", memberId)
    .maybeSingle();
  if (error || !row) {
    return { target: "hubspot", status: "failed", error: error?.message || "member-not-found" };
  }
  const rec = toMemberRecord(row as MemberRow);
  if (!rec) return { target: "hubspot", status: "skipped", error: "no-email" };

  let result: SyncResult;
  const { data: auth } = await sb.auth.admin.getUserById(memberId);
  const meta = (auth?.user?.user_metadata ?? {}) as Record<string, unknown>;
  if (!auth?.user?.email_confirmed_at) {
    // Email 尚未驗證：先不送，等驗證後再同步
    return { target: "hubspot", status: "skipped", error: "email-not-confirmed" };
  }
  if (typeof meta.consent_at !== "string") {
    result = { target: "hubspot", status: "skipped", error: "no-consent" };
  } else {
    result = await syncToHubSpot(rec);
  }

  const { error: logErr } = await sb.from("member_sync_log").insert({
    email: rec.email.toLowerCase(),
    member_id: memberId,
    target: result.target,
    status: result.status,
    external_id: result.externalId ?? null,
    error: result.error ?? null,
  });
  if (logErr) console.warn("[sync] member_sync_log insert failed:", logErr.message);

  // 未設定 HubSpot 時不標記完成，設定好之後排程會補送
  const done = result.status === "ok" || result.error === "no-consent";
  if (done) {
    await sb.from("members").update({ crm_synced_at: new Date().toISOString() }).eq("id", memberId);
  }
  if (result.status === "failed") console.warn("[sync] hubspot failed for member %s: %s", memberId, result.error);
  return result;
}
