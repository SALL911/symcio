import { leadsSupabase } from "@/lib/leads/capture";
import { IP_CONSTRUCTS } from "@/lib/ip/score";
import { deleteIpAssessment, purgeExpiredIpAssessments } from "../actions";

type Row = {
  id: string;
  created_at: string;
  display_name: string | null;
  email: string | null;
  ref: string | null;
  questionnaire_version: string;
  scores: Record<string, number>;
  influence: number | null;
  monetization: number | null;
  stability: number | null;
  top1: string | null;
  top2: string | null;
  delete_after: string;
};

const PAGE = 50;
const NAME: Record<string, string> = Object.fromEntries(IP_CONSTRUCTS.map((c) => [c.code, c.name]));

function fmtTime(iso: string): string {
  return new Date(new Date(iso).getTime() + 8 * 3600_000).toISOString().slice(0, 16).replace("T", " ");
}

export default async function AdminIp({ searchParams }: { searchParams: { page?: string; ref?: string } }) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const ref = /^[a-z0-9_-]{1,64}$/i.test(searchParams.ref || "") ? searchParams.ref! : "";
  const sb = leadsSupabase();
  if (!sb) {
    return (
      <p className="rounded-card border border-warning bg-surface p-4 text-sm">
        尚未設定 SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY，無法讀取資料。
      </p>
    );
  }

  let q = sb
    .from("ip_self_assessments")
    .select(
      "id, created_at, display_name, email, ref, questionnaire_version, scores, influence, monetization, stability, top1, top2, delete_after",
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE, page * PAGE - 1);
  if (ref) q = q.eq("ref", ref);
  const { data, count, error } = await q;

  if (error) {
    return (
      <p className="rounded-card border border-warning bg-surface p-4 text-sm">
        讀取失敗：{error.message}。若訊息提到資料表不存在，代表資料庫 migration 尚未部署。
      </p>
    );
  }

  const rows = (data || []) as Row[];
  const today = new Date().toISOString().slice(0, 10);
  const expired = rows.filter((r) => r.delete_after < today).length;
  const pages = Math.max(1, Math.ceil((count || 0) / PAGE));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <h1 className="text-2xl font-semibold">IP 定位自評</h1>
          <p className="mt-1 text-sm text-muted">
            共 {count || 0} 筆{ref ? `（轉介代碼：${ref}）` : ""}。只有在結果頁勾選同意的人才會出現在這裡。
          </p>
        </div>
        <a
          href={`/admin/ip/export${ref ? `?ref=${encodeURIComponent(ref)}` : ""}`}
          className="ml-auto rounded-card border border-line bg-surface px-4 py-2 text-sm text-ink no-underline hover:text-accent"
        >
          匯出 CSV
        </a>
      </div>

      <p className="rounded-card border border-line bg-surface p-4 text-sm text-muted">
        試用版題目，無信度與效度驗證。分數是自評，不得用於聘用、診斷或對外排名，也不得對外引用個別結果。
      </p>

      {expired > 0 && (
        <form action={purgeExpiredIpAssessments} className="rounded-card border border-warning bg-surface p-4 text-sm">
          本頁有 {expired} 筆已超過保存期限。
          <button type="submit" className="ml-3 underline">
            刪除所有已到期資料
          </button>
        </form>
      )}

      <div className="overflow-x-auto rounded-card border border-line bg-surface">
        <table className="w-full min-w-[980px] text-sm">
          <thead className="border-b border-line text-left text-xs text-muted">
            <tr>
              <th className="p-3">時間</th>
              <th className="p-3">稱呼／Email</th>
              <th className="p-3">轉介</th>
              <th className="p-3">最強兩項</th>
              {IP_CONSTRUCTS.map((c) => (
                <th key={c.code} className="p-3 text-right" title={c.name}>
                  {c.code}
                </th>
              ))}
              <th className="p-3 text-right">影響力</th>
              <th className="p-3 text-right">變現力</th>
              <th className="p-3 text-right">穩定性</th>
              <th className="p-3">保存至</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={IP_CONSTRUCTS.length + 9} className="p-6 text-center text-muted">
                  還沒有人送出結果。
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0">
                <td className="p-3 tabular-nums">{fmtTime(r.created_at)}</td>
                <td className="p-3">
                  {r.display_name || "（未填）"}
                  {r.email && <span className="block text-xs text-muted">{r.email}</span>}
                </td>
                <td className="p-3 text-xs">{r.ref || "—"}</td>
                <td className="p-3 text-xs">
                  {[r.top1, r.top2].map((c) => (c ? NAME[c] || c : "")).join("、")}
                </td>
                {IP_CONSTRUCTS.map((c) => (
                  <td key={c.code} className="p-3 text-right tabular-nums">
                    {r.scores?.[c.code] ?? "—"}
                  </td>
                ))}
                <td className="p-3 text-right tabular-nums">{r.influence ?? "—"}</td>
                <td className="p-3 text-right tabular-nums">{r.monetization ?? "—"}</td>
                <td className="p-3 text-right tabular-nums">{r.stability ?? "—"}</td>
                <td className={`p-3 text-xs ${r.delete_after < today ? "text-warning" : "text-muted"}`}>{r.delete_after}</td>
                <td className="p-3">
                  <form action={deleteIpAssessment}>
                    <input type="hidden" name="id" value={r.id} />
                    <button type="submit" className="text-xs text-muted underline">
                      刪除
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted">
        欄位代碼：{IP_CONSTRUCTS.map((c) => `${c.code}＝${c.name}`).join("、")}。第 {page} / {pages} 頁
        {page > 1 && (
          <a className="ml-3" href={`/admin/ip?page=${page - 1}${ref ? `&ref=${ref}` : ""}`}>
            上一頁
          </a>
        )}
        {page < pages && (
          <a className="ml-3" href={`/admin/ip?page=${page + 1}${ref ? `&ref=${ref}` : ""}`}>
            下一頁
          </a>
        )}
      </p>
    </div>
  );
}
