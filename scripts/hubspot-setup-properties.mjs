#!/usr/bin/env node
/**
 * 在 HubSpot 建立會員同步用的聯絡人自訂欄位（可重複執行，已存在的會略過）。
 *
 * 用法：
 *   HUBSPOT_PRIVATE_APP_TOKEN=<私人應用程式 token> node scripts/hubspot-setup-properties.mjs
 * token 需要 crm.schemas.contacts.write 權限。token 不要寫進檔案或 commit。
 * 沒有建立這些欄位也不會影響註冊，同步會自動退回只寫姓名、Email、公司、職稱。
 */
const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN || process.env.HUBSPOT_TOKEN;
if (!token) {
  console.error("請先設定環境變數 HUBSPOT_PRIVATE_APP_TOKEN");
  process.exit(1);
}

const PROPS = [
  { name: "symcio_signup_source", label: "Symcio 註冊來源", type: "string", fieldType: "text" },
  { name: "symcio_member_plan", label: "Symcio 會員方案", type: "string", fieldType: "text" },
  { name: "symcio_member_since", label: "Symcio 會員註冊日", type: "date", fieldType: "date" },
];

for (const p of PROPS) {
  const r = await fetch("https://api.hubapi.com/crm/v3/properties/contacts", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ ...p, groupName: "contactinformation" }),
  });
  if (r.ok) console.log(`已建立 ${p.name}`);
  else if (r.status === 409) console.log(`已存在 ${p.name}`);
  else {
    console.error(`失敗 ${p.name}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
    process.exitCode = 1;
  }
}
