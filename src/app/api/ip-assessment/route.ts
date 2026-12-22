import { NextResponse } from "next/server";
import { z } from "zod";
import { leadsSupabase } from "@/lib/leads/capture";
import { IP_VERSION, scoreIp, validAnswers } from "@/lib/ip/score";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// IP 定位自評：作答者在結果頁勾選同意後，才會把作答送到這裡。
// 只存作答、重算後的分數、自願填寫的稱呼與 email、轉介代碼、同意紀錄。
// 不存 IP 位址與 User-Agent。分數由伺服器重算。

// 告知文字版本；頁面上的告知文字有修改時，兩邊要一起改版號
const CONSENT_VERSIONS = ["2026-12-22-draft"];
const RETENTION_MONTHS = 12;

const Body = z.object({
  answers: z.record(z.string(), z.unknown()),
  consent: z.literal(true),
  consent_version: z.string().max(40),
  name: z.string().trim().max(100).optional(),
  email: z.union([z.string().trim().email().max(255), z.literal("")]).optional(),
  ref: z.string().regex(/^[a-z0-9_-]{1,64}$/i).optional(),
  website: z.string().max(0).optional(), // 蜜罐欄位：真人不會填
});

const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let body: z.infer<typeof Body>;
  try {
    const text = await req.text();
    if (text.length > 8000) return bad("too_large", 413);
    body = Body.parse(JSON.parse(text));
  } catch {
    return bad("invalid_body");
  }
  if (!CONSENT_VERSIONS.includes(body.consent_version)) return bad("consent_version");
  if (!validAnswers(body.answers)) return bad("invalid_answers");

  const sb = leadsSupabase();
  if (!sb) return bad("not_configured", 503);

  const s = scoreIp(body.answers);
  const now = new Date();
  const deleteAfter = new Date(now);
  deleteAfter.setMonth(deleteAfter.getMonth() + RETENTION_MONTHS);

  const { error } = await sb.from("ip_self_assessments").insert({
    questionnaire_version: IP_VERSION,
    answers: body.answers,
    scores: s.scores,
    influence: s.influence,
    monetization: s.monetization,
    stability: s.stability,
    top1: s.top1,
    top2: s.top2,
    display_name: body.name || null,
    email: body.email || null,
    ref: body.ref || null,
    consent_at: now.toISOString(),
    consent_version: body.consent_version,
    delete_after: deleteAfter.toISOString().slice(0, 10),
  });
  if (error) {
    console.error("[ip-assessment] insert failed", error.message);
    return bad("store_failed", 500);
  }
  return NextResponse.json({ ok: true });
}
