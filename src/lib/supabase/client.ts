/**
 * 瀏覽器端 Supabase client（"use client" 元件使用）。
 * 登入狀態存在 cookie，與 server.ts 的伺服器端 client 共用。
 */
import { createBrowserClient } from "@supabase/ssr";
import { authEnv } from "./env";

export function createClient() {
  const env = authEnv();
  if (!env) throw new Error("auth-not-configured");
  return createBrowserClient(env.url, env.anon);
}
