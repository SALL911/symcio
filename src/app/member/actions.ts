"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { adminClient } from "@/lib/supabase/admin";
import { syncMemberById } from "@/lib/sync/member";

const Profile = z.object({
  display_name: z.string().trim().min(1).max(120),
  company_name: z.string().trim().max(255),
  title: z.string().trim().max(120),
});

/**
 * 會員更新自己的基本資料。
 * 以登入者身分寫入（RLS 只允許改自己的列，且只開放姓名、公司、職稱等欄位），
 * 成功後重新同步到 HubSpot。
 */
export async function updateProfile(formData: FormData): Promise<void> {
  const input = Profile.parse({
    display_name: formData.get("display_name") ?? "",
    company_name: formData.get("company_name") ?? "",
    title: formData.get("title") ?? "",
  });
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("unauthorized");

  const { error } = await supabase
    .from("members")
    .update({
      display_name: input.display_name,
      company_name: input.company_name || null,
      title: input.title || null,
    })
    .eq("id", user.id);
  if (error) throw new Error("update-failed");

  const sb = adminClient();
  if (sb) {
    await sb.from("members").update({ crm_synced_at: null }).eq("id", user.id);
    await syncMemberById(user.id);
  }
  revalidatePath("/member");
  revalidatePath("/en/member");
}
