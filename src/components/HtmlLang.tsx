"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { localeOf } from "@/lib/i18n";

/** 站內換頁（不重新載入）時，讓 <html lang> 跟著目前頁面的語系。 */
export function HtmlLang() {
  const pathname = usePathname() || "/";
  useEffect(() => {
    document.documentElement.lang = localeOf(pathname) === "en" ? "en" : "zh-Hant";
  }, [pathname]);
  return null;
}
