// 此檔由 scripts/i18n/build_en.py 產生，請勿直接修改。
// 版面改中文頁、文字改 scripts/i18n/about_en.py，再重跑 build_en.py。
import type { Metadata } from "next";
import Link from "next/link";
import { TypeformEmbed } from "@/components/TypeformEmbed";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export const metadata: Metadata = {
  alternates: { canonical: "/en/about", languages: { "zh-Hant": "/about", en: "/en/about" } },
  openGraph: { locale: "en_US" },
  title: "About Symcio | BrandOS AI infrastructure and ESG AI",
  description:
    "Symcio builds AI infrastructure that takes brand governance to a whole-system view. Four BrandOS modules and three ESG AI dashboards serve decisions in government, media and finance.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/en" className="font-mono text-sm font-medium no-underline">
            Symcio
          </Link>
          <nav className="flex items-center gap-5 text-sm text-muted">
            <Link href="/tools/brand-check" className="hover:text-accent no-underline">Check-up</Link>
            <a href="/faq/" className="hover:text-accent no-underline">FAQ</a>
            <Link href="/en/pricing" className="hover:text-accent no-underline">Pricing</Link>
            <LanguageSwitch tone="light" />
          </nav>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            About · Symcio
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
            From brand governance to<br />a system that can be governed.
          </h1>

          <div className="mt-12 space-y-10 text-base leading-relaxed text-muted">
            <p>
              <strong className="text-ink">Symcio OS is built on the BrandOS AI infrastructure.</strong>
              BrandOS has four modules: BCI, BCS, AI Simulator and Evidence.
              Together they connect brand capital, the brand carbon index, simulation of advertising and ESG impact, and layers of digital evidence into one system that can be governed.
              Symcio measures how a brand is seen in AI answers, and keeps turning that data into evidence that can be compared, traced and used for decisions.
            </p>

            <p>
              For three groups of decision-makers we configure the{" "}
              <strong className="text-accent"> ESG AI App dashboards</strong>:
              government uses the national carbon and policy impact mode; media use the green advertising product design mode;
              finance and accounting users use the financeable value and risk assessment mode.
            </p>

            <div className="border-l-2 border-accent pl-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                What we do
              </h2>
              <ul className="mt-4 space-y-2 text-ink">
                <li>· BCI, Brand Capital Index: one consistent indicator for brand value, sustainability and AI visibility</li>
                <li>· BCS, Brand Carbon Index: connects carbon emissions, advertising activity and greenhouse gas management data</li>
                <li>· AI Simulator: simulates advertising impact, the carbon cost of decisions and ESG scenarios</li>
                <li>· Evidence: builds claim-to-evidence mapping, the Digital Product Passport and verifiable evidence layers</li>
              </ul>
            </div>

            <p>
              If you are used to reading site traffic in GA or SimilarWeb, Symcio shows{" "}
              <strong className="text-ink">how often, how high and in what context a brand appears in AI engine answers</strong>
              . It is an indicator for a new kind of search. We do not replace existing analytics tools. We add the AI answer layer,
              which had no measurable standard before.
            </p>

            <div className="border-l-2 border-accent pl-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                A few things that are relatively uncommon about us
              </h2>
              <ol className="mt-4 space-y-2 text-ink">
                <li>1. A public method for benchmarking four engines side by side</li>
                <li>2. ESG and AI data axes on the same dashboard</li>
                <li>3. A test dataset reflecting Traditional Chinese and Asia-Pacific query patterns</li>
                <li>4. The ABVI formula is fully open source (MIT License)</li>
                <li>5. A public opt-out: brand owners can write to have their listing removed</li>
              </ol>
            </div>

            <div className="border-l-2 border-accent pl-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                BCI · Brand Capital Index
              </h2>
              <p className="mt-4 text-ink">
                A three-dimension measure of brand capital proposed by Symcio. It brings{" "}
                <strong className="text-ink">Financial Brand Value (FBV)</strong>,{" "}
                <strong className="text-ink">Sustainability Compliance Value (SCV)</strong>{" "}and{" "}
                <strong className="text-ink">AI Visibility Value (AIV)</strong>
                , three axes usually observed separately, into a single time-series indicator.
              </p>
              <p className="mt-3 text-ink">
                The method draws on the principles of ISO 10668, the international brand valuation standard. It is not a certification of compliance with that standard.
                BCI is an observational indicator. It is not a brand valuation opinion or financial advice.
                The full formula, weights and calibration logic are published in a separate research paper.
              </p>
              <p className="mt-4">
                <a
                  href="https://symcio-research.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent"
                >
                  Symcio Research · Methodology white paper →
                </a>
                <span className="mx-2 text-muted">·</span>
                <a
                  href="/api/bci/Symcio"
                  className="text-accent"
                >
                  Public API example →
                </a>
              </p>
            </div>

            <div className="border-l-2 border-gold pl-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-gold">
                Service status · Beta
              </h2>
              <p className="mt-4 text-ink">
                Symcio is the product name for the BrandOS methodology and tools. The legal entity (全識股份有限公司)
                and formal terms of service are being registered during 2026. Current deliverables are one-off reports (Audit),
                free scans and tools. Annual subscriptions and enterprise licences will be listed once the entity is incorporated.
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                Contact
              </h2>
              <ul className="mt-4 space-y-2 text-ink">
                <li>
                  General enquiries:{" "}<a href="mailto:info@symcio.tw" className="text-accent">info@symcio.tw</a>
                </li>
                <li>
                  Sales and partnerships:{" "}<a href="mailto:sall@symcio.tw" className="text-accent">sall@symcio.tw</a>
                </li>
                <li>
                  Security reports:{" "}<a href="mailto:info@symcio.tw?subject=Security" className="text-accent">info@symcio.tw</a>
                </li>
                <li>
                  <a href="https://discord.gg/jGWJr2Sd" target="_blank" rel="noopener noreferrer" className="text-accent">Discord community</a>
                  ·
                  <a href="https://github.com/sall911/symcio" target="_blank" rel="noopener noreferrer" className="ml-2 text-accent">GitHub</a>
                </li>
              </ul>

              <div className="mt-8 border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Or leave your request in the form
                </p>
                <p className="mt-2 text-sm text-muted">
                  Submissions enter the Symcio workflow automatically (Typeform → Supabase → reply within 24 hours).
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
              Free brand AI check-up →
            </Link>
            <Link
              href="/en/pricing"
              className="inline-block rounded-card border border-line px-6 py-3 text-sm font-semibold no-underline hover:border-accent hover:text-accent"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
