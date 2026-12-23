import Link from "next/link";
import { redirect } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";
import { authEnv } from "@/lib/supabase/env";
import { syncMemberById } from "@/lib/sync/member";
import { SOCIAL_LINKS } from "@/lib/social";
import type { Locale } from "@/lib/i18n";
import { updateProfile } from "@/app/member/actions";

const T = {
  zh: {
    hello: (n: string) => `${n}，歡迎回來`,
    profile: "基本資料",
    profileNote: "這些資料只用於會員服務與聯繫。",
    name: "姓名",
    company: "公司 / 品牌",
    title: "職稱",
    save: "儲存",
    start: "從這裡開始",
    links: [
      { href: "/ip/", label: "IP 定位自評", desc: "30 題找出你最強的兩項定位。" },
      { href: "/tools/brand-check", label: "免費品牌 AI 健檢", desc: "看看 AI 怎麼介紹你的品牌。" },
      { href: "/baseline", label: "品牌估值就緒度檢核", desc: "檢查對外識別資料是否一致。" },
      { href: "/subscribe", label: "訂閱品牌治理雙週刊", desc: "隔週整理品牌治理與 AI 可見度重點。" },
    ],
    social: "官方社群",
    logout: "登出",
    data: "想查詢、更正或刪除你的資料，請來信 info@symcio.tw。",
  },
  en: {
    hello: (n: string) => `Welcome back, ${n}`,
    profile: "Your details",
    profileNote: "We use these details only for member services and to contact you.",
    name: "Name",
    company: "Company / brand",
    title: "Job title",
    save: "Save",
    start: "Start here",
    links: [
      { href: "/ip/", label: "IP positioning self-assessment (Chinese)", desc: "30 questions to find your two strongest positions." },
      { href: "/tools/brand-check", label: "Free brand AI check-up (Chinese)", desc: "See how AI describes your brand." },
      { href: "/baseline", label: "Brand valuation readiness check (Chinese)", desc: "Check that your public identity data is consistent." },
      { href: "/subscribe", label: "Subscribe to the newsletter (Chinese)", desc: "Brand governance and AI visibility notes every two weeks." },
    ],
    social: "Official channels",
    logout: "Sign out",
    data: "To access, correct or delete your data, write to info@symcio.tw.",
  },
} as const;

const INPUT =
  "w-full rounded-lg border border-line-soft bg-surface-2 px-3.5 py-2.5 text-[15px] text-ink focus:border-accent focus:outline-none";
const LABEL = "mb-1 block text-xs font-semibold text-muted";

export async function MemberView({ locale }: { locale: Locale }) {
  const t = T[locale];
  const prefix = locale === "en" ? "/en" : "";
  const loginUrl = `${prefix}/login?next=${encodeURIComponent(`${prefix}/member`)}`;
  if (!authEnv()) redirect(loginUrl);

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(loginUrl);

  const { data: member } = await supabase
    .from("members")
    .select("display_name, company_name, title, crm_synced_at")
    .eq("id", user.id)
    .maybeSingle();

  // 尚未同步過（例如專案未開啟 Email 驗證、註冊後直接登入）：在這裡補送一次
  if (member && !member.crm_synced_at) {
    try {
      await syncMemberById(user.id);
    } catch {
      /* 失敗由每日排程重試 */
    }
  }

  const name = member?.display_name || user.email?.split("@")[0] || "";

  return (
    <>
      <Navigation />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Member</p>
        <h1 className="mt-2 text-3xl font-extrabold text-ink">{t.hello(name)}</h1>
        <p className="mt-2 text-sm text-muted">{user.email}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="rounded-card border border-line bg-surface p-6">
            <h2 className="text-lg font-bold text-ink">{t.profile}</h2>
            <p className="mt-1 text-xs text-muted">{t.profileNote}</p>
            <form action={updateProfile} className="mt-5 space-y-4">
              <div>
                <label htmlFor="m-name" className={LABEL}>{t.name}</label>
                <input id="m-name" name="display_name" required maxLength={120} defaultValue={member?.display_name ?? ""} className={INPUT} />
              </div>
              <div>
                <label htmlFor="m-company" className={LABEL}>{t.company}</label>
                <input id="m-company" name="company_name" maxLength={255} defaultValue={member?.company_name ?? ""} className={INPUT} />
              </div>
              <div>
                <label htmlFor="m-title" className={LABEL}>{t.title}</label>
                <input id="m-title" name="title" maxLength={120} defaultValue={member?.title ?? ""} className={INPUT} />
              </div>
              <button type="submit" className="rounded-card bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dim">
                {t.save}
              </button>
            </form>
          </section>

          <section className="rounded-card border border-line bg-surface p-6">
            <h2 className="text-lg font-bold text-ink">{t.start}</h2>
            <ul className="mt-4 space-y-4">
              {t.links.map((l) => (
                <li key={l.href}>
                  {l.href.endsWith("/") ? (
                    <a href={l.href} className="font-semibold text-accent no-underline hover:underline">{l.label} →</a>
                  ) : (
                    <Link href={l.href} className="font-semibold text-accent no-underline hover:underline">{l.label} →</Link>
                  )}
                  <p className="mt-0.5 text-sm text-muted">{l.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-card border border-line bg-surface p-6 md:col-span-2">
            <h2 className="text-lg font-bold text-ink">{t.social}</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-card border border-line px-4 py-2 text-sm text-ink no-underline hover:border-accent"
                >
                  {locale === "en" ? s.labelEn : s.label}
                </a>
              ))}
            </div>
          </section>
        </div>

        <p className="mt-8 text-xs text-muted">{t.data}</p>
        <form action="/auth/logout" method="post" className="mt-4">
          <button type="submit" className="text-sm text-muted underline hover:text-accent">{t.logout}</button>
        </form>
      </main>
      <Footer />
    </>
  );
}
