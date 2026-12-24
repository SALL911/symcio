/** 會員同步到 HubSpot 的共用資料形狀。 */
export interface MemberRecord {
  email: string;
  name?: string | null;
  company?: string | null;
  title?: string | null;
  /** member-signup / import … */
  source: string;
  plan?: string | null;
  /** zh-TW / en */
  locale?: string | null;
  supabaseId?: string | null;
  /** ISO timestamp */
  createdAt: string;
}

export interface SyncResult {
  target: "hubspot";
  /** ok：已寫入；skipped：未設定或未取得同意；failed：API 錯誤（每日排程會重試） */
  status: "ok" | "skipped" | "failed";
  externalId?: string;
  error?: string;
}
