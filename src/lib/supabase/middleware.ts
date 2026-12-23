/**
 * 會員路徑的登入狀態更新與存取控制（由 src/middleware.ts 呼叫）。
 *   - /member、/en/member：未登入導向登入頁
 *   - /login、/signup（含 /en）：已登入導向會員中心
 */
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { authEnv } from "./env";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const env = authEnv();
  // 尚未設定時直接放行；頁面本身會顯示「尚未開放」
  if (!env) return response;

  const supabase = createServerClient(env.url, env.anon, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(toSet) {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const en = pathname === "/en" || pathname.startsWith("/en/");
  const prefix = en ? "/en" : "";
  const local = en ? pathname.slice(3) || "/" : pathname;

  if (local.startsWith("/member") && !user) {
    const to = request.nextUrl.clone();
    to.pathname = `${prefix}/login`;
    to.search = "";
    to.searchParams.set("next", pathname);
    return NextResponse.redirect(to);
  }
  if ((local === "/login" || local === "/signup") && user) {
    const to = request.nextUrl.clone();
    to.pathname = `${prefix}/member`;
    to.search = "";
    return NextResponse.redirect(to);
  }
  return response;
}
