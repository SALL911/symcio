/**
 * Service-role Supabase client（只在伺服器端使用，繞過 RLS）。
 * 沿用名單系統的連線設定；未設定時回 null，由呼叫端降級處理。
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { leadsSupabase } from "@/lib/leads/capture";

export function adminClient(): SupabaseClient | null {
  try {
    return leadsSupabase();
  } catch {
    return null;
  }
}
