import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import { PostHogProvider } from "@/components/PostHogProvider";
import { UtmCapture } from "@/components/UtmCapture";
import { MetaPixel } from "@/components/MetaPixel";
import { FunnelBeacon } from "@/components/FunnelBeacon";
import { META_PIXEL_ID } from "@/brandos/meta/pixel";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { VisualMotion } from "@/components/VisualMotion";
import { FloatingSocial } from "@/components/FloatingSocial";
import { HtmlLang } from "@/components/HtmlLang";
import { SAME_AS } from "@/lib/social";

export const metadata: Metadata = {
  title: "Symcio — BrandOS AI 基礎設施與 ESG AI 全識系統",
  description:
    "Symcio 是 BrandOS AI 基礎設施與 ESG AI Agent 平台，串接品牌資本、品牌碳指數、廣告影響模擬與證據分層。",
  metadataBase: new URL("https://symcio.tw"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Symcio · BrandOS",
    description: "AI 能見度的量化標準。跨四引擎品牌曝光觀察指標,開源方法論。",
    type: "website",
    locale: "zh_TW",
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Symcio · BrandOS",
  alternateName: ["Symcio", "BrandOS"],
  url: "https://symcio.tw",
  description:
    "AI 品牌曝光量化方法論與工具集。跨四引擎觀察性指標,開源公開。",
  sameAs: SAME_AS,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <head>
        {/* Schema.org Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QPB9W2885C"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QPB9W2885C');
          `}
        </Script>
        {/* Meta Pixel — 放在 <head> 內既有程式碼下方 */}
        <MetaPixel />
      </head>
      <body>
        {/* 追蹤元件與頁面內容分開：只有追蹤器在 Suspense 裡，內容照常輸出成 HTML */}
        <Suspense fallback={null}>
          <PostHogProvider />
        </Suspense>
        <UtmCapture />
        <FunnelBeacon />
        <RevealOnScroll />
        <VisualMotion />
        <HtmlLang />
        {children}
        {/* Meta Pixel noscript fallback。用 innerHTML 避免 React 對 <img> 自動 preload 造成 PageView 重複計算 */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1" />`,
          }}
        />
        <FloatingSocial />
        {/* Start of HubSpot Embed Code — 帳號 244117180，與訂閱表單、會員同步同一個帳號 */}
        <Script
          id="hs-script-loader"
          src="//js-na2.hs-scripts.com/244117180.js"
          strategy="afterInteractive"
          async
          defer
        />
        {/* End of HubSpot Embed Code */}
      </body>
    </html>
  );
}
