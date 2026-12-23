"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Locale } from "@/lib/i18n";
import { AUTH_COPY, friendlyAuthError } from "./copy";

/**
 * 重設密碼頁。訪客從重設信的連結進來時，/auth/callback 已經建立登入狀態，
 * 這裡只需要請對方輸入新密碼。
 */
export function ResetPasswordForm({ locale }: { locale: Locale }) {
  const t = AUTH_COPY[locale];
  const prefix = locale === "en" ? "/en" : "";
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (cancelled) return;
        setReady(!!session);
        if (!session) setError(t.resetNoSession);
      } catch (e) {
        if (!cancelled) setError(friendlyAuthError(e instanceof Error ? e.message : "", t));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [t]);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setError(null);
    if (password.length < 8) return setError(t.errShort);
    if (password !== confirm) return setError(t.resetMismatch);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.updateUser({ password });
      if (err) throw err;
      setDone(true);
      setTimeout(() => router.push(`${prefix}/member`), 2000);
    } catch (e) {
      setError(friendlyAuthError(e instanceof Error ? e.message : "", t));
    } finally {
      setLoading(false);
    }
  }

  const input =
    "w-full rounded-lg border border-line-soft bg-surface-2 px-3.5 py-3 text-[15px] text-ink focus:border-accent focus:outline-none";
  const label = "mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[1px] text-muted";

  return (
    <div className="w-full max-w-md">
      <div className="rounded-card border border-line bg-surface p-8 md:p-10">
        <h1 className="text-2xl font-extrabold text-ink md:text-3xl">{t.resetTitle}</h1>
        {done ? (
          <div role="status" className="mt-6 rounded-lg border border-excellent/40 bg-excellent/10 px-4 py-4 text-sm text-excellent">
            {t.resetDone}
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="reset-password" className={label}>{t.resetNew}</label>
              <input
                id="reset-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
                placeholder={t.passwordPh}
                className={input}
              />
            </div>
            <div>
              <label htmlFor="reset-confirm" className={label}>{t.resetConfirm}</label>
              <input
                id="reset-confirm"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
                className={input}
              />
            </div>
            {error && (
              <div role="alert" className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading || !ready}
              className="w-full rounded-card bg-accent px-5 py-3 text-sm font-bold text-white transition hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? t.working : t.resetSubmit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
