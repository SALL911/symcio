// 此檔由 scripts/i18n/build_en.py 產生，請勿直接修改。
// 版面改中文頁、文字改 scripts/i18n/home_en.py，再重跑 build_en.py。
import Link from "next/link";
import type { Metadata } from "next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/en", languages: { "zh-Hant": "/", en: "/en" } },
  openGraph: { locale: "en_US" },
  title: "Symcio — BrandOS AI infrastructure and ESG AI system",
  description:
    "Designed for small and mid-sized exporters that have a brand but limited compliance resources. Three phases: diagnose (free BCI), govern (ESG content automation from NTD 50,000 a month) and capitalise (brand valuation and DPP compliance).",
};

const STAGES = [
  {
    idx: "I",
    title: "Block I · Diagnosis and narrative foundation",
    sub: "Stage 0 Diagnose · Stage 1 Narrative",
    desc: "A 3-minute BCI diagnosis plus an anchored core brand narrative. This sets the baseline for later governance.",
    tone: "accent",
  },
  {
    idx: "II",
    title: "Block II · Governance and digital infrastructure",
    sub: "Stage 2 Policy · Stage 3 Data",
    desc: "Wikidata and Schema.org entity setup, an AI corpus governance policy, and a Supabase data warehouse connection.",
    tone: "accent",
  },
  {
    idx: "III",
    title: "Block III · Capitalisation and compliance governance",
    sub: "Stage 4 Traffic · Stage 5 Compliance",
    desc: "AI visibility tracking across four engines, ESG content automation, DPP field mapping, and BCI tracked over time as an asset measure.",
    tone: "excellent",
  },
  {
    idx: "IV",
    title: "Block IV · Business model redesign and capital",
    sub: "Stage 6 Business model · Stage 7/8 Capital and M&A",
    desc: "ISO 10668 brand valuation, support for government grant applications, a financing document pack, and M&A valuation support.",
    tone: "warning",
  },
];

const PHASES = [
  {
    code: "Phase 1",
    label: "Diagnose",
    tagline: "Free · 3 minutes",
    pricing: "Free",
    pricingNote: "PDF report download",
    title: "BCI brand visibility diagnosis",
    desc: "Enter a brand name and get a PDF report in 3 minutes. It measures visibility across ChatGPT, Perplexity, Google AI and Claude, with suggested improvements.",
    deliverables: [
      "BCI score and four-engine visibility report",
      "Side-by-side competitor analysis",
      "GEO improvement suggestions (3 specific actions)",
      "Downloadable PDF",
    ],
    ctaLabel: "Try the free diagnosis",
    ctaHref: "/audit",
  },
  {
    code: "Phase 2",
    label: "Govern",
    tagline: "Monthly fee · Ongoing delivery",
    pricing: "From NTD 50,000",
    pricingNote: "/month · monthly plan",
    title: "ESG content automation + data governance",
    desc: "A complete digital governance and content automation system for small and mid-sized companies with export, brand and compliance pressure. 30 automated ESG content items a month, with the field structure DPP requires.",
    deliverables: [
      "30 automated ESG content items a month",
      "Single-platform publishing + automatic industry filtering",
      "Inventory of brand digital assets (website, social, product pages)",
      "DPP data field mapping and structuring",
    ],
    ctaLabel: "Book a governance demo",
    ctaHref: "mailto:sall@symcio.tw?subject=Phase%202%20%E6%B2%BB%E7%90%86%20Demo",
  },
  {
    code: "Phase 3",
    label: "Capitalise",
    tagline: "Annual contract · Custom scope",
    pricing: "Custom quote",
    pricingNote: "Annual contract · custom plan",
    title: "Brand valuation + DPP compliance + content assets",
    desc: "An extension of Phase 2: multi-platform ESG content, brand CI templates and a custom topic pipeline, plus a brand valuation in the spirit of ISO 10668 and a financing and grant document pack. The aim is to turn the brand into an intangible asset that can be recorded.",
    deliverables: [
      "30 ESG content items a month + expert commentary",
      "Multi-platform distribution (website, social, newsletter) + CI templates",
      "Brand valuation report in the spirit of ISO 10668 + DPP compliance report",
      "Embedded client CMS API · grant application documents",
    ],
    ctaLabel: "Contact us about capitalisation",
    ctaHref: "mailto:sall@symcio.tw?subject=Phase%203%20%E5%93%81%E7%89%8C%E8%B3%87%E7%94%A2%E5%8C%96",
  },
];

const PLANS = [
  {
    name: "Phase 1 · Diagnose",
    price: "NTD 0",
    period: "Free · 3 minutes",
    items: [
      "BCI brand visibility diagnosis",
      "Four-engine visibility report",
      "GEO improvement suggestions",
      "PDF report download",
    ],
    cta: "Try it now",
    href: "/audit",
  },
  {
    name: "Phase 2 · Govern",
    price: "From NTD 50,000",
    period: "/month · monthly plan",
    items: [
      "30 automated ESG content items a month",
      "Single-platform publishing + industry filtering",
      "DPP field mapping",
      "Bi-monthly strategy office hour",
    ],
    cta: "Book a demo",
    href: "mailto:sall@symcio.tw?subject=Phase%202%20%E6%B2%BB%E7%90%86%20Demo",
    featured: true,
  },
  {
    name: "Phase 3 · Capitalise",
    price: "Custom quote",
    period: "Annual contract",
    items: [
      "Multi-platform ESG content + CI templates",
      "ISO 10668 brand valuation report",
      "Full DPP compliance report",
      "Financing and grant document pack",
    ],
    cta: "Contact us",
    href: "mailto:sall@symcio.tw?subject=Phase%203%20%E5%93%81%E7%89%8C%E8%B3%87%E7%94%A2%E5%8C%96",
  },
];

const PARTNERS = [
  "TAISE",
  "BCSD",
  "B Lab",
  "ESGpedia",
  "Social Innovation Lab",
];

// Top 8 ABVI preview — abstract placeholder data until live dashboard ships.
// Labels are intentionally Brand A–H to avoid misrepresenting real companies.
const TOP8 = [
  { rank: 1, brand: "Brand A", industry: "Semiconductors", abvi: 87, delta: 4 },
  { rank: 2, brand: "Brand B", industry: "Finance", abvi: 82, delta: 0 },
  { rank: 3, brand: "Brand C", industry: "E-commerce", abvi: 78, delta: -2 },
  { rank: 4, brand: "Brand D", industry: "Manufacturing", abvi: 74, delta: 1 },
  { rank: 5, brand: "Brand E", industry: "B2B SaaS", abvi: 69, delta: 6 },
  { rank: 6, brand: "Brand F", industry: "Consumer goods", abvi: 65, delta: 0 },
  { rank: 7, brand: "Brand G", industry: "Media", abvi: 61, delta: -3 },
  { rank: 8, brand: "Brand H", industry: "Healthcare", abvi: 58, delta: 2 },
];

const BRANDOS_MODULES = [
  {
    code: "01",
    title: "BCI",
    audience: "Brand Capital Index",
    summary: "Combines brand assets across three dimensions, FBV × NCV × AIV, into one consistent score that can be compared and tracked.",
    proof: "FBV · NCV · AIV · combined three-dimension score",
  },
  {
    code: "02",
    title: "BCS",
    audience: "Brand Carbon Index",
    summary: "Connects AI with live carbon-reduction signals and turns carbon, activity and greenhouse gas emission data into computable indicators.",
    proof: "Carbon baseline · alert chain · TNFD / Scope 3",
  },
  {
    code: "03",
    title: "AI Simulator",
    audience: "ESG advertising impact simulator",
    summary: "A prediction engine trained with a proprietary method. It simulates the carbon cost of decisions, ESG scores, and the green impact of buildings or advertising campaigns.",
    proof: "Scenario simulation · decision carbon · ESG indicators",
  },
  {
    code: "04",
    title: "Evidence",
    audience: "Evidence and digital identity layers",
    summary: "Claim-to-evidence mapping and a regulated evidence chain that support the Digital Product Passport (DPP) and hand-off to accountants and valuers.",
    proof: "Evidence sources · certification records · notarisation and verification",
  },
];

const ESG_DASHBOARD_MODES = [
  {
    code: "01",
    title: "Government-level advertising carbon dashboard",
    audience: "Ministry of Digital Affairs · Ministry of Environment",
    inputs: "National digital advertising budget, industry shares, carbon fee rate (concept value)",
    output: "National advertising carbon total, potential carbon fee revenue, ranking of industry impact, policy summary",
  },
  {
    code: "02",
    title: "Green advertising product designer",
    audience: "Media group executives",
    inputs: "Client industry, budget, flight dates, mix of ad formats",
    output: "Multi-scenario designs, estimated carbon footprint, green value-added services and SASB report attachments",
  },
  {
    code: "03",
    title: "Financeable value assessor",
    audience: "Accountants · investors",
    inputs: "Annual advertising spend, industry, whether part of an international supply chain",
    output: "Scenarios for assessing brand capital or intangible assets, with carbon management, market size and suggested risks.",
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
              From brand governance
              <br />
              <span className="text-[#A9C4B2]">to a whole-system view</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[1.7] text-[#DDE7E1]/75 md:text-xl">
              Symcio uses BrandOS as AI infrastructure, connecting brand capital, the carbon index, advertising impact simulation and digital evidence.
              <br />
              Through the ESG AI App, government, media and finance users each get a dashboard they can govern, compare and act on.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/audit"
                className="group inline-flex h-12 items-center justify-center rounded-md bg-[#A9C4B2] px-6 text-sm font-semibold text-[#09170F] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D9E6DE] hover:shadow-[0_12px_34px_rgba(169,196,178,.18)]"
              >
                Free brand AI check-up <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex h-12 items-center justify-center rounded-md border border-[#A9C4B2]/20 bg-white/[0.03] px-6 text-sm font-semibold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A9C4B2]/55 hover:bg-[#A9C4B2]/[0.07]"
              >
                See the visibility ranking
              </Link>
              <Link
                href="/baseline"
                className="inline-flex h-12 items-center justify-center rounded-md border border-[#A9C4B2]/20 bg-[#A9C4B2]/[0.05] px-6 text-sm font-semibold text-[#C8D8CE] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A9C4B2]/55"
              >
                Brand valuation readiness check
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 sm:flex sm:flex-wrap sm:gap-x-6">
              <span>4-Engine scan</span>
              <span>BCI index</span>
              <span>PDF report</span>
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
            Some articles on this site start from AI-assisted drafts. All content is reviewed and improved by the community on an ongoing basis.
            <span className="mx-1">Found an error?</span>
            <a
              href="https://github.com/SALL911/symcio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8D8CE] underline decoration-[#A9C4B2]/40 underline-offset-4 no-underline hover:text-white"
            >
              Tell us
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
                BrandOS · Four core modules
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                Measurement,
                <br />
                <span className="text-[#A9C4B2]">and an evidence chain</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-white/62 md:justify-self-end md:text-lg">
              Symcio OS is built on four BrandOS modules: BCI for brand capital, BCS for the brand carbon index,
              AI Simulator for advertising and ESG impact, and Evidence for verifiable layers of digital evidence.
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
              Brand capital and the brand carbon index are measured on separate axes
            </p>
            <p className="rounded-lg border border-white/8 bg-white/[0.03] px-4 py-3">
              <span className="mr-2 text-[#A9C4B2]">●</span>
              AI simulation output must keep its scenario, coefficients and decision basis
            </p>
            <p className="rounded-lg border border-white/8 bg-white/[0.03] px-4 py-3">
              <span className="mr-2 text-[#A9C4B2]">●</span>
              Evidence layers support verification. They do not replace professional opinions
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
                ESG AI App · Three dedicated modes
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                One system,
                <br />
                <span className="text-[#A9C4B2]">for three kinds of decision-maker</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-white/62 md:justify-self-end md:text-lg">
              Symcio does more than produce generic reports. The ESG AI App configures the same BrandOS foundation into three dashboards: government policy, media products and financial valuation.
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
                  For:{" "}{mode.audience}
                </p>
                <div className="mt-5 border-t border-white/8 pt-4 text-sm leading-relaxed text-white/58">
                  <p><span className="text-[#A9C4B2]">Input</span>:{" "}{mode.inputs}</p>
                  <p className="mt-3"><span className="text-[#A9C4B2]">Output</span>:{" "}{mode.output}</p>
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
            Brand asset upgrade · Four blocks
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            The full path from diagnosis to capitalisation. ESG on the left, Capital / Sustainable governance on the right: two governance axes run through all four blocks.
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
                      {stage.title.replace(/^Block [IVX]+ · /, "")}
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
              <span className="text-muted">ESG · Sustainability governance axis</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-full bg-warning" />
              <span className="text-muted">Capital · Capitalisation axis</span>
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
                Start with a downloadable toolkit to set a brand governance baseline, then move on to the full BrandOS system.
              </p>
            </div>
            <a
              href="https://symcio.gumroad.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-[#A9C4B2] px-5 text-sm font-semibold text-[#09170F] no-underline hover:bg-[#D9E6DE]"
            >
              Go to the Symcio store →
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
            BCI · Brand Capital Index
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            A three-dimension measure of brand capital proposed by Symcio. It brings finance, sustainability compliance and AI visibility, three axes usually observed separately, into a single time series.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-card border border-line bg-surface p-6">
              <div className="font-mono text-[11px] uppercase tracking-[2px] text-accent">
                FBV
              </div>
              <h3 className="mt-2 text-lg font-bold">
                Financial Brand Value
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Financial Brand Value · The method draws on the principles of ISO 10668, the international brand valuation standard (it is not a certification of compliance with that standard).
              </p>
            </div>
            <div className="rounded-card border border-line bg-surface p-6">
              <div className="font-mono text-[11px] uppercase tracking-[2px] text-excellent">
                SCV
              </div>
              <h3 className="mt-2 text-lg font-bold">
                Sustainability Compliance Value
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Sustainability Compliance Value · Regulation-neutral by design. It covers readiness for the sustainability rules of target markets, the quality of ESG disclosure and natural capital assessment.
              </p>
            </div>
            <div className="rounded-card border border-line bg-surface p-6">
              <div className="font-mono text-[11px] uppercase tracking-[2px] text-warning">
                AIV
              </div>
              <h3 className="mt-2 text-lg font-bold">
                AI Visibility Value
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                AI Visibility Value · Developed by Symcio. It measures how often and how well a brand is cited across ChatGPT, Perplexity, Google AI Overview and Claude.
              </p>
            </div>
          </div>

          <p className="mt-6 font-mono text-xs text-muted">
            The full formula, weights and calibration logic are published in a separate research paper ·{" "}
            <a
              href="https://symcio-research.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent"
            >
              Symcio Research →
            </a>
            <br />
            BCI is an observational indicator. It is not a brand valuation opinion, investment advice or a financial report.
          </p>
        </div>
      </section>

      {/* Service Flow — 3 Phases */}
      <section data-reveal className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Service Flow · Three-phase service flow
          </p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Diagnose → Govern → Capitalise
          </h2>
          <p className="mt-3 max-w-3xl text-muted">
            We do not run your marketing. We help your brand become{" "}
            <span className="font-semibold text-ink">compliant in its data, visible to AI and ready to be valued</span>
            . The three phases follow the real needs of small and mid-sized exporters: a free diagnosis, then monthly governance, then brand capitalisation.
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
            The compliance clock for small and mid-sized exporters has started: the EU DPP is coming and distributors are beginning to ask for ESG data ·
            Phase 1 → 2 → 3 is an indicative flow. The actual mapping is adjusted to each case.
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
                Taiwan brands
                <br />
                AI Visibility Index
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                Collected daily across ChatGPT, Claude, Gemini and Perplexity to calculate the combined ABVI
                score and weekly change. The top 100 are public. Full indicators and history are on the dashboard.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center rounded-card bg-accent px-6 py-3 text-sm font-bold text-white no-underline hover:bg-accent-dim transition"
                >
                  See the full ranking →
                </Link>
                <Link
                  href="/audit"
                  className="inline-flex items-center justify-center rounded-card border border-line px-6 py-3 text-sm font-bold text-ink no-underline hover:border-accent hover:text-accent"
                >
                  Check my brand score
                </Link>
              </div>
              <p className="mt-6 font-mono text-xs text-muted">
                Method follows ISO 10668 · ABVI v2 · Updated Mondays 09:00 (UTC+8)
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
                    <p className="mt-1 font-bold text-white">This week's visibility ranking</p>
                  </div>
                  <span className="rounded-full bg-gold-soft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[1px] text-gold">
                    Sample data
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
                    Full ranking (Top 100) →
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
            Three plans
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
                    Most popular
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
              href="/en/pricing"
              className="text-sm text-accent no-underline hover:underline"
            >
              Compare all plans →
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
            Join the BrandOS community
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
                Weekly discussion among brand leads, ESG and sustainability leads and the AI SEO community, with free office hours.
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
                The BCI methodology, scoring engine and provider adapters are all open source. Pull requests are welcome.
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
                Asia-Pacific ESG database partner (in discussion). The data layer feeds the SCV sustainability compliance axis.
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
                Policy Research
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
                Symcio Research
                <br />
                <span className="text-accent">Policy, white papers and quantitative research</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                The BCI methodology white paper, an EU DPP localisation framework, notes on AI governance legislation,
                and analysis of compliance timelines for small and mid-sized exporters. All research is released under CC BY 4.0 for regulators,
                academics and the media to cite free of charge.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://symcio-research.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-card bg-accent px-6 py-3 text-sm font-bold text-white no-underline hover:bg-accent-dim transition"
                >
                  Go to Symcio Research →
                </a>
                <a
                  href="https://github.com/SALL911/BrandOS-Infrastructure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-card border border-line px-6 py-3 text-sm font-bold text-ink no-underline hover:border-accent hover:text-accent"
                >
                  Methodology on GitHub
                </a>
              </div>
            </div>

            <ul className="space-y-3">
              {[
                {
                  tag: "Whitepaper",
                  title: "BCI v2 — Brand Capital Index methodology",
                  meta: "32 pages · 2026 Q1",
                },
                {
                  tag: "Policy Brief",
                  title: "Taiwan ESG disclosure timeline and alignment with IFRS S1/S2",
                  meta: "14 pages · 2026 Q2",
                },
                {
                  tag: "Research",
                  title: "AI engine citation bias — a test of Traditional Chinese corpus density",
                  meta: "Working paper · 2026 Q2",
                },
                {
                  tag: "Framework",
                  title: "EU DPP localisation guide (export manufacturers)",
                  meta: "Expected 2026 Q3",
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
            Symcio newsletter
          </h2>
          <p className="mt-3 text-base text-white/80">
            From brand governance and ESG and carbon management to AI visibility and evidence chains: actionable notes every two weeks.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <Link
              href="/subscribe"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#A9C4B2] px-6 py-3 text-sm font-bold text-[#09170F] no-underline transition-colors hover:bg-[#D9E6DE]"
            >
              Subscribe to the Symcio newsletter →
            </Link>
          </div>
          <p className="mt-3 font-mono text-xs text-white/60">
            Unsubscribe any time · We never sell the list
          </p>
        </div>
      </section>

      {/* Partner logos */}
      <section data-reveal className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
            Partners · In discussion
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
