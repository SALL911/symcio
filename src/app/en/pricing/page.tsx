// 此檔由 scripts/i18n/build_en.py 產生，請勿直接修改。
// 版面改中文頁、文字改 scripts/i18n/pricing_en.py，再重跑 build_en.py。
import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/en/pricing", languages: { "zh-Hant": "/pricing", en: "/en/pricing" } },
  openGraph: { locale: "en_US" },
  title: "Pricing — Symcio BrandOS",
  description:
    "Phase 1 diagnosis is free · Phase 2 governance from NTD 50,000 a month · Phase 3 capitalisation is quoted per case. A three-phase plan for small and mid-sized exporters that have a brand but limited compliance resources.",
};

const PLANS = [
  {
    name: "Phase 1 · Diagnose",
    price: "NTD 0",
    period: "Free trial · 3 minutes",
    tagline: "Enter a brand name and get a BCI report in 3 minutes.",
    items: [
      "Quick BCI brand visibility diagnosis",
      "Four engines: ChatGPT / Claude / Gemini / Perplexity",
      "Basic GEO improvement suggestions",
      "PDF report download",
      "Discord community access",
    ],
    missing: ["Monthly content automation", "DPP field mapping", "Brand valuation report"],
    cta: "Try the diagnosis now",
    ctaHref: "/audit",
    featured: false,
  },
  {
    name: "Phase 2 · Govern",
    price: "From NTD 50,000",
    period: "/month · monthly plan",
    tagline: "ESG content automation and data governance for small and mid-sized exporters.",
    items: [
      "Everything in Phase 1",
      "30 automated ESG content items a month",
      "Single-platform publishing",
      "Automatic industry filtering",
      "Inventory of brand digital assets (website, social, product pages)",
      "DPP data field mapping and structuring",
      "Bi-monthly strategy office hour",
    ],
    missing: ["Multi-platform distribution", "Brand CI templates", "Valuation and financing document pack"],
    cta: "Book a Phase 2 demo",
    ctaHref: "mailto:sall@symcio.tw?subject=Phase%202%20%E6%B2%BB%E7%90%86%20Demo",
    featured: true,
  },
  {
    name: "Phase 3 · Capitalise",
    price: "Custom quote",
    period: "Annual contract · Custom scope",
    tagline: "Turn the brand into an intangible asset that can be recorded.",
    items: [
      "Everything in Phase 2",
      "30 ESG content items a month + expert commentary",
      "Multi-platform distribution (website, social, newsletter)",
      "Brand CI templates",
      "Quarterly content report",
      "Dedicated pipeline for custom topics",
      "Embedded client CMS API",
      "Brand valuation report in the spirit of ISO 10668",
      "Full DPP compliance report",
      "Support for government grant applications",
      "Document pack for financing discussions",
    ],
    missing: [],
    cta: "Contact us about capitalisation",
    ctaHref: "mailto:sall@symcio.tw?subject=Phase%203%20%E5%93%81%E7%89%8C%E8%B3%87%E7%94%A2%E5%8C%96",
    featured: false,
  },
];

const FAQ = [
  {
    q: "What is the BCI methodology?",
    a: "The BCI (Brand Capital Index) framework draws on the principles of ISO 10668, the international brand valuation standard (it is not a certification of compliance with that standard). It combines three dimensions: Financial Brand Value (FBV), Sustainability Compliance Value (SCV) and AI Visibility Value (AIV). The FBV logic follows the factor breakdown used in public methodologies such as Interbrand's. SCV is regulation-neutral and covers a regulatory compliance score, an ESG disclosure score and a natural capital score. AIV is a weighted mention rate across four engines (ChatGPT, Perplexity, Google AI Overview and Claude) proposed by Symcio. The full methodology is published in a separate research paper. BCI is an observational indicator. It is not a brand valuation opinion, investment advice or a financial report.",
  },
  {
    q: "What is the difference between the free version and a one-off report?",
    a: "The free version runs a quick scan with 1 prompt. It gives a first look at a brand's baseline in AI answers. A one-off report (Audit) runs 20 standardised industry prompts across 4 engines and delivers a full BCI report in PDF, a comparison with 5 competitors and 3 specific GEO improvement suggestions. It includes one free re-test within 30 days. Enterprise engagements are custom and suit teams that need API access or material for ESG reports.",
  },
  {
    q: "How soon can AI visibility improve?",
    a: "After the basics (Wikidata and Schema.org) go live, existing clients have mostly seen first changes within 2 to 4 weeks, once AI engines re-crawl. With a full GEO content strategy, past cases have shown ABVI scores moving by 8 to 20 points over 3 to 6 months. Each brand starts from a different baseline, with different competition and corpus quality, so results vary by case. Symcio does not guarantee any specific number.",
  },
];

export default function PricingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="min-h-screen bg-bg text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navigation />

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
            Pricing
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">
            Choose the brand governance
            <br />
            plan that fits you
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            From a free scan to enterprise engagements. The method draws on the principles of ISO 10668 and the full formula is open source on GitHub.
          </p>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold-soft px-3 py-1 text-xs text-gold">
            <span className="font-mono font-bold uppercase tracking-[1px]">Beta · Pre-incorporation</span>
            <span>Payments are handled by Stripe. Annual subscriptions will be listed once the entity is incorporated</span>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-card border ${p.featured ? "border-accent bg-accent/5" : "border-line bg-surface"} p-6 md:p-8`}
              >
                {p.featured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[1px] text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-ink">{p.name}</h3>
                <p className="mt-3 font-mono text-3xl font-bold md:text-4xl">
                  {p.price}
                </p>
                <p className="mt-1 text-sm text-muted">{p.period}</p>
                <p className="mt-4 text-sm text-muted">{p.tagline}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-excellent">✓</span>
                      <span className="text-ink/90">{i}</span>
                    </li>
                  ))}
                  {p.missing.map((i) => (
                    <li key={i} className="flex gap-2 opacity-50">
                      <span>−</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={p.ctaHref}
                  className={`mt-8 inline-block w-full rounded-card px-5 py-3 text-center text-sm font-semibold no-underline transition ${
                    p.featured
                      ? "bg-accent text-white hover:bg-accent-dim"
                      : "border border-line text-ink hover:border-accent hover:text-accent"
                  }`}
                >
                  {p.cta} →
                </a>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold md:text-3xl">FAQ</h2>
            <div className="mt-6 divide-y divide-line">
              {FAQ.map((f, i) => (
                <details key={i} className="group py-5" open={i === 0}>
                  <summary className="flex cursor-pointer items-start justify-between gap-4 list-none">
                    <h3 className="text-base font-semibold text-ink md:text-lg">
                      {f.q}
                    </h3>
                    <span className="mt-1 font-mono text-lg text-accent group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm leading-[1.8] text-muted md:text-base">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/faq/enterprise"
                className="font-mono text-xs text-accent no-underline hover:underline"
              >
                See the full FAQ (5 audiences × 10 questions, in Chinese) →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
