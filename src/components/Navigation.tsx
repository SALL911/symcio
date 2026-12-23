"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { localeOf, localized, type Locale } from "@/lib/i18n";

// 中文選單：全部頁面。英文選單：只列已有英文版的頁面，其餘分批補上（見 src/lib/i18n.ts）。
const LINKS: Record<Locale, { href: string; label: string }[]> = {
  zh: [
    { href: "/brandos", label: "BrandOS 基礎" },
    { href: "/cosmos", label: "品牌宇宙觀" },
    { href: "/dashboard", label: "能見度排行榜" },
    { href: "/tools", label: "工具與診斷" },
    { href: "/baseline", label: "估值就緒度" },
    { href: "/pricing", label: "方案" },
    { href: "/news", label: "電子報" },
    { href: "/about", label: "關於全識" },
  ],
  en: [
    { href: "/en", label: "Home" },
    { href: "/en/pricing", label: "Pricing" },
    { href: "/en/about", label: "About" },
  ],
};

const T = {
  zh: { home: "Symcio — 首頁", store: "工具商店", community: "加入社群", member: "會員", menu: "開啟選單" },
  en: { home: "Symcio — Home", store: "Store", community: "Join community", member: "Sign in", menu: "Open menu" },
} as const;

export function Navigation() {
  const [open, setOpen] = useState(false);
  const locale = localeOf(usePathname() || "/");
  const t = T[locale];
  const links = LINKS[locale];
  const memberHref = localized("/member", locale);

  return (
    <header className="brand-sheen sticky top-0 z-40 border-b border-[#A9C4B2]/15 bg-[#09170F] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href={locale === "en" ? "/en" : "/"}
          aria-label={t.home}
          className="flex items-center no-underline"
          onClick={() => setOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/symcio-logo-white.svg"
            alt="Symcio"
            className="h-7 w-auto md:h-8"
          />
        </Link>

        <nav className="hidden items-center gap-5 whitespace-nowrap xl:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-white/65 hover:text-white no-underline"
            >
              {l.label}
            </Link>
          ))}
          <Link href={memberHref} className="text-sm text-white/65 hover:text-white no-underline">
            {t.member}
          </Link>
          <a
            href="https://symcio.gumroad.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-[#A9C4B2]/20 px-3.5 py-2 text-sm text-[#DDE7E1] no-underline transition-colors hover:border-[#A9C4B2]/45 hover:bg-[#1E4D32]/70 hover:text-white"
          >
            {t.store}
          </a>
          <a
            href="https://discord.gg/jGWJr2Sd"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-[#1E4D32] px-4 py-2 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#2A5A3A]"
          >
            {t.community}
          </a>
          <LanguageSwitch />
        </nav>

        <div className="flex items-center gap-3 xl:hidden">
          <LanguageSwitch />
          <button
            type="button"
            aria-label={t.menu}
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white"
          >
            <span className="sr-only">menu</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#09170F] xl:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-white/65 no-underline hover:bg-white/[0.06] hover:text-white"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={memberHref}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-sm text-white/65 no-underline hover:bg-white/[0.06] hover:text-white"
            >
              {t.member}
            </Link>
            <a
              href="https://symcio.gumroad.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-sm text-[#C8D8CE] no-underline hover:bg-white/[0.06] hover:text-white"
            >
              {t.store}
            </a>
            <a
              href="https://discord.gg/jGWJr2Sd"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-[#1E4D32] px-4 py-3 text-center text-sm font-semibold text-white no-underline"
            >
              {t.community}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
