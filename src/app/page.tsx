import Link from "next/link";
import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { languages: { "zh-Hant": "/", en: "/en" } },
  title: "Symcio — BrandOS AI 基礎設施與 ESG AI 全識系統",
  description:
    "為有外銷、有品牌、缺合規資源的中小企業設計。三階段流程 — 診斷 (BCI 免費)、治理 (ESG 內容自動化 50,000/月起)、資產化 (品牌估值 + DPP 合規)。",
};

const STAGES = [
  {
    idx: "I",
    title: "板塊一 · 診斷與敘事奠基",
    sub: "Stage 0 診斷 · Stage 1 敘事",
    desc: "3 分鐘 BCI 快速診斷 + 品牌核心敘事定錨；建立後續治理的基準線。",
    tone: "accent",
  },
  {
    idx: "II",
    title: "板塊二 · 治理與數位基建",
    sub: "Stage 2 制度 · Stage 3 數據",
    desc: "Wikidata / Schema.org 實體建置、AI 語料治理制度、Supabase 資料倉儲接入。",
    tone: "accent",
  },
  {
    idx: "III",
    title: "板塊三 · 資產化與合規治理",
    sub: "Stage 4 流量 · Stage 5 合規",
    desc: "四引擎 AI 可見度追蹤、ESG 內容自動化、DPP 欄位對接、BCI 時序化資產量化。",
    tone: "excellent",
  },
  {
    idx: "IV",
    title: "板塊四 · 商模重構與資本化",
    sub: "Stage 6 商模 · Stage 7/8 資本與併購",
    desc: "ISO 10668 品牌估值、政府補助申請支援、融資洽談文件包、併購估值支援。",
    tone: "warning",
  },
];

const PHASES = [
  {
    code: "Phase 1",
    label: "診斷",
    tagline: "免費 · 3 分鐘",
    pricing: "免費",
    pricingNote: "PDF 報告下載",
    title: "BCI 品牌能見度診斷",
    desc: "輸入品牌名稱,3 分鐘出 PDF 報告。ChatGPT / Perplexity / Google AI / Claude 四引擎能見度量化,附改善建議。",
    deliverables: [
      "BCI 分數與四引擎能見度報告",
      "競品同框分析",
      "GEO 改善建議（3 項具體 Action）",
      "可下載 PDF",
    ],
    ctaLabel: "免費試用診斷",
    ctaHref: "/audit",
  },
  {
    code: "Phase 2",
    label: "治理",
    tagline: "月費制 · 持續交付",
    pricing: "NTD 50,000 起",
    pricingNote: "/月 · 月費制",
    title: "ESG 內容自動化 + 資料治理",
    desc: "為有外銷、品牌、合規壓力的中小企業導入完整的數位治理與內容自動化系統。每月 30 則 ESG 自動內容,並接通 DPP 所需欄位結構。",
    deliverables: [
      "30 則/月 ESG 自動內容",
      "單一平台發布 + 產業自動篩選",
      "品牌數位資產盤點（官網/社群/產品頁）",
      "DPP 數據欄位對接與結構化",
    ],
    ctaLabel: "預約治理 Demo",
    ctaHref: "mailto:sall@symcio.tw?subject=Phase%202%20%E6%B2%BB%E7%90%86%20Demo",
  },
  {
    code: "Phase 3",
    label: "資產化",
    tagline: "年約 · 客製規模",
    pricing: "客製報價",
    pricingNote: "年約 · 客製方案",
    title: "品牌估值 + DPP 合規 + 內容資產",
    desc: "Phase 2 的擴展版本:多平台 ESG 內容 + 品牌 CI 套版 + 客製議題管線,加上 ISO 10668 精神之品牌估值與融資/補助文件包,把品牌轉成可入帳的無形資產。",
    deliverables: [
      "30 則/月 ESG 內容 + 專業解讀",
      "多平台分發（官網/社群/電子報）+ CI 套版",
      "ISO 10668 精神之品牌估值報告 + DPP 合規報告",
      "嵌入客戶 CMS API · 耀飛/SITI 補助文件",
    ],
    ctaLabel: "聯繫資產化規劃",
    ctaHref: "mailto:sall@symcio.tw?subject=Phase%203%20%E5%93%81%E7%89%8C%E8%B3%87%E7%94%A2%E5%8C%96",
  },
];

const PLANS = [
  {
    name: "Phase 1 · 診斷",
    price: "NTD 0",
    period: "免費 · 3 分鐘",
    items: [
      "BCI 品牌可見度診斷",
      "四引擎能見度報告",
      "GEO 改善建議",
      "PDF 報告下載",
    ],
    cta: "立即試用",
    href: "/audit",
  },
  {
    name: "Phase 2 · 治理",
    price: "NTD 50,000 起",
    period: "/月 · 月費制",
    items: [
      "30 則/月 ESG 自動內容",
      "單一平台發布 + 產業篩選",
      "DPP 欄位對接",
      "雙月策略 office hour",
    ],
    cta: "預約 Demo",
    href: "mailto:sall@symcio.tw?subject=Phase%202%20%E6%B2%BB%E7%90%86%20Demo",
    featured: true,
  },
  {
    name: "Phase 3 · 資產化",
    price: "客製報價",
    period: "年約",
    items: [
      "多平台 ESG 內容 + CI 套版",
      "ISO 10668 品牌估值報告",
      "DPP 合規完整報告",
      "融資/補助文件包",
    ],
    cta: "聯繫規劃",
    href: "mailto:sall@symcio.tw?subject=Phase%203%20%E5%93%81%E7%89%8C%E8%B3%87%E7%94%A2%E5%8C%96",
  },
];

const PARTNERS = [
  "TAISE",
  "BCSD",
  "B Lab",
  "ESGpedia",
  "社創中心",
];

// Top 8 ABVI preview — abstract placeholder data until live dashboard ships.
// Labels are intentionally Brand A–H to avoid misrepresenting real companies.
const TOP8 = [
  { rank: 1, brand: "Brand A", industry: "半導體", abvi: 87, delta: 4 },
  { rank: 2, brand: "Brand B", industry: "金融", abvi: 82, delta: 0 },
  { rank: 3, brand: "Brand C", industry: "電商", abvi: 78, delta: -2 },
  { rank: 4, brand: "Brand D", industry: "製造", abvi: 74, delta: 1 },
  { rank: 5, brand: "Brand E", industry: "B2B SaaS", abvi: 69, delta: 6 },
  { rank: 6, brand: "Brand F", industry: "消費品", abvi: 65, delta: 0 },
  { rank: 7, brand: "Brand G", industry: "媒體", abvi: 61, delta: -3 },
  { rank: 8, brand: "Brand H", industry: "醫療", abvi: 58, delta: 2 },
];

const BRANDOS_MODULES = [
  {
    code: "01",
    title: "BCI",
    audience: "品牌資本指數",
    summary: "以 FBV × NCV × AIV 三維整合品牌資產，形成可比較、可追蹤的一致性分數。",
    proof: "FBV · NCV · AIV · 三維綜合分數",
  },
  {
    code: "02",
    title: "BCS",
    audience: "品牌碳指數",
    summary: "串接 AI 與即時網路減碳態勢，將碳排、活動與溫室氣體排放資訊整理為可計算指標。",
    proof: "碳排基礎 · 告警鏈路 · TNFD／Scope 3",
  },
  {
    code: "03",
    title: "AI Simulator",
    audience: "ESG 廣告影響力模擬器",
    summary: "以專利方法訓練預測引擎，模擬決策碳排、ESG 評分與建築物或廣告活動的綠色影響。",
    proof: "情境模擬 · 決策碳排 · ESG 指標",
  },
  {
    code: "04",
    title: "Evidence",
    audience: "證據與數位身分分層",
    summary: "以 claim-to-evidence 對照與受監管證據鏈，支援 DPP 數位產品護照、交付會計師／評價單位。",
    proof: "證據來源 · 認證紀錄 · 存證與查驗",
  },
];

const ESG_DASHBOARD_MODES = [
  {
    code: "01",
    title: "政府級廣告碳排儀表板",
    audience: "數位發展部 · 環境部",
    inputs: "全國數位廣告預算、產業佔比、碳費費率（概念值）",
    output: "全國廣告碳排總量、潛在碳費收入、產業衝擊排序、政策建議摘要",
  },
  {
    code: "02",
    title: "綠色廣告產品設計器",
    audience: "媒體集團高層",
    inputs: "客戶產業、預算、走期、廣告形式組合",
    output: "多情境設計方案、預估碳足跡、綠色增值服務與 SASB 報告附件",
  },
  {
    code: "03",
    title: "可融資價值評估器",
    audience: "會計師 · 投資人",
    inputs: "年度廣告支出、產業、是否為國際供應鏈",
    output: "建立品牌資本或無形資產評估情境，導出碳管理與 TAM Z 與建議風險。",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <Navigation />

      {/* Hero — Composio-inspired technical intelligence surface */}
      <section data-reveal className="brand-sheen relative isolate overflow-hidden border-b border-[#A9C4B2]/10 bg-[#09170F] text-white">
        <div aria-hidden className="hero-orbit" />
        <div
          aria-hidden
          className="hero-grid absolute inset-0 -z-10 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(169,196,178,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(169,196,178,.18) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom, black, transparent 88%)",
          }}
        />
        <div
          aria-hidden
          className="absolute left-[58%] top-[-18rem] -z-10 h-[42rem] w-[42rem] rounded-full bg-[#8FAF99]/10 blur-[120px]"
        />
        <div
          aria-hidden
          className="absolute bottom-[-22rem] left-[-12rem] -z-10 h-[38rem] w-[38rem] rounded-full border border-[#A9C4B2]/[0.07]"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:min-h-[680px] lg:grid-cols-[1.08fr_.92fr] lg:py-24">
          <div className="hero-copy-enter">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A9C4B2]/25 bg-[#A9C4B2]/[0.07] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8D8CE]">
              <span className="hero-status-dot h-1.5 w-1.5 rounded-full bg-[#A9C4B2]" />
              Symcio · BrandOS AI Infrastructure
            </div>
            <h1 className="mt-7 max-w-[760px] text-[44px] font-semibold leading-[1.08] tracking-[-0.04em] text-white md:text-[64px]">
              從品牌治理
              <br />
              <span className="text-[#A9C4B2]">走向全識系統</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[1.7] text-[#DDE7E1]/75 md:text-xl">
              Symcio 以 BrandOS 作為 AI 基礎設施，串接品牌資本、碳指數、廣告影響模擬與數位證據。
              <br />
              再透過 ESG AI App，讓政府、媒體與金融族群各自取得可治理、可比較、可行動的儀表板。
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/audit"
                className="group inline-flex h-12 items-center justify-center rounded-md bg-[#A9C4B2] px-6 text-sm font-semibold text-[#09170F] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D9E6DE] hover:shadow-[0_12px_34px_rgba(169,196,178,.18)]"
              >
                免費品牌 AI 健檢 <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-12 items-center justify-center rounded-md border border-[#A9C4B2]/20 bg-white/[0.03] px-6 text-sm font-semibold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A9C4B2]/55 hover:bg-[#A9C4B2]/[0.07]"
              >
                查看能見度排行
              </Link>
              <Link
                href="/baseline"
                className="inline-flex h-12 items-center justify-center rounded-md border border-[#A9C4B2]/20 bg-[#A9C4B2]/[0.05] px-6 text-sm font-semibold text-[#C8D8CE] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A9C4B2]/55"
              >
                品牌估值就緒度檢核
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 sm:flex sm:flex-wrap sm:gap-x-6">
              <span>4-Engine scan</span>
              <span>BCI 指數</span>
              <span>PDF 報告</span>
              <span>DPP Ready</span>
            </div>
          </div>

          <div className="hero-console-enter relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <div
              aria-hidden
              className="absolute -left-12 -right-12 -top-8 -bottom-8 -z-10 overflow-hidden rounded-[2rem] opacity-30"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/symcio-hero-eco.jpg"
                alt=""
                className="h-full w-full object-cover object-center mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-[#09170F]/55" />
            </div>
            <div
              aria-hidden
              className="absolute inset-10 rounded-full bg-[#A9C4B2]/10 blur-[80px]"
            />
            <div className="hero-console-float relative overflow-hidden rounded-2xl border border-[#A9C4B2]/15 bg-[#09170F] shadow-[0_30px_100px_rgba(0,0,0,.48)]">
              <div className="flex h-12 items-center justify-between border-b border-[#A9C4B2]/10 px-5">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/10" />
                  <span className="h-2 w-2 rounded-full bg-[#A9C4B2]/70" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                  Brand Visibility Console
                </span>
              </div>

              <div className="grid gap-px bg-white/[0.07] sm:grid-cols-2">
                <div className="bg-[#09170F] p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      BCI Score
                    </span>
                    <span className="rounded-full bg-[#A9C4B2]/10 px-2 py-1 font-mono text-[9px] text-[#C8D8CE]">
                      LIVE
                    </span>
                  </div>
                  <div className="mt-5 flex items-end gap-3">
                    <span className="text-6xl font-semibold tracking-[-0.06em] text-white">
                      78
                    </span>
                    <span className="mb-2 font-mono text-xs text-[#A9C4B2]">▲ 6.4</span>
                  </div>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                    <div className="h-full w-[78%] rounded-full bg-[#A9C4B2] shadow-[0_0_18px_rgba(169,196,178,.24)]" />
                  </div>
                </div>

                <div className="bg-[#09170F] p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    AI Engines
                  </span>
                  <div className="mt-5 space-y-3">
                    {[
                      ["ChatGPT", "92"],
                      ["Claude", "84"],
                      ["Gemini", "71"],
                      ["Perplexity", "68"],
                    ].map(([name, score]) => (
                      <div key={name} className="grid grid-cols-[1fr_2.25rem] items-center gap-3">
                        <div>
                          <div className="mb-1 flex justify-between text-xs text-white/65">
                            <span>{name}</span>
                            <span className="font-mono text-white/40">{score}</span>
                          </div>
                          <div className="h-1 rounded-full bg-white/[0.07]">
                            <div
                              className="hero-trend-bar h-full rounded-full bg-[#A9C4B2]/65"
                              style={{
                                width: `${score}%`,
                                animationDelay: `${.55 + Number(score) / 500}s`,
                              }}
                            />
                          </div>
                        </div>
                        <span className="text-right font-mono text-[9px] text-[#A9C4B2]">↑</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#09170F] p-5 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      Visibility Trend
                    </span>
                    <span className="font-mono text-[10px] text-white/35">LAST 8 WEEKS</span>
                  </div>
                  <div className="mt-5 flex h-24 items-end gap-2">
                    {[38, 44, 41, 52, 58, 55, 67, 78].map((height, i) => (
                      <div
                        key={i}
                        className="hero-trend-bar flex-1 rounded-t-sm bg-gradient-to-t from-[#A9C4B2]/15 to-[#A9C4B2]"
                        style={{
                          height: `${height}%`,
                          opacity: 0.42 + i * 0.075,
                          animationDelay: `${.8 + i * .07}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-7 text-center">
          <p className="border-t border-white/10 pt-5 text-[11px] leading-relaxed text-white/45 md:text-xs">
            本站部分文章由 AI 輔助產生初稿，所有內容持續由社群審核改善中。
            <span className="mx-1">發現錯誤？</span>
            <a
              href="https://github.com/SALL911/symcio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8D8CE] underline decoration-[#A9C4B2]/40 underline-offset-4 no-underline hover:text-white"
            >
              歡迎指正
            </a>
          </p>
        </div>
      </section>

      {/* BrandOS modules — audience-oriented system overview */}
      <section id="brandos-modules" data-reveal className="border-b border-[#A9C4B2]/15 bg-[#09170F] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-6 md:grid-cols-[.72fr_1.28fr] md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#A9C4B2]">
                BrandOS · 四大基礎模組
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                不只量測，
                <br />
                <span className="text-[#A9C4B2]">也能建立證據鏈</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-white/62 md:justify-self-end md:text-lg">
              Symcio OS 建立在 BrandOS 四大模組之上：BCI 管品牌資本、BCS 管品牌碳指數、
              AI Simulator 模擬廣告與 ESG 影響、Evidence 建立可查驗的數位證據分層。
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[#A9C4B2]/15 bg-[#A9C4B2]/10 md:grid-cols-2 lg:grid-cols-4">
            {BRANDOS_MODULES.map((module) => (
              <article
                key={module.code}
                data-reveal-item
                data-tilt="true"
                className="motion-card group relative min-h-[270px] bg-[#09170F] p-6 hover:z-10 hover:bg-[#0D2116]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[#A9C4B2]">
                    MOD {module.code}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A9C4B2]/70 transition-all duration-300 group-hover:h-2 group-hover:w-2 group-hover:shadow-[0_0_18px_rgba(169,196,178,.55)]" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{module.title}</h3>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A9C4B2]/75">
                  {module.audience}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  {module.summary}
                </p>
                <div className="mt-5 border-t border-white/8 pt-4 font-mono text-[10px] leading-relaxed text-white/42">
                  {module.proof}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-3 text-xs text-white/48 md:grid-cols-3">
            <p className="rounded-lg border border-white/8 bg-white/[0.03] px-4 py-3">
              <span className="mr-2 text-[#A9C4B2]">●</span>
              品牌資本與品牌碳指數可分軸量測
            </p>
            <p className="rounded-lg border border-white/8 bg-white/[0.03] px-4 py-3">
              <span className="mr-2 text-[#A9C4B2]">●</span>
              AI 模擬輸出需保存情境、係數與決策依據
            </p>
            <p className="rounded-lg border border-white/8 bg-white/[0.03] px-4 py-3">
              <span className="mr-2 text-[#A9C4B2]">●</span>
              Evidence 分層支援查驗，不取代專業意見
            </p>
          </div>

        </div>
      </section>

      {/* ESG AI App — three audiences */}
      <section data-reveal className="border-b border-[#A9C4B2]/15 bg-[#0D2116] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-5 md:grid-cols-[.8fr_1.2fr] md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#A9C4B2]">
                ESG AI App · 三種專屬模式
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                同一套全識系統，
                <br />
                <span className="text-[#A9C4B2]">給三類決策者</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-white/62 md:justify-self-end md:text-lg">
              Symcio 不只輸出泛用報表。ESG AI App 將同一套 BrandOS 基礎配置成政府政策、媒體產品與金融估值三種儀表板。
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {ESG_DASHBOARD_MODES.map((mode) => (
              <article
                key={mode.code}
                data-reveal-item
                data-tilt="true"
                className="motion-card min-h-[300px] rounded-xl border border-[#A9C4B2]/15 bg-[#09170F] p-6"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">
                  MODE {mode.code}
                </div>
                <h3 className="mt-5 text-xl font-semibold">{mode.title}</h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.08em] text-white/42">
                  對象：{mode.audience}
                </p>
                <div className="mt-5 border-t border-white/8 pt-4 text-sm leading-relaxed text-white/58">
                  <p><span className="text-[#A9C4B2]">輸入</span>：{mode.inputs}</p>
                  <p className="mt-3"><span className="text-[#A9C4B2]">輸出</span>：{mode.output}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Four-stage boards */}
      <section data-reveal className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Brand Capital Upgrade Path
          </p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            品牌資產升級 · 四大板塊
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            從診斷到資本化的完整路徑。左列 ESG,右列 Capital / Sustainable governance,兩條治理軸貫穿四個板塊。
          </p>

          <figure data-reveal-item className="mt-8 overflow-hidden rounded-2xl border border-[#A9C4B2]/20 bg-[#09170F] p-5 md:p-8">
            <div aria-hidden className="stage-map-glow" />
            <div className="relative">
              <div className="flex items-center justify-between border-b border-[#A9C4B2]/12 pb-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">
                  Brand Capital Upgrade Path
                </p>
                <p className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-white/35 sm:block">
                  Stage 0 → Stage 8
                </p>
              </div>
              <div className="mt-6 grid gap-3 md:grid-cols-4">
                {STAGES.map((stage, index) => (
                  <div
                    key={stage.idx}
                    className="group relative overflow-hidden rounded-lg border border-[#A9C4B2]/18 bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#A9C4B2]/45 hover:bg-[#A9C4B2]/[0.055]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[#A9C4B2]">
                        STAGE {String(index * 2).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-semibold text-white/35">{stage.idx}</span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold leading-snug text-white">
                      {stage.title.replace(/^板塊[一二三四] · /, "")}
                    </h3>
                    <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] text-white/40">
                      {stage.sub}
                    </p>
                    <div className="mt-5 h-px bg-gradient-to-r from-[#A9C4B2]/35 to-transparent" />
                    <p className="mt-4 text-xs leading-relaxed text-white/52">
                      {stage.desc}
                    </p>
                    {index < STAGES.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#A9C4B2]/20 bg-[#09170F] font-mono text-xs text-[#A9C4B2] md:flex"
                      >
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </figure>

          {/* Legend */}
          <div className="mt-8 flex flex-wrap gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-full bg-excellent" />
              <span className="text-muted">ESG · 永續治理軸</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-full bg-warning" />
              <span className="text-muted">Capital · 資本化軸</span>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((s, i) => {
              const tone =
                s.tone === "excellent"
                  ? "border-[#A9C4B2]/30"
                  : s.tone === "warning"
                    ? "border-[#8FAF99]/30"
                    : "border-[#A9C4B2]/25";
              return (
                <div
                  key={s.idx}
                  data-reveal-item
                  data-tilt="true"
                  className={`motion-card relative rounded-lg border ${tone} bg-[#F8FAF8] p-5 shadow-none hover:border-[#1E4D32]/45`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[2px] text-muted">
                      Stage 0{i * 2}
                    </span>
                    <span
                      className={`font-mono text-2xl font-bold ${s.tone === "excellent" ? "text-excellent" : s.tone === "warning" ? "text-warning" : "text-accent"}`}
                    >
                      {s.idx}
                    </span>
                  </div>
                  <div className="text-sm font-mono text-muted">{s.sub}</div>
                  <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {s.desc}
                  </p>
                  <div
                    className={`mt-5 font-mono text-xs ${s.tone === "excellent" ? "text-excellent" : s.tone === "warning" ? "text-warning" : "text-accent"}`}
                  >
                    →
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#A9C4B2]/35 bg-[#09170F] p-5 text-white sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">
                Gumroad Tool Store
              </p>
              <p className="mt-1 text-sm text-white/72">
                先從可下載工具包建立品牌治理基準，再進入完整 BrandOS 系統。
              </p>
            </div>
            <a
              href="https://symcio.gumroad.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-[#A9C4B2] px-5 text-sm font-semibold text-[#09170F] no-underline hover:bg-[#D9E6DE]"
            >
              前往 Symcio 商店 →
            </a>
          </div>
        </div>
      </section>

      {/* BCI Formula */}
      <section data-reveal className="border-b border-line bg-surface-2">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Brand Capital Index
          </p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            BCI · 品牌資本指數
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Symcio 提出的三維品牌資本量化指標 — 把財務、永續合規、AI 可見度三條原本獨立的觀察軸,整合為單一時序。
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-card border border-line bg-surface p-6">
              <div className="font-mono text-[11px] uppercase tracking-[2px] text-accent">
                FBV
              </div>
              <h3 className="mt-2 text-lg font-bold">
                財務品牌價值
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Financial Brand Value · 方法論精神參考 ISO 10668 國際品牌評價標準(非該標準合規認證)。
              </p>
            </div>
            <div className="rounded-card border border-line bg-surface p-6">
              <div className="font-mono text-[11px] uppercase tracking-[2px] text-excellent">
                SCV
              </div>
              <h3 className="mt-2 text-lg font-bold">
                永續合規價值
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Sustainability Compliance Value · 法規中立設計,涵蓋目標市場永續法規合規準備度、ESG 揭露品質與自然資本評估。
              </p>
            </div>
            <div className="rounded-card border border-line bg-surface p-6">
              <div className="font-mono text-[11px] uppercase tracking-[2px] text-warning">
                AIV
              </div>
              <h3 className="mt-2 text-lg font-bold">
                AI 可見度價值
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                AI Visibility Value · Symcio 獨創;跨 ChatGPT、Perplexity、Google AI Overview、Claude 四引擎的引用頻率與品質。
              </p>
            </div>
          </div>

          <p className="mt-6 font-mono text-xs text-muted">
            完整公式、權重結構與校準邏輯於獨立研究論文公開 ·{" "}
            <a
              href="https://symcio-research.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent"
            >
              Symcio Research →
            </a>
            <br />
            BCI 為觀察性指標,不構成品牌估值意見書、投資建議或財務報告。
          </p>
        </div>
      </section>

      {/* Service Flow — 3 Phases */}
      <section data-reveal className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Service Flow · 三階段服務流程
          </p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            診斷 → 治理 → 資產化
          </h2>
          <p className="mt-3 max-w-3xl text-muted">
            不是幫你做行銷,是幫你的品牌
            <span className="font-semibold text-ink">數據合規、AI 可見、資產可估</span>
            。三階段對應外銷中小企業的真實需求曲線:從免費診斷,到月費治理,再到品牌資產化。
          </p>

          <div className="relative mt-10 grid gap-5 md:grid-cols-3">
            {PHASES.map((p, i) => (
              <div key={p.code} data-reveal-item className="relative flex">
                <div data-tilt="true" className="motion-card flex w-full flex-col rounded-card border border-accent/30 bg-surface p-6 hover:border-accent md:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[2px] text-accent">
                      {p.code} · {p.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[1px] text-muted">
                      {p.tagline}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {p.desc}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {p.deliverables.map((d) => (
                      <li key={d} className="flex gap-2 text-ink/90">
                        <span className="text-accent">✓</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-line pt-4">
                    <div className="font-mono text-2xl font-bold text-ink">
                      {p.pricing}
                    </div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[1px] text-muted">
                      {p.pricingNote}
                    </div>
                  </div>
                  <a
                    href={p.ctaHref}
                    className="mt-6 inline-flex items-center justify-center rounded-card border border-accent px-5 py-2.5 text-sm font-bold text-accent no-underline hover:bg-accent hover:text-white transition"
                  >
                    {p.ctaLabel} →
                  </a>
                </div>
                {i < PHASES.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full border border-accent/40 bg-bg text-accent text-sm font-bold"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-8 font-mono text-xs text-muted">
            外銷中小企業的合規時程已啟動:EU DPP 即將上路,通路商開始要求 ESG 資料 ·
            Phase 1 → 2 → 3 為觀察性流程,實際對應依個案需求調整。
          </p>
        </div>
      </section>

      {/* AI Visibility Index — Top 8 preview */}
      <section data-reveal className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            {/* Left — copy */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                AI Visibility Index · Live
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
                台灣品牌
                <br />
                AI 能見度指數
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                每日跨 ChatGPT、Claude、Gemini、Perplexity 四引擎抓取,計算 ABVI
                綜合分數與週變動。前 100 名公開排行,完整指標與歷史走勢於儀表板查詢。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center rounded-card bg-accent px-6 py-3 text-sm font-bold text-white no-underline hover:bg-accent-dim transition"
                >
                  查看完整排行榜 →
                </Link>
                <Link
                  href="/audit"
                  className="inline-flex items-center justify-center rounded-card border border-line px-6 py-3 text-sm font-bold text-ink no-underline hover:border-accent hover:text-accent"
                >
                  測我的品牌分數
                </Link>
              </div>
              <p className="mt-6 font-mono text-xs text-muted">
                方法論依循 ISO 10668 · ABVI v2 · 每週一 09:00 (UTC+8) 更新
              </p>
            </div>

            {/* Right — Top 8 dark green card */}
            <div data-reveal-item data-tilt="true" className="motion-card rounded-card bg-accent p-1 shadow-sm">
              <div className="rounded-[10px] bg-accent px-6 py-7 md:px-8 md:py-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">
                      ABVI Top 8 · Week 20
                    </p>
                    <p className="mt-1 font-bold text-white">本週能見度排行</p>
                  </div>
                  <span className="rounded-full bg-gold-soft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[1px] text-gold">
                    示意數據
                  </span>
                </div>

                <ul className="mt-6 divide-y divide-white/10">
                  {TOP8.map((row) => {
                    const deltaCls =
                      row.delta > 0
                        ? "text-excellent"
                        : row.delta < 0
                          ? "text-danger"
                          : "text-white/50";
                    const deltaGlyph =
                      row.delta > 0 ? "▲" : row.delta < 0 ? "▼" : "—";
                    return (
                      <li
                        key={row.rank}
                        className="grid grid-cols-[2rem_1fr_auto_2.75rem] items-center gap-3 py-3"
                      >
                        <span className="font-mono text-sm font-bold text-white/50 tabular-nums">
                          {String(row.rank).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-white">
                            {row.brand}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[1px] text-white/50">
                            {row.industry}
                          </div>
                        </div>
                        <span className="font-mono text-base font-bold text-white tabular-nums">
                          {row.abvi}
                        </span>
                        <span
                          className={`text-right font-mono text-xs font-semibold tabular-nums ${deltaCls}`}
                        >
                          {deltaGlyph}{" "}
                          {row.delta === 0
                            ? "0"
                            : Math.abs(row.delta).toString()}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 border-t border-white/10 pt-4 text-center">
                  <Link
                    href="/dashboard"
                    className="font-mono text-xs text-white/80 no-underline hover:text-white"
                  >
                    完整排行榜（Top 100） →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section data-reveal className="border-b border-line bg-surface-2">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Pricing
          </p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            三級方案
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PLANS.map((p) => (
              <div
                key={p.name}
                data-reveal-item
                data-tilt="true"
                className={`motion-card rounded-card border ${p.featured ? "border-accent shadow-sm" : "border-line"} bg-surface p-7 relative`}
              >
                {p.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[1px] text-white">
                    最受歡迎
                  </span>
                )}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <div className="mt-4 font-mono text-3xl font-bold">
                  {p.price}
                </div>
                <div className="mt-1 text-sm text-muted">{p.period}</div>
                <ul className="mt-6 space-y-2 text-sm">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2 text-ink">
                      <span className="text-excellent">✓</span>
                      {i}
                    </li>
                  ))}
                </ul>
                <a
                  href={p.href}
                  className={`mt-7 block rounded-card px-6 py-3 text-center text-sm font-semibold no-underline ${
                    p.featured
                      ? "bg-accent text-white hover:bg-accent-dim"
                      : "border border-line text-ink hover:border-accent hover:text-accent"
                  } transition`}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/pricing"
              className="text-sm text-accent no-underline hover:underline"
            >
              查看完整方案對照 →
            </Link>
          </div>
        </div>
      </section>

      {/* Community */}
      <section data-reveal className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Community
          </p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            加入 BrandOS 社群
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <a
              href="https://discord.gg/jGWJr2Sd"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card border border-line bg-surface p-6 no-underline transition hover:border-accent hover:shadow-sm"
            >
              <div className="text-3xl">💬</div>
              <h3 className="mt-3 text-lg font-bold text-ink">Discord</h3>
              <p className="mt-2 text-sm text-muted">
                品牌長、ESG 永續長、AI SEO 社群每週互動;免費 office hour。
              </p>
              <div className="mt-4 font-mono text-xs text-accent">
                discord.gg/jGWJr2Sd →
              </div>
            </a>
            <a
              href="https://github.com/sall911/symcio"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card border border-line bg-surface p-6 no-underline transition hover:border-accent hover:shadow-sm"
            >
              <div className="text-3xl">🐙</div>
              <h3 className="mt-3 text-lg font-bold text-ink">GitHub</h3>
              <p className="mt-2 text-sm text-muted">
                BCI 方法論、scoring engine、provider adapters 全開源;歡迎 PR。
              </p>
              <div className="mt-4 font-mono text-xs text-accent">
                github.com/sall911/symcio →
              </div>
            </a>
            <a
              href="https://esgpedia.io"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card border border-line bg-surface p-6 no-underline transition hover:border-accent hover:shadow-sm"
            >
              <div className="text-3xl">📚</div>
              <h3 className="mt-3 text-lg font-bold text-ink">ESGpedia</h3>
              <p className="mt-2 text-sm text-muted">
                亞太 ESG 資料庫合作夥伴（洽談中）;資料層整合進 SCV 永續合規分軸。
              </p>
              <div className="mt-4 font-mono text-xs text-accent">
                esgpedia.io →
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Policy Research */}
      <section data-reveal className="border-b border-line bg-surface-2">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-start gap-10 md:grid-cols-[1.1fr_1fr] md:gap-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                Policy Research · 政策研究
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
                Symcio Research
                <br />
                <span className="text-accent">政策、白皮書、量化研究</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                BCI 方法論白皮書、EU DPP 在地化框架、AI 治理立法觀察、
                外銷中小企業合規時程分析。所有研究產出以 CC BY 4.0 授權,供主管機關、
                學術單位、媒體免費引用。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://symcio-research.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-card bg-accent px-6 py-3 text-sm font-bold text-white no-underline hover:bg-accent-dim transition"
                >
                  進入 Symcio Research →
                </a>
                <a
                  href="https://github.com/SALL911/BrandOS-Infrastructure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-card border border-line px-6 py-3 text-sm font-bold text-ink no-underline hover:border-accent hover:text-accent"
                >
                  方法論 GitHub
                </a>
              </div>
            </div>

            <ul className="space-y-3">
              {[
                {
                  tag: "Whitepaper",
                  title: "BCI v2 — 品牌資本指數方法論",
                  meta: "32 頁 · 2026 Q1",
                },
                {
                  tag: "Policy Brief",
                  title: "台灣 ESG 揭露時程與 IFRS S1/S2 接軌",
                  meta: "14 頁 · 2026 Q2",
                },
                {
                  tag: "Research",
                  title: "AI 引擎引用偏差 — 繁中語料密度實測",
                  meta: "Working paper · 2026 Q2",
                },
                {
                  tag: "Framework",
                  title: "EU DPP 在地化指南（外銷製造業）",
                  meta: "預計 2026 Q3",
                },
              ].map((item) => (
                <li
                  key={item.title}
                  data-reveal-item
                  data-tilt="true"
                  className="motion-card rounded-card border border-line bg-surface p-5 hover:border-accent"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[1px] text-accent">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[1px] text-muted">
                      {item.meta}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section data-reveal className="brand-sheen border-b border-[#A9C4B2]/15 bg-[#09170F] text-white">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Symcio 全識週報
          </h2>
          <p className="mt-3 text-base text-white/80">
            從品牌治理、ESG／碳管理到 AI 可見度與證據鏈，每兩週整理一次可行動的全識觀點。
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <Link
              href="/subscribe"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#A9C4B2] px-6 py-3 text-sm font-bold text-[#09170F] no-underline transition-colors hover:bg-[#D9E6DE]"
            >
              訂閱 Symcio 全識週報 →
            </Link>
          </div>
          <p className="mt-3 font-mono text-xs text-white/60">
            隨時可退訂 · 不轉售名單
          </p>
        </div>
      </section>

      {/* Partner logos */}
      <section data-reveal className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
            Partners · 合作洽談中
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
            {PARTNERS.map((p) => (
              <span
                key={p}
                className="font-mono text-base font-semibold tracking-wide text-muted"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
