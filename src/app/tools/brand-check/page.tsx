import type { Metadata } from "next";
import Link from "next/link";
import { TypeformEmbed } from "@/components/TypeformEmbed";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export const metadata: Metadata = {
  title: "免費品牌 AI 健檢 | Symcio BrandOS",
  description:
    "3 天內看見你的品牌在 ChatGPT、Claude、Gemini、Perplexity 四引擎的真實曝光。填寫品牌名與 email，健檢報告寄到你的信箱。",
};

export default function BrandCheckPage() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-mono text-sm font-medium no-underline">
            Symcio
          </Link>
          <nav className="flex items-center gap-5 text-sm text-muted">
            <a href="/faq/" className="hover:text-accent no-underline">FAQ</a>
            <Link href="/pricing" className="hover:text-accent no-underline">定價</Link>
            <Link href="/about" className="hover:text-accent no-underline">關於</Link>
            <LanguageSwitch tone="light" />
          </nav>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Free Scan · 免費品牌 AI 健檢
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
            3 天內看見你的品牌<br />在 AI 引擎的真實位置。
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            四個引擎、一份問卷、一封信。完全免費，不需要信用卡，不會轉售你的名單。
          </p>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
                健檢流程
              </h2>
              <ol className="mt-4 space-y-4 text-sm text-muted">
                <li className="flex gap-3">
                  <span className="font-mono text-accent">01</span>
                  <span>填寫品牌治理診斷問卷（約 8–10 分鐘，請留 email）</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-accent">02</span>
                  <span>Symcio 啟動 ChatGPT / Claude / Gemini / Perplexity 四引擎</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-accent">03</span>
                  <span>解析每個引擎的提及率、排名、競品、情感</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-accent">04</span>
                  <span>ABVI 綜合分數報告寄到你的 email（3 天內）</span>
                </li>
              </ol>

              <div className="mt-10 border-l-2 border-accent bg-surface p-5">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  顧問諮詢服務
                </p>
                <p className="mt-2 text-sm text-muted">
                  $299 AI Visibility Audit 解鎖 20 prompt × 4 引擎、競品雷達圖、
                  3 項可執行改善建議 PDF。交付時間於諮詢時確認。
                </p>
                <a
                  href="https://calendar.app.google/6piKJhXemotRXzRe9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-card bg-accent px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-accent-dim"
                >
                  預約 15 分鐘線上會議 →
                </a>
              </div>
            </div>

            <div className="border border-line bg-surface p-6">
              <TypeformEmbed />
            </div>
          </div>

          <div className="mt-16">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
              你是哪一種？
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                { title: "企業主：做品牌治理", desc: "治理方案 NTD 50,000 起／月。", cta: "查看方案", href: "/pricing" },
                { title: "想先問顧問", desc: "線上 15 分鐘，確認適合哪一種服務。", cta: "預約會議", href: "https://calendar.app.google/6piKJhXemotRXzRe9" },
                { title: "個人／創作者：做新媒體", desc: "加 LINE 官方帳號，傳送「新媒體」。", cta: "加入 LINE", href: "https://line.me/R/ti/p/@960vplbv" },
              ].map((r) => (
                <a
                  key={r.title}
                  href={r.href}
                  className="block border border-line bg-surface p-5 no-underline hover:border-accent"
                >
                  <p className="font-semibold text-ink">{r.title}</p>
                  <p className="mt-2 text-sm text-muted">{r.desc}</p>
                  <p className="mt-3 font-mono text-xs text-accent">{r.cta} →</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
