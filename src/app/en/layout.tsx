import type { Metadata } from "next";

// 英文版共用設定。根版型的 <html lang> 是 zh-Hant，
// 英文頁在最早的時間點把它改成 en，讓瀏覽器翻譯提示與螢幕閱讀器判斷正確。
export const metadata: Metadata = {
  title: "Symcio — BrandOS AI infrastructure and ESG AI system",
  description:
    "Symcio measures how brands appear in AI engine answers and builds the evidence that brand governance needs. Open methodology.",
  openGraph: {
    title: "Symcio · BrandOS",
    description: "A measurable standard for AI visibility. Observational brand exposure indicators across four engines, with an open methodology.",
    type: "website",
    locale: "en_US",
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="en";' }} />
      {children}
    </>
  );
}
