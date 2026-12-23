/**
 * 伺服器端 Supabase client（Server Component、Route Handler、Server Action）。
 * 以登入者身分連線，受 RLS 限制：會員只讀寫得到自己的資料。
 */
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { authEnv } from "./env";

export function createClient() {
  const env = authEnv();
  if (!env) throw new Error("auth-not-configured");
  const cookieStore = cookies();

  return createServerClient(env.url, env.anon, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(toSet) {
        try {
          toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Component 只能讀 cookie；寫入由 middleware 負責，這裡略過。
        }
      },
    },
  });
}
