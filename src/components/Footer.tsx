"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SOCIAL_LINKS } from "@/lib/social";
import { localeOf, localized, type Locale } from "@/lib/i18n";

const PRODUCT_LINKS: { href: string; zh: string; en: string }[] = [
  { href: "/brandos", zh: "BrandOS 基礎", en: "BrandOS basics" },
  { href: "/cosmos", zh: "品牌治理宇宙觀", en: "Brand governance worldview" },
  { href: "/tools", zh: "工具與診斷", en: "Tools and diagnostics" },
  { href: "/baseline", zh: "品牌估值就緒度檢核", en: "Brand valuation readiness check" },
  { href: "/ip/", zh: "IP 定位自評", en: "IP positioning self-assessment" },
  { href: "/pricing", zh: "方案與定價", en: "Plans and pricing" },
  { href: "/news", zh: "Symcio 全識週報", en: "Symcio newsletter" },
  { href: "/faq/enterprise", zh: "知識庫", en: "Knowledge base" },
  { href: "/about", zh: "關於 Symcio", en: "About Symcio" },
  { href: "/member", zh: "會員中心", en: "Member area" },
];

const T = {
  zh: {
    tagline: "AI 能見度的量化標準 · 開源方法論",
    blurb:
      "Symcio OS 建立在 BrandOS AI 基礎設施之上，串接品牌資本、品牌碳指數、ESG AI 模擬與 Evidence 數位證據分層。ESG AI App 再面向政府、媒體與金融族群提供專屬儀表板。",
    product: "產品",
    contact: "社群與聯絡",
    general: "info@symcio.tw（一般洽詢）",
    sales: "sall@symcio.tw（業務）",
    statusTag: "服務狀態",
    statusPhase: "Beta · 籌備期",
    status:
      "Symcio 為 BrandOS 方法論與相關工具的產品名稱;公司法人實體與正式服務條款於 2026 年內陸續完成登記。目前以單次報告（Audit）與免費掃描為主要交付,年訂閱與企業授權方案於法人成立後上架。所有 ABVI 分數、競品比較、排行榜為基於公開 AI 引擎查詢的觀察性指標,非投資建議、採購建議或法律意見。付款流程由第三方金流（Stripe）處理,如有爭議請於 7 日內來信",
    copyright: "© 2026 Symcio · BrandOS · symcio.tw · BCI 方法論參考 ISO 10668 精神。",
    privacy: "隱私權",
    terms: "服務條款",
    security: "資安回報",
    fairUse:
      "Bloomberg / SimilarWeb / SEMrush / Interbrand / Kantar / ChatGPT / Claude / Gemini / Perplexity 等名稱僅作為類比座標或技術指稱（nominative fair use）,Symcio 不主張任何授權、合作、代表或背書關係。ABVI、BCI 指標基於公開可查詢的 AI 引擎輸出觀察,結果可能隨引擎模型更新而變動。",
    zhOnly: "",
  },
  en: {
    tagline: "A measurable standard for AI visibility · Open methodology",
    blurb:
      "Symcio OS is built on the BrandOS AI infrastructure. It connects brand capital, a brand carbon index, ESG AI simulation and layered digital evidence, with dedicated dashboards for government, media and finance users.",
    product: "Product",
    contact: "Community and contact",
    general: "info@symcio.tw (general enquiries)",
    sales: "sall@symcio.tw (sales)",
    statusTag: "Service status",
    statusPhase: "Beta · Pre-incorporation",
    status:
      "Symcio is the product name for the BrandOS methodology and related tools. The legal entity and formal terms of service are being registered during 2026. Current deliverables are one-off reports (Audit) and free scans; annual subscriptions and enterprise licences will be listed once the entity is incorporated. All ABVI scores, competitor comparisons and rankings are observational indicators based on public AI engine queries. They are not investment, procurement or legal advice. Payments are handled by a third-party processor (Stripe). For disputes, write within 7 days to",
    copyright: "© 2026 Symcio · BrandOS · symcio.tw · The BCI methodology draws on the principles of ISO 10668.",
    privacy: "Privacy",
    terms: "Terms",
    security: "Report a security issue",
    fairUse:
      "Bloomberg, SimilarWeb, SEMrush, Interbrand, Kantar, ChatGPT, Claude, Gemini and Perplexity are named only as points of comparison or technical references (nominative fair use). Symcio claims no licence, partnership, representation or endorsement. ABVI and BCI indicators are based on observed public AI engine output and may change as the engines are updated.",
    zhOnly: " (Chinese)",
  },
} as const;

export function Footer() {
  const locale: Locale = localeOf(usePathname() || "/");
  const t = T[locale];

  return (
    <footer className="brand-sheen border-t border-[#A9C4B2]/15 bg-[#09170F] text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/symcio-logo-white.svg"
                alt="Symcio"
                className="h-8 w-auto"
              />
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A9C4B2]">
              {t.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">{t.blurb}</p>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#A9C4B2]">
              {t.product}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {PRODUCT_LINKS.map((l) => {
                const href = localized(l.href, locale);
                // 英文版尚未上線的頁面仍連到中文頁，並標示語言
                const untranslated = locale === "en" && href === l.href;
                const label = locale === "en" ? l.en + (untranslated ? t.zhOnly : "") : l.zh;
                return (
                  <li key={l.href}>
                    {l.href.endsWith("/") ? (
                      <a href={href} className="no-underline hover:text-[#D9E6DE]">{label}</a>
                    ) : (
                      <Link href={href} className="no-underline hover:text-[#D9E6DE]">{label}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#A9C4B2]">
              {t.contact}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.key}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-[#D9E6DE]">
                    {locale === "en" ? s.labelEn : s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="mailto:info@symcio.tw" className="no-underline hover:text-[#D9E6DE]">
                  {t.general}
                </a>
              </li>
              <li>
                <a href="mailto:sall@symcio.tw" className="no-underline hover:text-[#D9E6DE]">
                  {t.sales}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service status disclaimer — important during pre-incorporation phase */}
        <div className="mt-10 rounded-card border border-[#A9C4B2]/15 bg-white/[0.04] p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gold-soft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[1px] text-gold">
              {t.statusTag}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[1px] text-white/45">
              {t.statusPhase}
            </span>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-white/55">
            {t.status}
            <a href="mailto:info@symcio.tw" className="ml-1 text-[#A9C4B2]">info@symcio.tw</a>
            {locale === "en" ? "." : "。"}
          </p>
        </div>

        <div className="mt-6 border-t border-[#A9C4B2]/15 pt-6 text-xs text-white/40">
          <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
            <div>{t.copyright}</div>
            <div className="flex gap-4">
              <a href="mailto:info@symcio.tw?subject=Privacy" className="hover:text-[#D9E6DE] no-underline">{t.privacy}</a>
              <a href="mailto:info@symcio.tw?subject=Terms" className="hover:text-[#D9E6DE] no-underline">{t.terms}</a>
              <a href="mailto:info@symcio.tw?subject=Security" className="hover:text-[#D9E6DE] no-underline">{t.security}</a>
            </div>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed">{t.fairUse}</p>
        </div>
      </div>
    </footer>
  );
}
