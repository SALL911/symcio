import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { hasKitConfig, subscribeToKit } from "@/brandos/kit/client";
import { send as sendEmail } from "@/brandos/email/resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 每週電子報訂閱端點。
// 寫入 Supabase leads 表(source=newsletter)作為 single source of truth,
// 同時 fan-out 到 Kit (ConvertKit) 讓電子報平台立刻能寄 drip / campaign。
// Kit 同步失敗不會讓訂閱整個失敗 —— Supabase 才是權威,之後可補推。
//
// Supabase 未設定時回 202(已收到),避免訂閱表單在前端顯示失敗,
// 但 server log 會記下,以便日後手動補抓。

const BodySchema = z.object({
  email: z.string().trim().email().max(254),
});

function supa() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

async function syncToKit(email: string): Promise<void> {
  if (!hasKitConfig()) return;
  const result = await subscribeToKit(email);
  if (!result.ok) {
    console.warn(
      "[newsletter] kit sync failed email=%s status=%d err=%s",
      email,
      result.status,
      result.error,
    );
  }
}

// 訂閱確認信直接經 Resend 寄出，不依賴 Kit：Kit 只建立訂閱者，不保證寄任何信。
async function sendWelcome(email: string): Promise<{ ok: boolean; error?: string }> {
  const from = process.env.RESEND_FROM_ADDRESS || "Symcio <info@symcio.tw>";
  const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"></head>
<body style="margin:0;font-family:-apple-system,Segoe UI,Noto Sans TC,sans-serif;background:#f7f7f7;color:#0B0F19;">
<table width="100%" style="padding:32px 16px;"><tr><td align="center"><table width="560" style="background:#fff;max-width:560px;">
<tr><td style="padding:24px 32px;border-bottom:1px solid #eee;"><h1 style="margin:0;font-size:22px;">已收到你的訂閱</h1></td></tr>
<tr><td style="padding:24px 32px;font-size:14px;line-height:1.7;">
<p style="margin:0 0 14px;">謝謝訂閱 Symcio 品牌治理雙週刊。這個信箱（${email.replace(/[<>&"]/g, "")}）已加入名單，下一期發刊時會寄給你。</p>
<p style="margin:0 0 14px;">先看最新內容：<a href="https://symcio.tw/news" style="color:#0B0F19;">symcio.tw/news</a></p>
<p style="margin:0;font-size:12px;color:#6B7280;">不是你本人訂閱，或想取消，直接回覆這封信即可，我們會移除。</p>
</td></tr></table></td></tr></table></body></html>`;
  return sendEmail({ from, to: email, subject: "[Symcio] 已收到你的訂閱", html, replyTo: "info@symcio.tw" });
}

async function notifyOwner(email: string, welcome: boolean, kit: string, db: string) {
  const to = process.env.LEAD_NOTIFY_EMAIL?.trim() || "info@symcio.tw";
  const from = process.env.RESEND_FROM_ADDRESS || "Symcio <info@symcio.tw>";
  const html = `<p>新電子報訂閱：<b>${email.replace(/[<>&"]/g, "")}</b></p><ul><li>資料庫：${db}</li><li>Kit：${kit}</li><li>確認信：${welcome ? "已寄出" : "未寄出"}</li></ul>`;
  const r = await sendEmail({ from, to, subject: `[Symcio] 電子報新訂閱 ${email}`, html });
  if (!r.ok) console.error("[newsletter] owner notify failed", r.error);
}

export async function POST(req: Request) {
  let parsed: z.infer<typeof BodySchema>;
  try {
    parsed = BodySchema.parse(await req.json());
  } catch (err) {
    const msg =
      err instanceof z.ZodError
        ? err.issues.map((i) => i.message).join(", ")
        : "bad body";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }

  const sb = supa();
  if (!sb) {
    console.warn("[newsletter] supabase not configured; email=%s", parsed.email);
    const [w] = await Promise.all([sendWelcome(parsed.email), syncToKit(parsed.email)]);
    if (!w.ok) console.error("[newsletter] welcome failed", w.error);
    await notifyOwner(parsed.email, w.ok, hasKitConfig() ? "已嘗試同步" : "未設定", "未寫入（Supabase 未設定）");
    return NextResponse.json(
      {
        ok: true,
        message: w.ok
          ? "已收到訂閱，確認信已寄出，請查收（沒看到請檢查垃圾信件匣）。"
          : "已收到訂閱，我們會手動補寄確認信。",
      },
      { status: 202 },
    );
  }

  const { error } = await sb.from("leads").insert({
    email: parsed.email,
    name: parsed.email,
    company: "",
    source: "newsletter",
    status: "subscribed",
    notes: "channel=symcio-weekly",
  });

  if (error && !/duplicate|unique/i.test(error.message)) {
    console.error("[newsletter] insert failed", error);
    return NextResponse.json(
      { ok: false, error: "訂閱失敗,請稍後再試或來信 info@symcio.tw。" },
      { status: 500 },
    );
  }

  const [w] = await Promise.all([sendWelcome(parsed.email), syncToKit(parsed.email)]);
  if (!w.ok) console.error("[newsletter] welcome failed", w.error);
  await notifyOwner(parsed.email, w.ok, hasKitConfig() ? "已嘗試同步" : "未設定", "已寫入 Supabase");

  return NextResponse.json({
    ok: true,
    message: w.ok
      ? "已收到訂閱，確認信已寄出，請查收（沒看到請檢查垃圾信件匣）。"
      : "已收到訂閱，我們會手動補寄確認信。",
  });
}
