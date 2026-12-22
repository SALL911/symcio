import { NextResponse } from "next/server";
import { assertAdmin } from "@/lib/admin/auth";
import { leadsSupabase } from "@/lib/leads/capture";
import { IP_CONSTRUCTS, IP_ITEM_IDS } from "@/lib/ip/score";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 匯出 IP 定位自評資料（CSV）。路徑在 /admin 底下，由 middleware 的 Basic Auth 保護。

function cell(v: unknown): string {
  let s = v === null || v === undefined ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // 避免試算表把內容當公式執行
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET(req: Request) {
  try {
    assertAdmin();
  } catch {
    return new NextResponse("unauthorized", { status: 401 });
  }
  const sb = leadsSupabase();
  if (!sb) return new NextResponse("supabase-not-configured", { status: 503 });
  const ref = new URL(req.url).searchParams.get("ref") || "";

  let q = sb.from("ip_self_assessments").select("*").order("created_at", { ascending: false }).limit(5000);
  if (/^[a-z0-9_-]{1,64}$/i.test(ref)) q = q.eq("ref", ref);
  const { data, error } = await q;
  if (error) return new NextResponse(error.message, { status: 500 });

  const codes = IP_CONSTRUCTS.map((c) => c.code);
  const head = [
    "created_at", "display_name", "email", "ref", "questionnaire_version",
    ...codes.map((c) => `score_${c}`), "influence", "monetization", "stability", "top1", "top2",
    ...IP_ITEM_IDS, "consent_at", "consent_version", "delete_after",
  ];
  const lines = [head.join(",")];
  for (const r of data || []) {
    lines.push(
      [
        r.created_at, r.display_name, r.email, r.ref, r.questionnaire_version,
        ...codes.map((c) => r.scores?.[c]), r.influence, r.monetization, r.stability, r.top1, r.top2,
        ...IP_ITEM_IDS.map((id) => r.answers?.[id]), r.consent_at, r.consent_version, r.delete_after,
      ]
        .map(cell)
        .join(","),
    );
  }
  return new NextResponse("\uFEFF" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ip-self-assessments-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
