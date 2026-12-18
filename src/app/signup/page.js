import Link from "next/link";
import { getTranslations } from "next-intl/server";
import AuthForm from "@/modules/account/components/AuthForm";
import { returnPath } from "@/modules/account/lib/return-path";
import { googleReady } from "@/modules/account/server/google";
import ThemeCorner from "@/shared/components/ThemeCorner";
import Wordmark from "@/shared/components/Wordmark";

export const metadata = { title: "Create account", robots: { index: false } };

export default async function SignupPage({ searchParams }) {
  const from = returnPath((await searchParams).from);
  const t = await getTranslations("account");

  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-8 pt-16 sm:px-6">
      <ThemeCorner />
      <Link href="/" aria-label="Learning Hub, home page">
        <Wordmark className="text-xl" />
      </Link>
      <AuthForm mode="signup" from={from} google={googleReady()} />
      <Link href="/dashboard" className="py-2 text-sm text-fg-muted hover:text-foreground">
        {t("backHome")}
      </Link>
    </main>
  );
}
