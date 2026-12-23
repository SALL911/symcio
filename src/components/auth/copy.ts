import type { Locale } from "@/lib/i18n";

/** 個資告知版本。告知內容有實質修改時要更新，並一併更新下方 consent 文字。 */
export const MEMBER_CONSENT_VERSION = "2026-12-24-draft";

export const AUTH_COPY = {
  zh: {
    loginTitle: "登入 Symcio 會員",
    signupTitle: "建立 Symcio 會員帳號",
    loginLead: "登入後可以查看與更新你的會員資料。",
    signupLead: "免費建立帳號。之後的診斷與自評紀錄會逐步整合到會員中心。",
    name: "姓名",
    namePh: "你的名字",
    company: "公司 / 品牌（選填）",
    email: "Email",
    password: "密碼",
    passwordPh: "至少 8 個字元",
    forgot: "忘記密碼？",
    consent:
      "我同意 Symcio 蒐集我的姓名、Email 與公司名稱，用於會員服務與後續聯繫，並將這些資料存放於客戶關係管理系統 HubSpot（伺服器位於境外）。我可以隨時來信 info@symcio.tw 要求查詢、更正或刪除。",
    consentRequired: "請先勾選同意，才能建立帳號。",
    submitLogin: "登入",
    submitSignup: "註冊",
    working: "處理中…",
    haveAccount: "已有帳號？",
    noAccount: "還沒有帳號？",
    toLogin: "登入",
    toSignup: "免費註冊",
    signupDone: "註冊成功。我們寄了一封確認信到你的信箱，點信中的連結後就能登入。",
    notReady: "會員功能尚未開放，請稍後再試，或來信 info@symcio.tw。",
    errCredentials: "Email 或密碼不正確。",
    errRegistered: "這個 Email 已經註冊，請直接登入。",
    errUnconfirmed: "Email 尚未確認，請到信箱點確認連結。",
    errShort: "密碼至少需要 8 個字元。",
    errRate: "嘗試次數過多，請稍後再試。",
    errGeneric: "沒有成功，請再試一次。",
    forgotTitle: "忘記密碼",
    forgotLead: "輸入註冊時的 Email，我們會寄一封重設密碼的信給你。",
    forgotSubmit: "寄送重設連結",
    forgotSent: "已寄出重設密碼信。請查看信箱（含垃圾信件匣），連結 1 小時內有效。",
    backToLogin: "回到登入",
    resetTitle: "重設密碼",
    resetNew: "新密碼",
    resetConfirm: "再輸入一次",
    resetSubmit: "更新密碼",
    resetNoSession: "找不到重設連結的登入狀態。請從信件裡的連結重新進入這一頁。",
    resetMismatch: "兩次輸入的密碼不一致。",
    resetDone: "密碼已更新，即將前往會員中心。",
  },
  en: {
    loginTitle: "Sign in to Symcio",
    signupTitle: "Create a Symcio account",
    loginLead: "Sign in to view and update your member details.",
    signupLead: "Create a free account. Diagnosis and self-assessment records will be brought into the member area over time.",
    name: "Name",
    namePh: "Your name",
    company: "Company / brand (optional)",
    email: "Email",
    password: "Password",
    passwordPh: "At least 8 characters",
    forgot: "Forgot password?",
    consent:
      "I agree that Symcio may collect my name, email and company name to provide member services and to contact me, and may store this data in the HubSpot customer relationship system (hosted outside Taiwan). I can write to info@symcio.tw at any time to access, correct or delete my data.",
    consentRequired: "Please tick the box to agree before creating an account.",
    submitLogin: "Sign in",
    submitSignup: "Sign up",
    working: "Working…",
    haveAccount: "Already have an account?",
    noAccount: "No account yet?",
    toLogin: "Sign in",
    toSignup: "Sign up free",
    signupDone: "You are registered. We sent a confirmation email. Open the link in it and you can sign in.",
    notReady: "Member sign-in is not open yet. Please try again later or write to info@symcio.tw.",
    errCredentials: "The email or password is incorrect.",
    errRegistered: "This email is already registered. Please sign in.",
    errUnconfirmed: "Your email is not confirmed yet. Please open the confirmation link in your inbox.",
    errShort: "The password needs at least 8 characters.",
    errRate: "Too many attempts. Please try again later.",
    errGeneric: "That did not work. Please try again.",
    forgotTitle: "Forgot password",
    forgotLead: "Enter the email you registered with and we will send a reset link.",
    forgotSubmit: "Send reset link",
    forgotSent: "The reset email is on its way. Check your inbox and spam folder. The link is valid for 1 hour.",
    backToLogin: "Back to sign in",
    resetTitle: "Reset password",
    resetNew: "New password",
    resetConfirm: "Repeat new password",
    resetSubmit: "Update password",
    resetNoSession: "No reset session was found. Please open this page again from the link in the email.",
    resetMismatch: "The two passwords do not match.",
    resetDone: "Password updated. Taking you to the member area.",
  },
} as const;

export type AuthCopy = (typeof AUTH_COPY)[Locale];

export function friendlyAuthError(msg: string, t: AuthCopy): string {
  const m = msg.toLowerCase();
  if (m.includes("auth-not-configured")) return t.notReady;
  if (m.includes("invalid login credentials")) return t.errCredentials;
  if (m.includes("already registered") || m.includes("already been registered")) return t.errRegistered;
  if (m.includes("email not confirmed")) return t.errUnconfirmed;
  if (m.includes("password should be at least")) return t.errShort;
  if (m.includes("rate limit") || m.includes("too many")) return t.errRate;
  return t.errGeneric;
}
