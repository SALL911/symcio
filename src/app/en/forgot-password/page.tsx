import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot password — Symcio",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <ForgotPasswordForm locale="en" />
      </Suspense>
    </AuthShell>
  );
}
