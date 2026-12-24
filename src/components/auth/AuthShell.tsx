import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

/** 登入、註冊、忘記密碼、重設密碼共用的外框。 */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main className="flex min-h-[70vh] items-center justify-center bg-bg px-6 py-16">{children}</main>
      <Footer />
    </>
  );
}
