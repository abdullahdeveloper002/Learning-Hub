import Link from "next/link";
import { getTranslations } from "next-intl/server";
import DeleteAccount from "@/modules/account/components/DeleteAccount";
import ThemeCorner from "@/shared/components/ThemeCorner";
import Wordmark from "@/shared/components/Wordmark";

// Where an account is deleted. The address /delete-account is also what Google
// Play asks for ("a web link to delete the account").
export const metadata = { title: "Delete account" };

export default async function DeleteAccountPage() {
  const t = await getTranslations("account");

  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-8 pt-16 sm:px-6">
      <ThemeCorner />
      <Link href="/" aria-label="Learning Hub, home page">
        <Wordmark className="text-xl" />
      </Link>
      <DeleteAccount />
      <Link href="/dashboard" className="py-2 text-sm text-fg-muted hover:text-foreground">
        {t("backHome")}
      </Link>
    </main>
  );
}
