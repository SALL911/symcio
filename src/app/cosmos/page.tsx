import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Symcio 品牌治理宇宙觀｜從品、牌到全識聯邦",
  description:
    "以 110 題品牌治理對話指南為基礎，建立 Symcio 的品牌宇宙觀：品、牌、治、理、共好與 OPC 聯邦。",
};

const CHAPTERS = [
  {
    code: "01",
    title: "品",
    subtitle: "發心、信任與底線",
    range: "Q1–Q20",
    body: "品牌先問自己要為誰留下什麼。人品、使命、誠信、家人與夥伴安全，是一切制度與資產的起點。",
    brandos: "BrandOS 治理觀點",
  },
  {
    code: "02",
    title: "牌",
    subtitle: "定位、符號與市場識別",
    range: "Q21–Q40",
    body: "品牌透過名稱、視覺、聲量、故事與服務產品，讓市場在有限注意力中記住它。",
    brandos: "BCI 定位與可見度",
  },
  {
    code: "03",
    title: "治",
    subtitle: "制度、合規與韌性",
    range: "Q41–Q60",
    body: "品牌把口頭承諾變成合約、SOP、帳務、資安、AI 使用規範與可以查核的工作流程。",
    brandos: "Evidence 證據治理",
  },
  {
    code: "04",
    title: "理",
    subtitle: "資本、估值與終局",
    range: "Q61–Q80",
    body: "品牌資產不只代表聲量，也要被資料、現金流、合約、證據與專業意見共同支持。",
    brandos: "BCI × 金融決策",
  },
  {
    code: "05",
    title: "共好",
    subtitle: "ESG、社會與自然正成長",
    range: "Q81–Q100",
    body: "品牌在環境、社會、員工、供應鏈與在地社群中留下可量化的正向痕跡。",
    brandos: "BCS × ESG AI",
  },
  {
    code: "06",
    title: "聯邦",
    subtitle: "OPC 與去中心化協作",
    range: "Q101–Q110",
    body: "個人與企業不再孤立運作，而是透過標準、私域、協作與共享證據形成生態聯邦。",
    brandos: "Symcio OS × AI Simulator",
  },
];

const OBSERVATION_LAYERS = [
  ["第一觀測窗", "發生了什麼", "事實、來源、適用期限、受影響者"],
  ["第二觀測窗", "文明規則如何反應", "制度、合約、數據、合規與市場偏好"],
  ["第三觀測窗", "品牌會在哪裡受衝擊", "信任、成本、可見度、資本與證據"],
  ["第四觀測窗", "下一個決策是什麼", "責任人、欄位、期限、覆核與行動"],
];

export default function CosmosPage() {
  return (
    <main className="min-h-screen bg-[#F4F7F4] text-[#102B1B]">
      <Navigation />

      <section className="relative isolate overflow-hidden border-b border-[#A9C4B2]/15 bg-[#09170F] text-white">
        <div aria-hidden className="hero-orbit" />
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#A9C4B2]">
            Symcio Universe · 110 Questions
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] md:text-7xl">
            品牌治理不是一份報告，
            <br />
            <span className="text-[#A9C4B2]">它是一場文明級觀測</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-[1.75] text-white/68 md:text-xl">
            從個人發心到企業制度，再到資本、自然與社群聯邦。Symcio 將 110 個品牌治理問題
            化成一套可重複使用的觀測、證據與決策系統。
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/news" className="inline-flex h-12 items-center rounded-md bg-[#A9C4B2] px-6 text-sm font-semibold text-[#09170F] no-underline">
              閱讀全識週報 →
            </Link>
            <Link href="/audit" className="inline-flex h-12 items-center rounded-md border border-[#A9C4B2]/25 px-6 text-sm font-semibold text-white no-underline">
              開始品牌觀測
            </Link>
          </div>
        </div>
      </section>

      <section data-reveal className="border-b border-[#DCE5DE]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1E4D32]">
            六階宇宙觀
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            品牌從被信任開始，
            <br />
            最後成為可共享的治理基礎。
          </h2>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[#A9C4B2]/25 bg-[#A9C4B2]/20 md:grid-cols-2 lg:grid-cols-3">
            {CHAPTERS.map((chapter) => (
              <article
                key={chapter.code}
                data-reveal-item
                data-tilt="true"
                className="motion-card min-h-[270px] bg-[#F8FAF8] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[#1E4D32]">
                    MODULE {chapter.code}
                  </span>
                  <span className="font-mono text-[10px] text-[#607368]">{chapter.range}</span>
                </div>
                <h3 className="mt-5 text-4xl font-semibold text-[#09170F]">{chapter.title}</h3>
                <p className="mt-1 text-sm font-semibold text-[#1E4D32]">{chapter.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#607368]">{chapter.body}</p>
                <p className="mt-5 border-t border-[#DCE5DE] pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#607368]">
                  {chapter.brandos}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="border-b border-[#A9C4B2]/15 bg-[#09170F] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#A9C4B2]">
            觀測方法
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">四個觀測窗，避免把新聞當結論</h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {OBSERVATION_LAYERS.map(([stage, question, detail], index) => (
              <article
                key={stage}
                data-reveal-item
                data-tilt="true"
                className="motion-card rounded-xl border border-[#A9C4B2]/15 bg-white/[0.025] p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#A9C4B2]">0{index + 1}</span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">{stage}</p>
                    <h3 className="mt-2 text-xl font-semibold">{question}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/58">{detail}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 border-t border-[#A9C4B2]/15 pt-8 md:grid-cols-2">
            <div className="rounded-xl border border-white/8 bg-white/[0.025] p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">企業主讀法</p>
              <p className="mt-3 text-sm leading-relaxed text-white/62">
                先看傳承、制度、合約、現金流、資產與責任人。把創辦人信用轉成不依賴個人的治理系統。
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-white/[0.025] p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">OPC 讀法</p>
              <p className="mt-3 text-sm leading-relaxed text-white/62">
                先看定位、品味、產品、私域與節點。把個人專業轉成可複製、可定價、可證據化的服務。
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
