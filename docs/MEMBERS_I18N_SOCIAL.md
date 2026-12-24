# 會員登入 × HubSpot 同步 × 中英語系 × 浮動社群按鈕 — 上線手冊

## 一、WHY

- 訪客註冊後成為第一方名單，資料進 HubSpot 才能分眾、寄信、追蹤後續互動。
- 英文頁有獨立網址（/en/...），搜尋引擎與 AI 引擎才讀得到英文內容。
- LINE、Instagram、Facebook 是訪客最習慣的聯絡方式，放在每一頁右下角。

## 二、WHAT

| 功能 | 位置 |
|---|---|
| 社群連結（單一來源） | `src/lib/social.ts`；獨立靜態頁另寫在 `public/symcio-shell.js` |
| 浮動按鈕 | `src/components/FloatingSocial.tsx`（Next 頁面）、`public/symcio-shell.js`（靜態頁） |
| 語系設定 | `src/lib/i18n.ts`（`EN_ROUTES` 列出已有英文版的頁面） |
| 語系按鈕 | `src/components/LanguageSwitch.tsx`，放在選單「加入社群」旁 |
| 英文頁 | `src/app/en/**`；首頁、方案、關於由 `scripts/i18n/build_en.py` 從中文頁產生 |
| 註冊 / 登入 / 忘記密碼 | `src/app/(auth)/**`、`src/app/en/{login,signup,...}`、`src/components/auth/**` |
| 會員中心 | `src/components/MemberView.tsx`、`src/app/member`、`src/app/en/member` |
| 後台會員列表 | `src/app/admin/members/page.tsx` |
| HubSpot 同步 | `src/lib/sync/**`、`src/app/auth/callback`、`src/app/api/cron/member-sync` |
| 資料表 | `members`、`member_sync_log`（BrandOS-Infrastructure 既有 migration，無新增） |

資料流：

```
註冊（勾選同意）→ Supabase Auth 寄確認信 → 點連結 → /auth/callback
   → members 補上來源、公司、語系 → HubSpot 聯絡人（以 Email 為唯一鍵）
   → 結果寫入 member_sync_log；失敗的每日 02:23（台灣時間）重試
```

同步到 HubSpot 的欄位：Email、姓名、公司、職稱、偏好語言（hs_language）、
`symcio_signup_source`、`symcio_member_plan`、`symcio_member_since`。

## 三、HOW — 上線前要設定的項目

### 1. Vercel 環境變數（Production）

| 變數 | 說明 |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 專案網址，例 `https://<專案代碼>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API 的 anon public key |
| `HUBSPOT_PRIVATE_APP_TOKEN` | HubSpot 私人應用程式 token（見第 3 點） |

`NEXT_PUBLIC_*` 在建置時寫入，新增或修改後要重新部署。
未設定前兩項時，登入與註冊頁顯示「尚未開放」，其他頁面不受影響。

### 2. Supabase Auth

- Authentication → URL Configuration：Site URL 設 `https://symcio.tw`；
  Redirect URLs 加 `https://symcio.tw/auth/callback` 與 `https://www.symcio.tw/auth/callback`
- Authentication → Providers → Email：保持「Confirm email」開啟
- Authentication → SMTP：改用自己的寄信服務（例如 Resend 的 SMTP）。
  Supabase 內建寄信每小時只有很少的額度，正式對外會寄不出確認信。

### 3. HubSpot（帳號 244117180）

1. 設定 → 整合 → 私人應用程式 → 建立，權限勾：
   `crm.objects.contacts.read`、`crm.objects.contacts.write`、`crm.schemas.contacts.write`
2. token 存到 Vercel 的 `HUBSPOT_PRIVATE_APP_TOKEN`
3. 本機執行一次建立自訂欄位（沒建也能同步，只是少三個欄位）：
   `HUBSPOT_PRIVATE_APP_TOKEN=... node scripts/hubspot-setup-properties.mjs`

### 4. 新增一頁英文版

1. `python3 scripts/i18n/extract.py src/app/<頁>/page.tsx` 列出中文片段
2. 寫 `scripts/i18n/<name>_en.py`（T 的順序與編號一致）
3. 在 `scripts/i18n/build_en.py` 的 `PAGES` 與 `EN_ROUTES`、`src/lib/i18n.ts` 的 `EN_ROUTES` 各加一筆
4. `python3 scripts/i18n/build_en.py`，並在 `public/sitemap.xml` 補上網址

中文頁改了文字後要重跑第 4 步；片段數對不上時程式會中止並提示。

## 四、風險與限制

| 項目 | 說明 |
|---|---|
| 個資告知 | 註冊同意文字為草稿（`MEMBER_CONSENT_VERSION` 標示 draft），含境外傳輸告知。需 黃意森律師確認 |
| 同意紀錄 | 存在帳號的 user_metadata（consent_at、consent_version）。沒有同意紀錄的帳號不會送 HubSpot |
| 英文版範圍 | 第一批：首頁、方案、關於、會員相關頁。其餘頁面語系按鈕會帶到英文首頁 |
| 靜態頁 | IP 定位自評、baseline、FAQ 已加語系按鈕與浮動按鈕，內容仍為中文 |
| Vercel 排程 | 新增第 2 支每日排程（member-sync）。Hobby 方案每支排程每天最多執行一次 |
| HubSpot 追蹤碼 | 改為 244117180，與表單、會員同步同一帳號。原 245975397 不再收到瀏覽紀錄 |
