import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset password — Symcio",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <ResetPasswordForm locale="en" />
      </Suspense>
    </AuthShell>
  );
}
