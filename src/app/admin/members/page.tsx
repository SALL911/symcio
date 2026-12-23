import { leadsSupabase } from "@/lib/leads/capture";
import { hubspotToken } from "@/lib/sync/hubspot";
import { resyncMember } from "../actions";

type Row = {
  id: string;
  created_at: string;
  email: string | null;
  display_name: string | null;
  company_name: string | null;
  title: string | null;
  locale: string | null;
  signup_source: string | null;
  crm_synced_at: string | null;
};

type Log = { member_id: string | null; status: string; error: string | null; external_id: string | null; created_at: string };

const PAGE = 50;
const HUBSPOT_PORTAL = "244117180";

function fmtTime(iso: string): string {
  return new Date(new Date(iso).getTime() + 8 * 3600_000).toISOString().slice(0, 16).replace("T", " ");
}

const REASON: Record<string, string> = {
  "no-consent": "沒有同意紀錄，未送出",
  "hubspot-not-configured": "HubSpot 尚未設定",
  "email-not-confirmed": "Email 尚未驗證",
};

export default async function AdminMembers({ searchParams }: { searchParams: { page?: string } }) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const sb = leadsSupabase();
  if (!sb) {
    return (
      <p className="rounded-card border border-warning bg-surface p-4 text-sm">
        尚未設定 SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY，無法讀取資料。
      </p>
    );
  }

  const { data, count, error } = await sb
    .from("members")
    .select("id, created_at, email, display_name, company_name, title, locale, signup_source, crm_synced_at", {
      count: "exact",
    })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE, page * PAGE - 1);

  if (error) {
    return (
      <p className="rounded-card border border-warning bg-surface p-4 text-sm">
        讀取失敗：{error.message}。若訊息提到資料表或欄位不存在，代表資料庫 migration 尚未部署。
      </p>
    );
  }

  const rows = (data || []) as Row[];
  const ids = rows.map((r) => r.id);
  const latest = new Map<string, Log>();
  if (ids.length) {
    const { data: logs } = await sb
      .from("member_sync_log")
      .select("member_id, status, error, external_id, created_at")
      .in("member_id", ids)
      .eq("target", "hubspot")
      .order("created_at", { ascending: false })
      .limit(500);
    for (const l of (logs || []) as Log[]) {
      if (l.member_id && !latest.has(l.member_id)) latest.set(l.member_id, l);
    }
  }
  const pages = Math.max(1, Math.ceil((count || 0) / PAGE));
  const configured = hubspotToken() !== null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">會員</h1>
        <p className="mt-1 text-sm text-muted">
          共 {count || 0} 位。會員驗證 Email 後會自動送到 HubSpot；失敗的每天自動重試一次。
        </p>
      </div>

      {!configured && (
        <p className="rounded-card border border-warning bg-surface p-4 text-sm">
          尚未設定 HUBSPOT_PRIVATE_APP_TOKEN，會員資料目前只存在 Supabase，不會送到 HubSpot。設定後按「重新同步」或等每日排程補送。
        </p>
      )}

      <div className="overflow-x-auto rounded-card border border-line bg-surface">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="border-b border-line text-left text-xs text-muted">
            <tr>
              <th className="p-3">註冊時間</th>
              <th className="p-3">姓名／Email</th>
              <th className="p-3">公司／職稱</th>
              <th className="p-3">語系</th>
              <th className="p-3">來源</th>
              <th className="p-3">HubSpot</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="p-6 text-center text-muted">
                  還沒有會員。
                </td>
              </tr>
            )}
            {rows.map((r) => {
              const log = latest.get(r.id);
              return (
                <tr key={r.id} className="border-b border-line last:border-0">
                  <td className="p-3 tabular-nums">{fmtTime(r.created_at)}</td>
                  <td className="p-3">
                    {r.display_name || "（未填）"}
                    {r.email && <span className="block text-xs text-muted">{r.email}</span>}
                  </td>
                  <td className="p-3">
                    {r.company_name || "—"}
                    {r.title && <span className="block text-xs text-muted">{r.title}</span>}
                  </td>
                  <td className="p-3 text-xs">{r.locale === "en" ? "英文" : "繁中"}</td>
                  <td className="p-3 text-xs">{r.signup_source || "—"}</td>
                  <td className="p-3 text-xs">
                    {log?.status === "ok" && log.external_id ? (
                      <a
                        href={`https://app-na2.hubspot.com/contacts/${HUBSPOT_PORTAL}/record/0-1/${log.external_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent"
                      >
                        已同步，開啟聯絡人
                      </a>
                    ) : log?.status === "failed" ? (
                      <span className="text-danger" title={log.error || ""}>同步失敗，排程會重試</span>
                    ) : log ? (
                      <span className="text-muted">{REASON[log.error || ""] || "未送出"}</span>
                    ) : (
                      <span className="text-muted">等待 Email 驗證或排程</span>
                    )}
                    {log && <span className="block text-muted">{fmtTime(log.created_at)}</span>}
                  </td>
                  <td className="p-3">
                    <form action={resyncMember}>
                      <input type="hidden" name="id" value={r.id} />
                      <button type="submit" className="text-xs text-muted underline">
                        重新同步
                      </button>
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav className="flex gap-3 text-sm">
          {page > 1 && <a href={`/admin/members?page=${page - 1}`}>← 上一頁</a>}
          <span className="text-muted">
            第 {page} / {pages} 頁
          </span>
          {page < pages && <a href={`/admin/members?page=${page + 1}`}>下一頁 →</a>}
        </nav>
      )}
    </div>
  );
}
