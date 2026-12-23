/**
 * Supabase 連線設定（會員登入用）。
 *
 * 會員登入在瀏覽器端執行，需要 NEXT_PUBLIC_ 開頭的兩個變數：
 *   NEXT_PUBLIC_SUPABASE_URL、NEXT_PUBLIC_SUPABASE_ANON_KEY
 * 未設定時 authEnv() 回 null，登入與註冊頁會顯示「尚未開放」，不會報錯。
 * 網址只取網域（origin），避免貼上帶路徑的網址造成請求失敗。
 */
export function authEnv(): { url: string; anon: string } | null {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!raw || !anon) return null;
  try {
    return { url: new URL(raw).origin, anon };
  } catch {
    return null;
  }
}
