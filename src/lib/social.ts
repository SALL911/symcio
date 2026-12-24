/**
 * Symcio 官方社群帳號 — 單一真相來源（SSoT）。
 *
 * WHY
 *   浮動按鈕、Footer、Organization schema 的 sameAs、會員中心都從這裡讀。
 *   帳號異動只改這一個檔案，對外看到的連結保持一致。
 *   獨立靜態頁（public/ 底下的 .html）讀不到這個檔案，
 *   同一組網址另寫在 public/symcio-shell.js，改帳號時兩處都要改。
 *
 * LINE 注意
 *   對外加好友連結必須是 line.me/R/ti/p/@基本ID 或 lin.ee 短網址。
 *   chat.line.biz、manager.line.biz 是管理端網址，訪客打不開。
 */

export type SocialKey = "line" | "instagram" | "facebook" | "discord" | "github";

export interface SocialLink {
  key: SocialKey;
  label: string;
  labelEn: string;
  href: string;
}

export const LINE_OA_ID = "@960vplbv";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    key: "line",
    label: "LINE 官方帳號",
    labelEn: "LINE Official Account",
    href: `https://line.me/R/ti/p/${encodeURIComponent(LINE_OA_ID)}`,
  },
  {
    key: "instagram",
    label: "Instagram",
    labelEn: "Instagram",
    href: "https://www.instagram.com/symcio.tw/",
  },
  {
    key: "facebook",
    label: "Facebook",
    labelEn: "Facebook",
    href: "https://www.facebook.com/Symcio.tw",
  },
  {
    key: "discord",
    label: "Discord 社群",
    labelEn: "Discord community",
    href: "https://discord.gg/jGWJr2Sd",
  },
  {
    key: "github",
    label: "GitHub（方法論開源）",
    labelEn: "GitHub (open methodology)",
    href: "https://github.com/sall911/symcio",
  },
];

/** 浮動按鈕只放三個主要聯絡通路。 */
export const FLOATING_KEYS: SocialKey[] = ["line", "instagram", "facebook"];

export const FLOATING_LINKS: SocialLink[] = FLOATING_KEYS.map(
  (k) => SOCIAL_LINKS.find((s) => s.key === k)!,
);

/** Organization schema 的 sameAs：只列公開頁面，不含加好友連結。 */
export const SAME_AS: string[] = SOCIAL_LINKS.filter((s) => s.key !== "line").map((s) => s.href);
