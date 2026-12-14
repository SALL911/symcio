"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS: { href: string; label: string }[] = [
  { href: "/", label: "首頁" },
  { href: "/dashboard", label: "排行榜" },
  { href: "/brandos", label: "BrandOS 基礎" },
  { href: "/cosmos", label: "品牌宇宙觀" },
  { href: "/audit", label: "診斷" },
  { href: "/baseline", label: "估值就緒度" },
  { href: "/service", label: "成交系統" },
  { href: "/pricing", label: "方案" },
  { href: "/ebook", label: "電子書" },
  { href: "/faq/enterprise", label: "知識庫" },
  { href: "/news", label: "電子報" },
  { href: "/tools", label: "工具" },
  { href: "/about", label: "關於" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="brand-sheen sticky top-0 z-40 border-b border-[#A9C4B2]/15 bg-[#09170F] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          aria-label="Symcio — 首頁"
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

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-white/65 hover:text-white no-underline"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://symcio.gumroad.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-[#A9C4B2]/20 px-3.5 py-2 text-sm text-[#DDE7E1] no-underline transition-colors hover:border-[#A9C4B2]/45 hover:bg-[#1E4D32]/70 hover:text-white"
          >
            工具商店
          </a>
          <a
            href="https://discord.gg/jGWJr2Sd"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-[#1E4D32] px-4 py-2 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#2A5A3A]"
          >
            加入社群
          </a>
        </nav>

        <button
          type="button"
          aria-label="開啟選單"
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white"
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

      {open && (
        <div className="border-t border-white/10 bg-[#09170F] md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-white/65 no-underline hover:bg-white/[0.06] hover:text-white"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://symcio.gumroad.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-sm text-[#C8D8CE] no-underline hover:bg-white/[0.06] hover:text-white"
            >
              工具商店
            </a>
            <a
              href="https://discord.gg/jGWJr2Sd"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-[#1E4D32] px-4 py-3 text-center text-sm font-semibold text-white no-underline"
            >
              加入社群
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
