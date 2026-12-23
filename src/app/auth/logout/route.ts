import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 登出只接受 POST（會員中心的表單），避免外部連結或圖片標籤把人登出。
export async function POST(request: NextRequest) {
  try {
    await createClient().auth.signOut();
  } catch {
    /* 可能已登出或尚未設定，直接導回首頁 */
  }
  const en = (request.headers.get("referer") || "").includes("/en/");
  return NextResponse.redirect(new URL(en ? "/en" : "/", request.url), 303);
}
