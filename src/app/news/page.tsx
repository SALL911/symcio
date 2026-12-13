import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { sortedEntries } from "@/brandos/news-data";

export const metadata: Metadata = {
  title: "電子報 · Symcio 全識週報｜品牌治理 × ESG AI × 碳管理",
  description:
    "Symcio 全識週報整理品牌治理、ESG／SDG、碳管理、AI 可見度與證據鏈變化，並連結 BrandOS 四大基礎模組與 ESG AI App。",
  openGraph: {
    title: "Symcio 全識週報 · 品牌治理 × ESG AI × 碳管理",
    description:
      "品牌資本、品牌碳指數、AI 模擬與證據鏈的定期全識解讀。",
    type: "website",
  },
};

function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function NewsIndexPage() {
  const entries = sortedEntries();

  return (
    <main className="min-h-screen bg-bg text-ink">
      <Navigation />

      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
            Symcio 全識週報 · 每兩週
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
            品牌治理與 ESG AI 的<br />全識觀點與行動摘要
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            每兩週整理 BrandOS 的品牌資本、品牌碳指數、AI 影響模擬與證據分層，
            並對應政府、媒體與金融決策者需要知道的變化。
          </p>

          <div className="mt-10 max-w-xl rounded-card border border-line bg-surface p-6">
            <NewsletterSignup />
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-4xl px-6 py-16">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            最新發報
          </div>
          <ul className="mt-6 space-y-6">
            {entries.map((e) => (
              <li
                key={e.slug}
                className="rounded-card border border-line bg-surface p-6 transition hover:border-accent"
              >
                <Link href={`/news/${e.slug}`} className="block no-underline">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <time dateTime={e.publishedAt} className="font-mono">
                      {formatDate(e.publishedAt)}
                    </time>
                    {e.categories.map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-ink md:text-2xl">
                    {e.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {e.summary}
                  </p>
                  <p className="mt-4 font-mono text-xs text-accent">
                    閱讀全文 →
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          {entries.length === 0 && (
            <p className="mt-6 text-sm text-muted">
              第一期即將發報。先訂閱,首期會寄到你的信箱。
            </p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
