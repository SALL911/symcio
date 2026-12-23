/**
 * HubSpot 聯絡人寫入（以 email 為唯一鍵，已存在就更新）。
 *
 * 需要 HUBSPOT_PRIVATE_APP_TOKEN（或沿用電子報的 HUBSPOT_TOKEN），
 * 權限：crm.objects.contacts.read、crm.objects.contacts.write。
 * 自訂欄位 symcio_* 尚未在 HubSpot 建立時，會自動退回只寫標準欄位，註冊流程不會失敗。
 * 建立自訂欄位：node scripts/hubspot-setup-properties.mjs
 */
import type { MemberRecord, SyncResult } from "./types";

const API = "https://api.hubapi.com";

function splitName(name?: string | null): { firstname?: string; lastname?: string } {
  if (!name) return {};
  const trimmed = name.trim();
  // 中文姓名不拆；英文以最後一個空白拆成 first / last
  if (!/\s/.test(trimmed)) return { firstname: trimmed };
  const idx = trimmed.lastIndexOf(" ");
  return { firstname: trimmed.slice(0, idx), lastname: trimmed.slice(idx + 1) };
}

function clean(o: Record<string, string | null | undefined>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(o).filter(([, v]) => typeof v === "string" && v.length > 0),
  ) as Record<string, string>;
}

async function upsert(token: string, properties: Record<string, string>) {
  return fetch(`${API}/crm/v3/objects/contacts/batch/upsert`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      inputs: [{ idProperty: "email", id: properties.email, properties }],
    }),
  });
}

export function hubspotToken(): string | null {
  return process.env.HUBSPOT_PRIVATE_APP_TOKEN?.trim() || process.env.HUBSPOT_TOKEN?.trim() || null;
}

export async function syncToHubSpot(m: MemberRecord): Promise<SyncResult> {
  const token = hubspotToken();
  if (!token) return { target: "hubspot", status: "skipped", error: "hubspot-not-configured" };

  const standard = clean({
    email: m.email.toLowerCase(),
    ...splitName(m.name),
    company: m.company,
    jobtitle: m.title,
  });
  const extra = clean({
    hs_language: m.locale === "en" ? "en" : "zh-tw",
    symcio_signup_source: m.source,
    symcio_member_plan: m.plan ?? "free",
    symcio_member_since: m.createdAt.slice(0, 10),
  });

  try {
    let resp = await upsert(token, { ...standard, ...extra });
    if (resp.status === 400) {
      // 自訂欄位不存在或選項值不被接受：退回只寫標準欄位
      resp = await upsert(token, standard);
    }
    const text = await resp.text();
    if (!resp.ok) {
      return { target: "hubspot", status: "failed", error: `HTTP ${resp.status}: ${text.slice(0, 200)}` };
    }
    const id = (JSON.parse(text) as { results?: { id?: string }[] }).results?.[0]?.id;
    return { target: "hubspot", status: "ok", externalId: id };
  } catch (err) {
    return { target: "hubspot", status: "failed", error: err instanceof Error ? err.message : String(err) };
  }
}
