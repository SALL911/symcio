"use client";

import { usePathname } from "next/navigation";
import { switchPath, localeOf } from "@/lib/i18n";

/**
 * 語系切換（繁中 / EN）。
 * 用一般 <a> 而不是 next/link：部分頁面是 public/ 底下的獨立靜態頁，
 * 整頁載入才能確保切換後的 <html lang> 與內容一致。
 */
export function LanguageSwitch({
  className = "",
  tone = "dark",
}: {
  className?: string;
  /** dark：深色頁首（預設）；light：淺色頁首 */
  tone?: "dark" | "light";
}) {
  const pathname = usePathname() || "/";
  const current = localeOf(pathname);
  const target = switchPath(pathname);

  const dark = tone === "dark";
  const base = `inline-flex items-center rounded-md border text-xs font-semibold no-underline overflow-hidden ${
    dark ? "border-[#A9C4B2]/25" : "border-line"
  }`;
  const on = dark ? "bg-[#DDE7E1] px-2.5 py-1.5 text-[#09170F]" : "bg-accent px-2.5 py-1.5 text-white";
  const off = dark
    ? "px-2.5 py-1.5 text-[#DDE7E1] no-underline hover:bg-white/10 hover:text-white"
    : "px-2.5 py-1.5 text-muted no-underline hover:bg-accent-soft hover:text-accent";

  const zhHref = current === "zh" ? undefined : target.href;
  const enHref = current === "en" ? undefined : target.href;

  return (
    <div className={`${base} ${className}`} role="group" aria-label="Language / 語系">
      {zhHref ? (
        <a href={zhHref} hrefLang="zh-Hant" lang="zh-Hant" className={off} data-lang="zh">
          繁中
        </a>
      ) : (
        <span aria-current="true" className={on} data-lang="zh">
          繁中
        </span>
      )}
      {enHref ? (
        <a
          href={enHref}
          hrefLang="en"
          lang="en"
          className={off}
          data-lang="en"
          title={target.exact ? "English" : "English (this page is not translated yet — opens the English home page)"}
        >
          EN
        </a>
      ) : (
        <span aria-current="true" className={on} data-lang="en">
          EN
        </span>
      )}
    </div>
  );
}
