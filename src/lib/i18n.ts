/**
 * 語系設定 — 繁體中文（預設，無前綴）與英文（/en 前綴）。
 *
 * WHY
 *   英文頁有自己的網址，搜尋引擎與 AI 引擎才讀得到英文內容。
 *   英文頁分批上線：已完成的中文路徑列在 EN_ROUTES，
 *   語系按鈕據此決定要帶訪客到對應英文頁，還是英文首頁。
 *
 * 新增一頁英文版時：
 *   1. 建立 src/app/en/<路徑>/page.tsx
 *   2. 把中文路徑加進 EN_ROUTES
 *   3. public/sitemap.xml 補上 /en/<路徑>
 */

export type Locale = "zh" | "en";

/** 已有英文版的中文路徑（不含結尾斜線）。 */
export const EN_ROUTES: readonly string[] = [
  "/",
  "/pricing",
  "/about",
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/member",
];

function normalize(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname || "/";
}

export function localeOf(pathname: string): Locale {
  const p = normalize(pathname);
  return p === "/en" || p.startsWith("/en/") ? "en" : "zh";
}

/** 目前頁面在另一個語系的網址。沒有對應頁時回該語系首頁。 */
export function switchPath(pathname: string): { locale: Locale; href: string; exact: boolean } {
  const p = normalize(pathname);
  if (localeOf(p) === "en") {
    const zh = p === "/en" ? "/" : p.slice(3);
    return { locale: "zh", href: zh, exact: true };
  }
  if (EN_ROUTES.includes(p)) {
    return { locale: "en", href: p === "/" ? "/en" : `/en${p}`, exact: true };
  }
  return { locale: "en", href: "/en", exact: false };
}

/** 依語系產生站內連結；英文版尚未上線的頁面維持中文路徑。 */
export function localized(path: string, locale: Locale): string {
  if (locale === "zh") return path;
  const [base, hash = ""] = path.split("#");
  const p = normalize(base);
  if (!EN_ROUTES.includes(p)) return path;
  return (p === "/" ? "/en" : `/en${p}`) + (hash ? `#${hash}` : "");
}
