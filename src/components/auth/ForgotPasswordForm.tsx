"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { authEnv } from "@/lib/supabase/env";
import type { Locale } from "@/lib/i18n";
import { AUTH_COPY, friendlyAuthError } from "./copy";

export function ForgotPasswordForm({ locale }: { locale: Locale }) {
  const t = AUTH_COPY[locale];
  const prefix = locale === "en" ? "/en" : "";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const ready = authEnv() !== null;

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(`${prefix}/reset-password`)}`,
      });
      if (err) throw err;
      setSent(true);
    } catch (e) {
      setError(friendlyAuthError(e instanceof Error ? e.message : "", t));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-card border border-line bg-surface p-8 md:p-10">
        <h1 className="text-2xl font-extrabold text-ink md:text-3xl">{t.forgotTitle}</h1>
        <p className="mt-2 text-sm text-muted">{t.forgotLead}</p>

        {!ready && (
          <div role="status" className="mt-6 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-ink">
            {t.notReady}
          </div>
        )}

        {sent ? (
          <div role="status" className="mt-6 rounded-lg border border-excellent/40 bg-excellent/10 px-4 py-4 text-sm text-excellent">
            {t.forgotSent}
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[1px] text-muted"
              >
                {t.email}
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full rounded-lg border border-line-soft bg-surface-2 px-3.5 py-3 text-[15px] text-ink focus:border-accent focus:outline-none"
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
              {loading ? t.working : t.forgotSubmit}
            </button>
          </form>
        )}
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        <Link href={`${prefix}/login`} className="text-accent no-underline">{t.backToLogin}</Link>
      </p>
    </div>
  );
}
