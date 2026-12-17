"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { useAccount } from "@/modules/account/lib/account";
import { useLogOut } from "@/modules/account/lib/useLogOut";
import { authHref } from "@/modules/account/lib/return-path";
import { Button, ButtonLink } from "@/shared/components/ui/button";

// Settings: log in or out. The site works without an account; an account keeps
// the progress on every device.
export default function AccountCard() {
  const t = useTranslations("account");
  const { status, user } = useAccount();
  const logOut = useLogOut();

  return (
    <SettingsSection
      id="account"
      title={t("title")}
      description={status === "in" ? t("signedInText") : t("signedOutText")}
      action={
        status === "in" ? (
          <Button onClick={logOut}>{t("logout")}</Button>
        ) : (
          status === "out" && (
            <div className="flex gap-2">
              <ButtonLink href={authHref("/login", "/dashboard/settings")}>{t("login")}</ButtonLink>
              <ButtonLink href={authHref("/signup", "/dashboard/settings")} variant="primary">
                {t("signup")}
              </ButtonLink>
            </div>
          )
        )
      }
    >
      {status === "in" && (
        <div className="flex items-center gap-3 px-6 py-4">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-base font-semibold text-brand-fg"
          >
            {user.name.trim().charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
            <p dir="ltr" className="truncate text-start text-xs text-fg-subtle">
              {user.email}
            </p>
          </div>
          <Link href="/delete-account" className="ms-auto shrink-0 text-sm text-fg-subtle hover:text-danger">
            {t("deleteLink")}
          </Link>
        </div>
      )}
    </SettingsSection>
  );
}
