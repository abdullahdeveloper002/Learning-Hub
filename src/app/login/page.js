import Link from "next/link";
import { getTranslations } from "next-intl/server";
import AuthForm from "@/modules/account/components/AuthForm";
import { returnPath } from "@/modules/account/lib/return-path";
import { googleReady } from "@/modules/account/server/google";
import ThemeCorner from "@/shared/components/ThemeCorner";
import Wordmark from "@/shared/components/Wordmark";

export const metadata = { title: "Log in", robots: { index: false } };

const GOOGLE_ERRORS = ["google", "googleExists", "tooMany"];

export default async function LoginPage({ searchParams }) {
  const query = await searchParams;
  const from = returnPath(query.from);
  // A log in with Google that did not work comes back here with the reason.
  const problem = GOOGLE_ERRORS.includes(query.error) ? query.error : null;
  const t = await getTranslations("account");

  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-8 pt-16 sm:px-6">
      <ThemeCorner />
      <Link href="/" aria-label="Learning Hub, home page">
        <Wordmark className="text-xl" />
      </Link>
      <AuthForm mode="login" from={from} google={googleReady()} problem={problem} />
      <Link href="/dashboard" className="py-2 text-sm text-fg-muted hover:text-foreground">
        {t("backHome")}
      </Link>
    </main>
  );
}
