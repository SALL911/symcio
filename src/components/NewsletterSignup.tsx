"use client";

import { useEffect, useRef } from "react";

// Symcio 全識週報 — HubSpot 表單（訂閱者直接進 HubSpot）
// 表單送出後會另外呼叫 /api/newsletter/subscribe 寄確認信（見下方 onMessage）。
const PORTAL_ID = "244117180";
const FORM_ID = "dedb5e0d-6df9-4f57-a2e9-b237c50db615";
const REGION = "na2";
const EMBED_SRC = `https://js-${REGION}.hsforms.net/forms/embed/${PORTAL_ID}.js`;

export function NewsletterSignup() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    // 每次掛載都重新載入嵌入程式，確保站內換頁後表單也會出現
    host.innerHTML = "";
    const frame = document.createElement("div");
    frame.className = "hs-form-frame";
    frame.dataset.region = REGION;
    frame.dataset.formId = FORM_ID;
    frame.dataset.portalId = PORTAL_ID;
    host.appendChild(frame);

    const script = document.createElement("script");
    script.src = EMBED_SRC;
    script.defer = true;
    host.appendChild(script);

    // HubSpot 表單只建立聯絡人，不會自動寄信。送出成功後再呼叫自家 API，
    // 由 Resend 寄確認信並通知 info@symcio.tw。失敗不影響 HubSpot 訂閱。
    const onMessage = (ev: MessageEvent) => {
      const d = ev.data as {
        type?: string;
        eventName?: string;
        id?: string;
        data?: { submissionValues?: Record<string, unknown> };
      } | null;
      if (!d || d.type !== "hsFormCallback" || d.eventName !== "onFormSubmitted") return;
      if (d.id && d.id !== FORM_ID) return;
      const email = d.data?.submissionValues?.email;
      if (typeof email !== "string" || !email.includes("@")) return;
      fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        keepalive: true,
      }).catch(() => {});
    };
    window.addEventListener("message", onMessage);

    return () => {
      window.removeEventListener("message", onMessage);
      host.innerHTML = "";
    };
  }, []);

  return (
    <div className="space-y-3">
      <p className="block text-sm font-medium text-ink">訂閱 Symcio 全識週報</p>
      <p className="text-xs text-muted">
        每兩週整理品牌治理、ESG AI、碳管理、AI 可見度與證據鏈的變化，附三族群決策摘要。可隨時退訂。
      </p>
      <div ref={ref} />
      <p className="text-xs text-muted">
        也可以到 <a href="/subscribe" className="text-accent">訂閱頁</a> 查看雙週刊內容。
      </p>
    </div>
  );
}
