"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { authEnv } from "@/lib/supabase/env";
import type { Locale } from "@/lib/i18n";
import { AUTH_COPY, MEMBER_CONSENT_VERSION, friendlyAuthError } from "./copy";

type Mode = "login" | "signup";

const LABEL = "mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[1px] text-muted";
const INPUT =
  "w-full rounded-lg border border-line-soft bg-surface-2 px-3.5 py-3 text-[15px] text-ink focus:border-accent focus:outline-none";

export function AuthForm({ mode, locale }: { mode: Mode; locale: Locale }) {
  const t = AUTH_COPY[locale];
  const prefix = locale === "en" ? "/en" : "";
  const router = useRouter();
  const params = useSearchParams();
  const rawNext = params.get("next");
  // 只接受站內相對路徑，避免被帶到外部網站
  const next = rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : `${prefix}/member`;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [company, setCompany] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const ready = authEnv() !== null;

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setError(null);
    setInfo(null);
    if (mode === "signup" && !consent) {
      setError(t.consentRequired);
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error: err } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
            data: {
              full_name: displayName || email.split("@")[0],
              company: company || undefined,
              locale: locale === "en" ? "en" : "zh-TW",
              consent_at: new Date().toISOString(),
              consent_version: MEMBER_CONSENT_VERSION,
            },
          },
        });
        if (err) throw err;
        if (data.session) {
          // 專案未開啟 Email 驗證時會直接登入
          router.push(next);
          router.refresh();
        } else {
          setInfo(t.signupDone);
        }
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) throw err;
        router.push(next);
        router.refresh();
      }
    } catch (e) {
      setError(friendlyAuthError(e instanceof Error ? e.message : "", t));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="rounded-card border border-line bg-surface p-8 md:p-10">
        <h1 className="text-2xl font-extrabold text-ink md:text-3xl">
          {mode === "signup" ? t.signupTitle : t.loginTitle}
        </h1>
        <p className="mt-2 text-sm text-muted">{mode === "signup" ? t.signupLead : t.loginLead}</p>

        {!ready && (
          <div role="status" className="mt-6 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-ink">
            {t.notReady}
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-6 space-y-4" aria-disabled={!ready}>
          {mode === "signup" && (
            <>
              <div>
                <label htmlFor="auth-display-name" className={LABEL}>{t.name}</label>
                <input
                  id="auth-display-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={t.namePh}
                  autoComplete="name"
                  maxLength={120}
                  className={INPUT}
                />
              </div>
              <div>
                <label htmlFor="auth-company" className={LABEL}>{t.company}</label>
                <input
                  id="auth-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  autoComplete="organization"
                  maxLength={255}
                  className={INPUT}
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="auth-email" className={LABEL}>{t.email}</label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="you@company.com"
              className={INPUT}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="auth-password" className={LABEL.replace("mb-1.5 ", "")}>{t.password}</label>
              {mode === "login" && (
                <Link href={`${prefix}/forgot-password`} className="font-mono text-[11px] text-accent no-underline hover:underline">
                  {t.forgot}
                </Link>
              )}
            </div>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              placeholder={mode === "signup" ? t.passwordPh : ""}
              className={INPUT}
            />
          </div>

          {mode === "signup" && (
            <label className="flex items-start gap-3 text-[13px] leading-relaxed text-muted">
              <input
                id="auth-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 flex-none accent-[#1E4D32]"
              />
              <span>{t.consent}</span>
            </label>
          )}

          {error && (
            <div role="alert" className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
              {error}
            </div>
          )}
          {info && (
            <div role="status" className="rounded-lg border border-excellent/40 bg-excellent/10 px-4 py-3 text-sm text-excellent">
              {info}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !ready}
            className="w-full rounded-card bg-accent px-5 py-3 text-sm font-bold text-white transition hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? t.working : mode === "signup" ? t.submitSignup : t.submitLogin}
          </button>
        </form>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        {mode === "signup" ? (
          <>
            {t.haveAccount}{" "}
            <Link href={`${prefix}/login`} className="text-accent no-underline">{t.toLogin}</Link>
          </>
        ) : (
          <>
            {t.noAccount}{" "}
            <Link href={`${prefix}/signup`} className="text-accent no-underline">{t.toSignup}</Link>
          </>
        )}
      </p>
    </div>
  );
}
