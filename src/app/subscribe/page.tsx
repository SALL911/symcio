import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export const metadata: Metadata = {
  title: "訂閱 Symcio 全識週報｜品牌治理 × ESG AI",
  description:
    "每兩週掌握品牌治理、ESG AI、碳管理、AI 可見度與證據鏈的全識觀點。",
  alternates: { canonical: "/subscribe" },
};

const ITEMS = [
  {
    title: "品牌與碳指數",
    body: "從 BCI、BCS 與 AI 可見度理解品牌資產、碳管理與市場溝通的變化。",
  },
  {
    title: "ESG AI 與證據鏈",
    body: "把政策、廣告影響模擬與 Evidence 數位證據分層整理成可治理的下一步。",
  },
  {
    title: "三族群決策摘要",
    body: "政府、媒體與金融決策者各自需要的指標、情境與風險摘要。",
  },
];

export default function SubscribePage() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-mono text-sm font-medium no-underline">
            Symcio
          </Link>
          <nav className="flex items-center gap-5 text-sm text-muted">
            <Link href="/tools/brand-check" className="hover:text-accent no-underline">健檢</Link>
            <a href="/faq/" className="hover:text-accent no-underline">FAQ</a>
            <Link href="/pricing" className="hover:text-accent no-underline">定價</Link>
            <LanguageSwitch tone="light" />
          </nav>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:grid-cols-[1.05fr_1fr] md:py-20">
        <section className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Symcio 全識週報 · 每兩週
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
            品牌治理 × ESG AI，<br />每兩週掌握全識觀點。
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            Symcio 從 BrandOS 基礎模組與 ESG AI 三儀表板整理品牌資本、碳指數、影響模擬與證據鏈的變化，
            每期提供政府、媒體與金融族群可直接使用的決策摘要。
          </p>

          <ul className="mt-10 space-y-5">
            {ITEMS.map((item) => (
              <li key={item.title} className="border-l-2 border-accent pl-5">
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>

          <p className="mt-10 border-t border-line pt-4 text-sm text-muted">
            雙週寄送 · 免費 · 隨時可以取消訂閱
          </p>
        </section>

        <section
          aria-label="訂閱表單"
          className="min-w-0 rounded-card border border-line bg-surface p-6 md:p-8"
        >
          <h2 className="text-2xl font-semibold">免費訂閱</h2>
          <p className="mt-1 text-sm text-muted">填寫後，下一期會直接寄到你的信箱。</p>

          <div className="mt-6">
            <div
              className="hs-form-frame"
              data-region="na2"
              data-form-id="dedb5e0d-6df9-4f57-a2e9-b237c50db615"
              data-portal-id="244117180"
            />
          </div>

          <p className="mt-6 text-xs leading-relaxed text-muted">
            你提供的資料只用於寄送本雙週刊與相關服務通知，不會提供給第三方。每封信下方都有取消訂閱連結。
          </p>
        </section>
      </div>

      <Script
        src="https://js-na2.hsforms.net/forms/embed/244117180.js"
        strategy="afterInteractive"
      />
    </main>
  );
}
