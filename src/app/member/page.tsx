import type { Metadata } from "next";
import { MemberView } from "@/components/MemberView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "會員中心 — Symcio", robots: { index: false, follow: false } };

export default function Page() {
  return <MemberView locale="zh" />;
}
