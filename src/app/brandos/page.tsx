import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { EcosystemAnimation } from "@/components/brandos/EcosystemAnimation";

export const metadata: Metadata = {
  title: "BrandOS｜Symcio 的品牌治理 AI 基礎設施",
  description:
    "BrandOS 包含 BCI、BCS、AI Simulator 與 Evidence 四大模組，以及政府、媒體、金融三種 ESG AI 儀表板。",
};

const MODULES = [
  {
    code: "01",
    name: "BCI",
    title: "品牌資本指數",
    subtitle: "把品牌價值變成可追蹤的時序",
    description:
      "整合財務品牌價值、永續或自然資本，以及 AI 可見度，讓品牌治理有共同的觀測座標。",
    fields: ["FBV 財務基礎", "NCV／SCV 永續與合規", "AIV AI 可見度", "品牌資本時序"],
  },
  {
    code: "02",
    name: "BCS",
    title: "品牌碳指數",
    subtitle: "把碳排、內容與供應鏈連起來",
    description:
      "串接廣告活動、供應鏈、產品護照與排放係數，形成可追溯的品牌碳管理資料。",
    fields: ["活動與花費", "排放係數版本", "DPP 證據欄位", "碳排治理紀錄"],
  },
  {
    code: "03",
    name: "AI Simulator",
    title: "廣告與 ESG 影響模擬",
    subtitle: "在決策前看見情境與影響",
    description:
      "模擬綠色廣告、產品設計、碳費情境與媒體組合，但不把模擬值偽裝成查證結果。",
    fields: ["情境建構", "決策碳排", "ESG 評分模擬", "模型與係數版本"],
  },
  {
    code: "04",
    name: "Evidence",
    title: "證據與數位身分分層",
    subtitle: "讓每個聲明都有來源",
    description:
      "保存來源、資料版本、佐證、數位身分與查驗紀錄，支援投資人、監管與專業服務分工。",
    fields: ["claim-to-evidence", "數位產品護照", "查驗與存證", "專業意見分工"],
  },
];

const DASHBOARD_MODES = [
  {
    code: "GOV",
    title: "政府級廣告碳排儀表板",
    audience: "數位發展部 · 環境部 · 產業單位",
    inputs: "全國廣告預算、產業比例、碳費與減碳情境。",
    outputs: "總量估算、產業衝擊排序、政策建議與資料品質標示。",
  },
  {
    code: "MEDIA",
    title: "綠色廣告產品設計器",
    audience: "媒體集團 · 品牌長 · 媒體採購",
    inputs: "產業、預算、走期、廣告形式與綠色選項。",
    outputs: "方案比較、碳排估算、綠色增值服務與 SASB 附件。",
  },
  {
    code: "FINANCE",
    title: "可融資價值評估器",
    audience: "會計師 · 評價人員 · 投資人",
    inputs: "年度廣告支出、產業、供應鏈與公開證據。",
    outputs: "估值情境、風險欄位、證據包與專業意見需求。",
  },
];

const SYSTEM_FLOW = [
  ["觀測", "量測品牌可見度、碳排與公開證據"],
  ["模擬", "建立情境並比較決策與影響"],
  ["治理", "定責任人、欄位、版本與覆核規則"],
  ["查驗", "保存來源、交付專業查證與公開狀態"],
];

export default function BrandOSPage() {
  return (
    <main className="min-h-screen bg-[#F4F7F4] text-[#102B1B]">
      <Navigation />

      <section className="brand-sheen relative isolate overflow-hidden border-b border-[#A9C4B2]/15 bg-[#09170F] text-white">
        <div aria-hidden className="hero-orbit" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:min-h-[620px] md:grid-cols-[1.08fr_.92fr] md:py-24">
          <div className="hero-copy-enter">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A9C4B2]">
              Symcio OS 建立於 BrandOS 之上
            </p>
            <h1 className="mt-6 text-[44px] font-semibold leading-[1.08] tracking-[-0.04em] md:text-[64px]">
              BrandOS 是品牌治理
              <br />
              <span className="text-[#A9C4B2]">AI 基礎設施</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[1.75] text-white/68 md:text-xl">
              把品牌資本、品牌碳、影響模擬與數位證據接成同一套資料秩序，
              再讓政府、媒體與金融族群看到自己需要的儀表板。
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/audit" className="inline-flex h-12 items-center rounded-md bg-[#A9C4B2] px-6 text-sm font-semibold text-[#09170F] no-underline">
                免費品牌觀測
              </Link>
              <Link href="/cosmos" className="inline-flex h-12 items-center rounded-md border border-[#A9C4B2]/25 px-6 text-sm font-semibold text-white no-underline">
                品牌治理宇宙觀
              </Link>
            </div>
          </div>

          <div className="hero-console-enter">
            <div className="hero-console-float overflow-hidden rounded-2xl border border-[#A9C4B2]/15 bg-[#09170F] shadow-[0_30px_100px_rgba(0,0,0,.45)]">
              <div className="flex h-12 items-center justify-between border-b border-[#A9C4B2]/10 px-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">BrandOS Architecture</span>
                <span className="h-2 w-2 rounded-full bg-[#A9C4B2] shadow-[0_0_16px_rgba(169,196,178,.7)]" />
              </div>
              <div className="grid gap-px bg-[#A9C4B2]/10 sm:grid-cols-2">
                {MODULES.map((module) => (
                  <div key={module.code} className="bg-[#09170F] p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A9C4B2]">{module.code} · {module.name}</p>
                    <p className="mt-3 text-base font-semibold">{module.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <EcosystemAnimation />

      <section data-reveal className="border-b border-[#DCE5DE] bg-[#F8FAF8]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1E4D32]">四大基礎模組</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            從量測到證據，
            <br />
            一條可追溯的治理鏈
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {MODULES.map((module) => (
              <article
                key={module.code}
                data-reveal-item
                data-tilt="true"
                className="motion-card rounded-2xl border border-[#DCE5DE] bg-white p-6 md:p-7"
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E4D32]">MODULE {module.code} · {module.name}</p>
                    <h3 className="mt-3 text-2xl font-semibold text-[#09170F]">{module.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#607368]">{module.subtitle}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#A9C4B2]/40 font-mono text-xs text-[#1E4D32]">
                    {module.code}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#607368]">{module.description}</p>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  {module.fields.map((field) => (
                    <div key={field} className="rounded-lg border border-[#DCE5DE] bg-[#F8FAF8] px-3 py-2 text-xs text-[#607368]">
                      {field}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="border-b border-[#DCE5DE]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1E4D32]">治理流程</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">一份資料，不只用一次</h2>

          <div className="relative mt-10">
            <div aria-hidden className="absolute left-5 right-5 top-6 hidden h-px bg-[#A9C4B2]/50 md:block" />
            <div className="grid gap-4 md:grid-cols-4">
              {SYSTEM_FLOW.map(([stage, detail], index) => (
                <article key={stage} data-reveal-item className="relative rounded-xl border border-[#DCE5DE] bg-white p-5">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border border-[#A9C4B2] bg-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1E4D32]" />
                    </span>
                    <span className="font-mono text-[10px] text-[#607368]">STEP 0{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#09170F]">{stage}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#607368]">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-reveal className="border-b border-[#A9C4B2]/15 bg-[#09170F] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#A9C4B2]">ESG AI App</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            三種儀表板，
            <br />
            一套 BrandOS 基礎
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {DASHBOARD_MODES.map((mode) => (
              <article
                key={mode.code}
                data-reveal-item
                data-tilt="true"
                className="motion-card min-h-[330px] rounded-xl border border-[#A9C4B2]/15 bg-white/[0.025] p-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">{mode.code}</p>
                <h3 className="mt-4 text-xl font-semibold">{mode.title}</h3>
                <p className="mt-2 text-xs uppercase tracking-[0.08em] text-white/42">{mode.audience}</p>
                <div className="mt-5 border-t border-white/8 pt-5 text-sm leading-relaxed text-white/58">
                  <p><span className="text-[#A9C4B2]">輸入</span>：{mode.inputs}</p>
                  <p className="mt-3"><span className="text-[#A9C4B2]">輸出</span>：{mode.outputs}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#A9C4B2]/20 bg-white/[0.03] p-6 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">開始使用</p>
              <p className="mt-2 text-base text-white/72">先建立品牌基準，再依角色進入專屬治理儀表板。</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/audit" className="inline-flex h-11 items-center rounded-md bg-[#A9C4B2] px-5 text-sm font-semibold text-[#09170F] no-underline">
                免費品牌觀測
              </Link>
              <Link href="/pricing" className="inline-flex h-11 items-center rounded-md border border-[#A9C4B2]/25 px-5 text-sm font-semibold text-white no-underline">
                查看方案
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
