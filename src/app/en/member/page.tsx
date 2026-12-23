import type { Metadata } from "next";
import { MemberView } from "@/components/MemberView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Member area — Symcio", robots: { index: false, follow: false } };

export default function Page() {
  return <MemberView locale="en" />;
}
