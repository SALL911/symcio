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

const QUESTION_OBSERVATORIES = [
  {
    code: "I",
    title: "發心與自由",
    range: "Q1–Q20",
    questions: ["品牌不靠職銜，留下什麼記憶？", "動機是恐懼或價值分享？", "挫折如何轉成不可複製的制度？", "善良能否有合理資本回報？"],
  },
  {
    code: "II",
    title: "定位與符號",
    range: "Q21–Q40",
    questions: ["一句話能否說清楚受眾與痛點？", "護城河是否能抵抗 AI 同質化？", "VI 是否讓每次曝光累積資產？", "故事是否可以跨越文化傳播？"],
  },
  {
    code: "III",
    title: "制度與合規",
    range: "Q41–Q60",
    questions: ["商標、合約與責任是否被隔離？", "數據與個資是否有剛性流程？", "危機與負評有沒有處置 SOP？", "治理能否自動運轉而不依賴創辦人？"],
  },
  {
    code: "IV",
    title: "資本與估值",
    range: "Q61–Q80",
    questions: ["品牌如何證明未來現金流？", "LTV、ARR 與漲價權是否成立？", "DPP、ISSB 與估值證據如何對接？", "終局是分紅、併購、上市還是傳承？"],
  },
  {
    code: "V",
    title: "永續與共好",
    range: "Q81–Q100",
    questions: ["品牌如何量化正面社會影響？", "供應鏈是否符合淨零與循環？", "地方、教育與弱勢能否形成共好？", "品牌是否具備百年生命力？"],
  },
  {
    code: "VI",
    title: "個體與聯邦",
    range: "Q101–Q110",
    questions: ["手機與 AI 能否建立去中心化營運？", "跨國合作如何降低信任成本？", "私域如何抗演算法與平台變動？", "個人品牌如何成為聯邦中的活節點？"],
  },
];

const BRANDOS_MAP = [
  ["BCI", "品牌資本指數", "把 FBV、NCV／SCV、AIV 放進同一套可追蹤時序。"],
  ["BCS", "品牌碳指數", "將活動、供應鏈、DPP 與碳排限制轉成品牌治理資料。"],
  ["AI Simulator", "廣告與 ESG 影響模擬", "模擬情境、決策碳排與綠色產品設計，不把模擬值當確證。"],
  ["Evidence", "證據與數位身分分層", "保存來源、版本、聲明、佐證、查驗與專業意見分工。"],
];

const EVOLUTION = [
  ["信任", "口頭承諾與人情信用", "品"],
  ["識別", "定位、符號與故事", "牌"],
  ["治理", "合約、制度與資料流程", "治"],
  ["資產", "現金流、估值與證據", "理"],
  ["共好", "環境、社會與自然正成長", "共好"],
  ["聯邦", "個體、企業與生態協作", "聯邦"],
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

      <section data-reveal className="border-b border-[#DCE5DE] bg-[#F8FAF8]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-6 md:grid-cols-[.75fr_1.25fr] md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1E4D32]">
                110 問索引
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                從每個問題，
                <br />
                找到下一個觀測
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-[#607368] md:justify-self-end md:text-lg">
              110 題不是考卷，而是品牌治理在不同尺度下的決策清單。
              每一題都可被歸入「品、牌、治、理、共好、聯邦」，再連接到可執行的資料欄位。
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {QUESTION_OBSERVATORIES.map((group) => (
              <article
                key={group.code}
                data-reveal-item
                data-tilt="true"
                className="motion-card rounded-xl border border-[#DCE5DE] bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E4D32]">
                    CHAPTER {group.code}
                  </span>
                  <span className="font-mono text-[10px] text-[#607368]">{group.range}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#09170F]">{group.title}</h3>
                <ul className="mt-5 space-y-3">
                  {group.questions.map((question) => (
                    <li key={question} className="flex gap-3 text-sm leading-relaxed text-[#607368]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A9C4B2]" />
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="border-b border-[#DCE5DE]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1E4D32]">
            品牌演化鏈
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">從人情信用，到可共用治理基礎</h2>

          <div className="relative mt-10">
            <div aria-hidden className="absolute left-5 right-5 top-6 hidden h-px bg-[#A9C4B2]/50 md:block" />
            <div className="grid gap-3 md:grid-cols-6">
              {EVOLUTION.map(([stage, detail, word], index) => (
                <article
                  key={stage}
                  data-reveal-item
                  className="relative rounded-xl border border-[#DCE5DE] bg-white p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border border-[#A9C4B2] bg-[#F8FAF8]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1E4D32]" />
                    </span>
                    <span className="font-mono text-[10px] text-[#607368]">0{index + 1}</span>
                  </div>
                  <p className="text-lg font-semibold text-[#09170F]">{word}</p>
                  <p className="mt-1 text-sm font-semibold text-[#1E4D32]">{stage}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#607368]">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-reveal className="border-b border-[#A9C4B2]/15 bg-[#09170F] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#A9C4B2]">
            Symcio BrandOS Mapping
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            問題不是停在內容，
            <br />
            要落在可治理的模組
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {BRANDOS_MAP.map(([code, title, detail]) => (
              <article
                key={code}
                data-reveal-item
                data-tilt="true"
                className="motion-card rounded-xl border border-[#A9C4B2]/15 bg-white/[0.025] p-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">{code}</p>
                <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/58">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="border-b border-[#DCE5DE] bg-[#F8FAF8]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#1E4D32]">
            全識敘事產線
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            一則時事文章，
            <br />
            不是新聞摘要
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              ["01", "觀測信號", "先辨識事件、期限、來源與受影響者。"],
              ["02", "制度回應", "追問合約、碳排、揭露、AI 與市場規則如何反應。"],
              ["03", "證據分層", "區分事實、估算、模擬、專業意見與已查證紀錄。"],
              ["04", "治理決策", "給企業主與 OPC 不同的責任人、欄位與下一步。"],
            ].map(([step, title, detail]) => (
              <article
                key={step}
                data-reveal-item
                className="rounded-xl border border-[#DCE5DE] bg-white p-5"
              >
                <span className="font-mono text-[10px] text-[#1E4D32]">{step}</span>
                <h3 className="mt-4 text-lg font-semibold text-[#09170F]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#607368]">{detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl border border-[#DCE5DE] bg-white p-6 md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E4D32]">敘事原則</p>
              <p className="mt-4 text-sm leading-relaxed text-[#607368]">
                採用「文明尺度觀測」的敘事張力：先把事件放到較大的制度與時間視窗，再回到品牌需要承擔的責任。
                不逐字模仿小說台詞，也不把小說角色移植到品牌內容。
              </p>
            </div>
            <div className="rounded-2xl border border-[#A9C4B2]/30 bg-[#09170F] p-6 text-white md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A9C4B2]">下一次觀測</p>
              <p className="mt-4 text-lg font-semibold">把時事變成品牌治理的可追蹤紀錄。</p>
              <Link
                href="/news"
                className="mt-5 inline-flex h-11 items-center rounded-md bg-[#A9C4B2] px-5 text-sm font-semibold text-[#09170F] no-underline"
              >
                閱讀全識週報 →
              </Link>
            </div>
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
