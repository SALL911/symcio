import type { Metadata } from "next";
import Link from "next/link";
import { TypeformEmbed } from "@/components/TypeformEmbed";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export const metadata: Metadata = {
  alternates: { languages: { "zh-Hant": "/about", en: "/en/about" } },
  title: "關於 Symcio | BrandOS AI 基礎設施與 ESG AI",
  description:
    "Symcio 建立品牌治理到全識系統的 AI 基礎設施，以 BrandOS 四大模組與 ESG AI 三儀表板服務政府、媒體與金融決策。",
};

export default function AboutPage() {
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

      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            關於全識 · Symcio
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
            從品牌治理走向<br />可治理的全識系統。
          </h1>

          <div className="mt-12 space-y-10 text-base leading-relaxed text-muted">
            <p>
              <strong className="text-ink">Symcio OS 建立在 BrandOS AI 基礎設施之上。</strong>
              BrandOS 由 BCI、BCS、AI Simulator 與 Evidence 四大模組組成，
              把品牌資本、品牌碳指數、廣告與 ESG 影響模擬，以及數位證據分層串成一套可治理的系統。
              Symcio 不只量測品牌在 AI 世界如何被看見，也持續把資料變成可比較、可追溯、可決策的證據。
            </p>

            <p>
              從品牌治理走向全識系統，我們面向三種決策族群配置
              <strong className="text-accent"> ESG AI App 儀表板</strong>：
              政府使用全國碳排與政策衝擊模式；媒體使用綠色廣告產品設計模式；
              金融與會計師族群使用可融資價值與風險評估模式。
            </p>

            <div className="border-l-2 border-accent pl-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                我們在做什麼
              </h2>
              <ul className="mt-4 space-y-2 text-ink">
                <li>· BCI 品牌資本指數：將品牌價值、永續與 AI 可見度形成一致指標</li>
                <li>· BCS 品牌碳指數：串接碳排、廣告活動與溫室氣體管理資訊</li>
                <li>· AI Simulator：模擬廣告影響、決策碳排與 ESG 情境</li>
                <li>· Evidence：建立 claim-to-evidence、數位產品護照與可查驗證據分層</li>
              </ul>
            </div>

            <p>
              如果你習慣用 GA、SimilarWeb 看網站流量,Symcio 提供的是
              <strong className="text-ink">AI 引擎回答裡的品牌出現頻率、排名與引用脈絡</strong>
              ——一個新時代的觀察指標。我們不取代既有分析工具,我們補上 AI 答案這層
              過去沒有可量測標準的空白。
            </p>

            <div className="border-l-2 border-accent pl-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                我們相對少見的幾件事
              </h2>
              <ol className="mt-4 space-y-2 text-ink">
                <li>1. 四引擎同框 benchmarking 的公開方法論</li>
                <li>2. ESG × AI 兩個資料軸放在同一儀表板</li>
                <li>3. 繁中 / 亞太 query 分佈的測試資料集</li>
                <li>4. ABVI 計算公式完整開源(MIT License)</li>
                <li>5. 退出榜單(opt-out)機制公開,品牌主可來信移除展示</li>
              </ol>
            </div>

            <div className="border-l-2 border-accent pl-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                BCI · 品牌資本指數
              </h2>
              <p className="mt-4 text-ink">
                Symcio 提出的三維品牌資本量化指標,把
                <strong className="text-ink">財務品牌價值（FBV）</strong>、
                <strong className="text-ink">永續合規價值（SCV）</strong>與
                <strong className="text-ink">AI 可見度價值（AIV）</strong>
                三條原本獨立的觀察軸,整合為單一時序指標。
              </p>
              <p className="mt-3 text-ink">
                方法論精神參考 ISO 10668 國際品牌評價標準,並非該標準的合規認證。
                BCI 為觀察性指標,不構成品牌估值意見書或財務建議。
                完整公式、權重結構與校準邏輯於獨立研究論文公開。
              </p>
              <p className="mt-4">
                <a
                  href="https://symcio-research.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent"
                >
                  Symcio Research · 方法論白皮書 →
                </a>
                <span className="mx-2 text-muted">·</span>
                <a
                  href="/api/bci/Symcio"
                  className="text-accent"
                >
                  公開 API 範例 →
                </a>
              </p>
            </div>

            <div className="border-l-2 border-gold pl-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-gold">
                服務狀態 · Beta
              </h2>
              <p className="mt-4 text-ink">
                Symcio 為 BrandOS 方法論與工具的產品名稱;法人實體(全識股份有限公司)
                與正式服務條款於 2026 年內陸續完成登記。目前以單次報告(Audit)、
                免費掃描與工具為主要交付。年訂閱與企業授權方案於法人成立後上架。
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                聯絡我們
              </h2>
              <ul className="mt-4 space-y-2 text-ink">
                <li>
                  一般洽詢:<a href="mailto:info@symcio.tw" className="text-accent">info@symcio.tw</a>
                </li>
                <li>
                  業務合作:<a href="mailto:sall@symcio.tw" className="text-accent">sall@symcio.tw</a>
                </li>
                <li>
                  資安回報:<a href="mailto:info@symcio.tw?subject=Security" className="text-accent">info@symcio.tw</a>
                </li>
                <li>
                  <a href="https://discord.gg/jGWJr2Sd" target="_blank" rel="noopener noreferrer" className="text-accent">Discord 社群</a>
                  ·
                  <a href="https://github.com/sall911/symcio" target="_blank" rel="noopener noreferrer" className="ml-2 text-accent">GitHub</a>
                </li>
              </ul>

              <div className="mt-8 border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  或透過表單留下需求
                </p>
                <p className="mt-2 text-sm text-muted">
                  填完自動進入 Symcio 流程（Typeform → Supabase → 24 小時內回覆）。
                </p>
                <div className="mt-4">
                  <TypeformEmbed />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap gap-3">
            <Link
              href="/tools/brand-check"
              className="inline-block rounded-card bg-accent px-6 py-3 text-sm font-semibold text-white no-underline hover:bg-accent-dim"
            >
              免費品牌 AI 健檢 →
            </Link>
            <Link
              href="/pricing"
              className="inline-block rounded-card border border-line px-6 py-3 text-sm font-semibold no-underline hover:border-accent hover:text-accent"
            >
              查看定價
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
