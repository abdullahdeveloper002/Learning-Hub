"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { deleteAccount, useAccount } from "@/modules/account/lib/account";
import { Button, ButtonLink } from "@/shared/components/ui/button";

const INPUT =
  "h-(--h-md) w-full rounded-(--radius-control) border border-border bg-surface px-3 text-base text-foreground placeholder:text-fg-faint hover:border-border-strong focus:border-brand focus:outline-none sm:text-sm";

// The page where an account is deleted (the same page is the web address Google
// Play asks for). Logged out: a link to log in. Logged in: the password, then delete.
export default function DeleteAccount() {
  const t = useTranslations("account");
  const { status, user } = useAccount();
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const proof = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setError(null);
    const result = await deleteAccount(proof);
    setPending(false);
    if (result.error) setError(result.error);
    else setDone(true);
  }

  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-6 sm:p-8">
      <h1 className="text-xl font-semibold tracking-tight text-foreground">{t("deleteTitle")}</h1>

      {done ? (
        <p role="status" className="mt-3 text-sm text-fg-muted">
          {t("deleted")}
        </p>
      ) : status === "in" ? (
        <>
          <p className="mt-1.5 text-sm text-fg-muted">{t("deleteText")}</p>
          <p dir="ltr" className="mt-3 truncate text-start text-sm font-medium text-foreground">
            {user.email}
          </p>
          <form onSubmit={submit} className="mt-4 flex flex-col gap-4" noValidate>
            {/* An account made with Google has no password: its email is typed instead. */}
            {user.hasPassword ? (
              <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
                {t("password")}
                <input name="password" type="password" autoComplete="current-password" required className={INPUT} dir="ltr" />
                <span className="text-xs font-normal text-fg-subtle">{t("deleteConfirm")}</span>
              </label>
            ) : (
              <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
                {t("email")}
                <input name="email" type="email" inputMode="email" autoComplete="off" required className={INPUT} dir="ltr" />
                <span className="text-xs font-normal text-fg-subtle">{t("deleteConfirmEmail")}</span>
              </label>
            )}
            {error && (
              <p role="alert" className="rounded-(--radius-control) border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
                {t(`errors.${error}`)}
              </p>
            )}
            <Button type="submit" variant="destructive" size="lg" disabled={pending}>
              {pending ? t("working") : t("deleteButton")}
            </Button>
          </form>
        </>
      ) : status === "out" ? (
        <>
          <p className="mt-1.5 text-sm text-fg-muted">{t("deleteLogin")}</p>
          <ButtonLink href="/login" variant="primary" size="lg" className="mt-5 w-full">
            {t("login")}
          </ButtonLink>
        </>
      ) : null}

      <p className="mt-5 text-center text-sm">
        <Link href="/privacy" className="text-fg-muted hover:text-foreground">
          {t("privacy")}
        </Link>
      </p>
    </div>
  );
}
