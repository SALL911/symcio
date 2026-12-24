"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { FLOATING_LINKS, type SocialKey } from "@/lib/social";
import { localeOf } from "@/lib/i18n";

const STYLE: Partial<Record<SocialKey, string>> = {
  line: "bg-[#06C755]",
  facebook: "bg-[#1877F2]",
  instagram:
    "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
};

function Icon({ name }: { name: SocialKey }) {
  if (name === "line") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <path
          fill="#fff"
          d="M16 5C9.4 5 4 9.3 4 14.6c0 4.7 4.2 8.7 9.9 9.5.4.1.9.3 1 .6.1.3.1.8 0 1.1l-.2 1c0 .3-.2 1.2 1 .7 1.3-.5 6.8-4 9.3-6.9 1.6-1.8 2.7-3.7 2.7-5.8C28 9.3 22.6 5 16 5z"
        />
        <text
          x="16"
          y="17.6"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
          fill="#06C755"
        >
          LINE
        </text>
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path
          fill="#fff"
          d="M13.5 21v-7.1h2.4l.4-2.9h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.2c-.3-.1-1.1-.2-2.1-.2-2.2 0-3.7 1.3-3.7 3.8V11H8.2v2.9h2.4V21h2.9z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="#fff" stroke="none" />
    </svg>
  );
}

function track(channel: string) {
  try {
    const w = window as unknown as {
      gtag?: (...a: unknown[]) => void;
      fbq?: (...a: unknown[]) => void;
    };
    w.gtag?.("event", "social_click", { channel, placement: "floating" });
    w.fbq?.("track", "Contact", { channel });
  } catch {
    /* 追蹤失敗不影響連結 */
  }
}

/**
 * 右下角浮動社群按鈕（LINE / Instagram / Facebook）。
 * 桌機：三顆直接顯示。手機：收成一顆，點開才展開，避免蓋住內文與表單按鈕。
 * bottom 留出空間給 HubSpot 對話視窗的啟動鈕，兩者不重疊；列印與內部後台不顯示。
 */
export function FloatingSocial() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  if (pathname.startsWith("/admin")) return null;
  const en = localeOf(pathname) === "en";

  return (
    <nav
      aria-label={en ? "Symcio social channels" : "Symcio 官方社群"}
      className="fixed bottom-24 right-4 z-40 flex flex-col-reverse items-end gap-3 print:hidden sm:flex-col md:right-6"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="floating-social-links"
        aria-label={en ? (open ? "Hide contact channels" : "Contact us on LINE, Instagram or Facebook") : open ? "收合聯絡方式" : "用 LINE、Instagram 或 Facebook 聯絡我們"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg ring-1 ring-black/5 sm:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 5h16v11H9l-5 4V5z" />}
        </svg>
      </button>
      <div id="floating-social-links" className={`${open ? "flex" : "hidden"} flex-col gap-3 sm:flex`}>
      {FLOATING_LINKS.map((p) => {
        const label = en ? p.labelEn : p.label;
        return (
          <a
            key={p.key}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            data-social={p.key}
            onClick={() => track(p.key)}
            className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg ring-1 ring-black/5 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${STYLE[p.key] ?? "bg-accent"}`}
          >
            <Icon name={p.key} />
          </a>
        );
      })}
      </div>
    </nav>
  );
}
