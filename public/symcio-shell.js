/*
 * Symcio 共用外框 — 給 public/ 底下的獨立靜態頁使用（IP 定位自評、baseline、FAQ）。
 *
 * 這些頁面不經過 Next.js 的版型，所以浮動社群按鈕與語系切換由這支程式補上。
 * 用法：在頁面 </body> 前加一行
 *   <script src="/symcio-shell.js" defer></script>
 * 該頁有英文版時加上 data-en（中文頁）或 data-zh（英文頁）：
 *   <script src="/symcio-shell.js" defer data-en="/en/ip/"></script>
 *
 * 社群網址與 src/lib/social.ts 相同；改帳號時兩處都要改。
 */
(function () {
  "use strict";
  if (window.__symcioShell) return;
  window.__symcioShell = true;

  var script = document.currentScript;
  var isEn = /^\/en(\/|$)/.test(location.pathname);
  var enHref = (script && script.getAttribute("data-en")) || "/en";
  var zhHref = (script && script.getAttribute("data-zh")) || "/";

  var SOCIAL = [
    {
      key: "line",
      zh: "LINE 官方帳號",
      en: "LINE Official Account",
      href: "https://line.me/R/ti/p/%40960vplbv",
      bg: "#06C755",
      svg:
        '<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="#fff" d="M16 5C9.4 5 4 9.3 4 14.6c0 4.7 4.2 8.7 9.9 9.5.4.1.9.3 1 .6.1.3.1.8 0 1.1l-.2 1c0 .3-.2 1.2 1 .7 1.3-.5 6.8-4 9.3-6.9 1.6-1.8 2.7-3.7 2.7-5.8C28 9.3 22.6 5 16 5z"/><text x="16" y="17.6" text-anchor="middle" font-size="6.4" font-weight="800" font-family="Arial,Helvetica,sans-serif" fill="#06C755">LINE</text></svg>',
    },
    {
      key: "instagram",
      zh: "Instagram",
      en: "Instagram",
      href: "https://www.instagram.com/symcio.tw/",
      bg: "radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285AEB 90%)",
      svg:
        '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="#fff" stroke="none"/></svg>',
    },
    {
      key: "facebook",
      zh: "Facebook",
      en: "Facebook",
      href: "https://www.facebook.com/Symcio.tw",
      bg: "#1877F2",
      svg:
        '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#fff" d="M13.5 21v-7.1h2.4l.4-2.900h-2.800V9.200c0-.8.2-1.4 1.4-1.400h1.500V5.200c-.3-.1-1.1-.2-2.1-.2-2.2 0-3.7 1.3-3.7 3.800V11H8.200v2.900h2.400V21h2.900z"/></svg>',
    },
  ];

  var css =
    ".sy-float{position:fixed;right:16px;bottom:24px;z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:12px}" +
    ".sy-float .sy-links{display:flex;flex-direction:column;gap:12px}" +
    ".sy-float .sy-toggle{display:none;width:48px;height:48px;border-radius:50%;border:0;background:#1E4D32;color:#fff;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.22);cursor:pointer}" +
    "@media (max-width:639px){.sy-float{flex-direction:column-reverse}.sy-float .sy-toggle{display:flex}.sy-float .sy-links{display:none}.sy-float.sy-open .sy-links{display:flex}header .nav .ver{display:none}}" +
    ".sy-float a{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.22);transition:transform .15s;text-decoration:none}" +
    ".sy-float a:hover{transform:scale(1.1)}" +
    ".sy-float a:focus-visible{outline:2px solid #1E4D32;outline-offset:2px}" +
    ".sy-lang{display:inline-flex;align-items:center;border:1px solid rgba(120,140,128,.5);border-radius:6px;overflow:hidden;font:600 12px/1 system-ui,-apple-system,'Noto Sans TC',sans-serif;flex:none;margin-left:10px;white-space:nowrap}" +
    ".sy-lang a,.sy-lang span{padding:7px 9px;text-decoration:none;color:inherit}" +
    ".sy-lang span{background:#1E4D32;color:#fff}" +
    ".sy-lang.sy-fixed{position:fixed;top:12px;right:12px;z-index:60;background:#fff;color:#102B1B;margin:0}" +
    "@media print{.sy-float,.sy-lang{display:none!important}}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function track(channel) {
    try {
      if (window.gtag) window.gtag("event", "social_click", { channel: channel, placement: "floating" });
      if (window.fbq) window.fbq("track", "Contact", { channel: channel });
    } catch (e) {
      /* 追蹤失敗不影響連結 */
    }
  }

  function mount() {
    // 浮動社群按鈕
    var nav = document.createElement("nav");
    nav.className = "sy-float";
    nav.setAttribute("aria-label", isEn ? "Symcio social channels" : "Symcio 官方社群");
    var links = document.createElement("div");
    links.className = "sy-links";
    SOCIAL.forEach(function (s) {
      var a = document.createElement("a");
      a.href = s.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = isEn ? s.en : s.zh;
      a.setAttribute("aria-label", a.title);
      a.setAttribute("data-social", s.key);
      a.style.background = s.bg;
      a.innerHTML = s.svg;
      a.addEventListener("click", function () {
        track(s.key);
      });
      links.appendChild(a);
    });
    // 手機：收成一顆，點開才展開，避免蓋住內文與作答按鈕
    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "sy-toggle";
    var CHAT = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5z"/></svg>';
    var CLOSE = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    function paint(open) {
      toggle.innerHTML = open ? CLOSE : CHAT;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        isEn
          ? open ? "Hide contact channels" : "Contact us on LINE, Instagram or Facebook"
          : open ? "收合聯絡方式" : "用 LINE、Instagram 或 Facebook 聯絡我們"
      );
    }
    paint(false);
    toggle.addEventListener("click", function () {
      paint(nav.classList.toggle("sy-open"));
    });
    nav.appendChild(toggle);
    nav.appendChild(links);
    document.body.appendChild(nav);

    // 語系切換：頁首有導覽列就放進去，沒有就固定在右上角
    var box = document.createElement("div");
    box.className = "sy-lang";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language / 語系");
    box.innerHTML = isEn
      ? '<a href="' + zhHref + '" hreflang="zh-Hant" lang="zh-Hant" data-lang="zh">繁中</a><span aria-current="true" data-lang="en">EN</span>'
      : '<span aria-current="true" data-lang="zh">繁中</span><a href="' + enHref + '" hreflang="en" lang="en" data-lang="en">EN</a>';
    var bar = document.querySelector("body > header .nav");
    if (bar) {
      bar.appendChild(box);
    } else {
      box.className += " sy-fixed";
      document.body.appendChild(box);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
