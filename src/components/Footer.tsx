import Link from "next/link";

export function Footer() {
  return (
    <footer className="brand-sheen border-t border-[#A9C4B2]/15 bg-[#09170F] text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/symcio-logo-white.svg"
                alt="Symcio"
                className="h-8 w-auto"
              />
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A9C4B2]">
              AI 能見度的量化標準 · 開源方法論
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Symcio OS 建立在 BrandOS AI 基礎設施之上，串接品牌資本、品牌碳指數、
              ESG AI 模擬與 Evidence 數位證據分層。ESG AI App 再面向政府、媒體與金融族群提供專屬儀表板。
            </p>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#A9C4B2]">
              產品
            </div>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li><Link href="/dashboard" className="no-underline hover:text-[#D9E6DE]">AI 能見度排行榜</Link></li>
              <li><Link href="/audit" className="no-underline hover:text-[#D9E6DE]">Brand AI Audit</Link></li>
              <li><Link href="/baseline" className="no-underline hover:text-[#D9E6DE]">品牌估值就緒度檢核</Link></li>
              <li><Link href="/service" className="no-underline hover:text-[#D9E6DE]">AI 獲客成交系統</Link></li>
              <li><Link href="/ebook" className="no-underline hover:text-[#D9E6DE]">BCI 方法論電子書 · NT$390</Link></li>
              <li><Link href="/pricing" className="no-underline hover:text-[#D9E6DE]">方案與定價</Link></li>
              <li><Link href="/tools" className="no-underline hover:text-[#D9E6DE]">工具套件</Link></li>
              <li><Link href="/brandos" className="no-underline hover:text-[#D9E6DE]">BrandOS 基礎</Link></li>
              <li><Link href="/cosmos" className="no-underline hover:text-[#D9E6DE]">品牌治理宇宙觀</Link></li>
              <li>
                <a href="https://symcio.gumroad.com/" target="_blank" rel="noopener noreferrer" className="no-underline hover:text-[#D9E6DE]">
                  Gumroad 工具商店
                </a>
              </li>
              <li><Link href="/faq/enterprise" className="no-underline hover:text-[#D9E6DE]">知識庫</Link></li>
              <li><Link href="/news" className="no-underline hover:text-[#D9E6DE]">每週電子報</Link></li>
              <li>
                <a
                  href="https://symcio-research.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:text-[#D9E6DE]"
                >
                  Policy Research ↗
                </a>
              </li>
              <li><Link href="/about" className="no-underline hover:text-[#D9E6DE]">關於 Symcio</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#A9C4B2]">
              社群與聯絡
            </div>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li>
                <a href="https://discord.gg/jGWJr2Sd" target="_blank" rel="noopener noreferrer" className="no-underline hover:text-[#D9E6DE]">
                  Discord 社群
                </a>
              </li>
              <li>
                <a href="https://github.com/sall911/symcio" target="_blank" rel="noopener noreferrer" className="no-underline hover:text-[#D9E6DE]">
                  GitHub（方法論開源）
                </a>
              </li>
              <li>
                <a href="mailto:info@symcio.tw" className="no-underline hover:text-[#D9E6DE]">
                  info@symcio.tw（一般洽詢）
                </a>
              </li>
              <li>
                <a href="mailto:sall@symcio.tw" className="no-underline hover:text-[#D9E6DE]">
                  sall@symcio.tw（業務）
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service status disclaimer — important during pre-incorporation phase */}
        <div className="mt-10 rounded-card border border-[#A9C4B2]/15 bg-white/[0.04] p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gold-soft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[1px] text-gold">
              服務狀態
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[1px] text-white/45">
              Beta · 籌備期
            </span>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-white/55">
            Symcio 為 BrandOS 方法論與相關工具的產品名稱;公司法人實體與正式服務條款於
            2026 年內陸續完成登記。目前以單次報告（Audit）與免費掃描為主要交付,
            年訂閱與企業授權方案於法人成立後上架。所有 ABVI 分數、競品比較、
            排行榜為基於公開 AI 引擎查詢的觀察性指標,非投資建議、採購建議或法律意見。
            付款流程由第三方金流（Stripe）處理,如有爭議請於 7 日內來信
            <a href="mailto:info@symcio.tw" className="ml-1 text-[#A9C4B2]">info@symcio.tw</a>。
          </p>
        </div>

        <div className="mt-6 border-t border-[#A9C4B2]/15 pt-6 text-xs text-white/40">
          <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
            <div>
              © 2026 Symcio · BrandOS · symcio.tw · BCI 方法論參考 ISO 10668 精神。
            </div>
            <div className="flex gap-4">
              <a href="mailto:info@symcio.tw?subject=Privacy" className="hover:text-[#D9E6DE] no-underline">隱私權</a>
              <a href="mailto:info@symcio.tw?subject=Terms" className="hover:text-[#D9E6DE] no-underline">服務條款</a>
              <a href="mailto:info@symcio.tw?subject=Security" className="hover:text-[#D9E6DE] no-underline">資安回報</a>
            </div>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed">
            Bloomberg / SimilarWeb / SEMrush / Interbrand / Kantar / ChatGPT / Claude / Gemini / Perplexity 等名稱僅作為類比座標或
            技術指稱（nominative fair use）,Symcio 不主張任何授權、合作、代表或背書關係。
            ABVI、BCI 指標基於公開可查詢的 AI 引擎輸出觀察,結果可能隨引擎模型更新而變動。
          </p>
        </div>
      </div>
    </footer>
  );
}
