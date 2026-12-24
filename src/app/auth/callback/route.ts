/**
 * Supabase 登入回呼（Email 確認信、重設密碼信的連結都會先到這裡）。
 *
 * 1. 用網址上的 code 換成登入狀態（寫入 cookie）
 * 2. 第一次驗證成功：補上會員的註冊來源、公司名稱與語系
 * 3. 把會員同步到 HubSpot；失敗不影響登入，由每日排程重試
 */
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { syncMemberById } from "@/lib/sync/member";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** 只允許站內相對路徑，避免被帶到外部網站。 */
function safeNext(v: string | null): string {
  return v && v.startsWith("/") && !v.startsWith("//") ? v : "/member";
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const code = url.searchParams.get("code");
  const next = safeNext(url.searchParams.get("next"));
  const login = next.startsWith("/en/") ? "/en/login" : "/login";

  if (!code) return NextResponse.redirect(new URL(`${login}?error=missing-code`, request.url));

  try {
    const supabase = createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return NextResponse.redirect(new URL(`${login}?error=link-invalid`, request.url));
    if (data.user) await onAuthenticated(data.user);
    return NextResponse.redirect(new URL(next, request.url));
  } catch {
    return NextResponse.redirect(new URL(`${login}?error=callback-failed`, request.url));
  }
}

async function onAuthenticated(user: { id: string; user_metadata?: Record<string, unknown> }) {
  const sb = adminClient();
  if (!sb) return;
  try {
    const { data: row } = await sb
      .from("members")
      .select("signup_source, company_name, crm_synced_at")
      .eq("id", user.id)
      .maybeSingle();
    if (!row || row.crm_synced_at) return;

    const meta = user.user_metadata ?? {};
    await sb
      .from("members")
      .update({
        signup_source: row.signup_source || "member-signup",
        company_name: row.company_name || (typeof meta.company === "string" ? meta.company : null),
        locale: meta.locale === "en" ? "en" : "zh-TW",
      })
      .eq("id", user.id);
    await syncMemberById(user.id);
  } catch (err) {
    console.error("[auth/callback] post-login sync failed", err instanceof Error ? err.message : err);
  }
}
