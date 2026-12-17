"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, LogOut, Settings } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { useAccount } from "@/modules/account/lib/account";
import { authHref } from "@/modules/account/lib/return-path";
import { useLogOut } from "@/modules/account/lib/useLogOut";
import { buttonStyles } from "@/shared/components/ui/button";
import { useDismiss } from "@/shared/hooks/useDismiss";

const ITEM =
  "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-start text-sm text-fg-muted transition-colors " +
  "hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none " +
  "[&_svg]:size-4 [&_svg]:text-fg-subtle";

// In a header: "Log in" for a guest, for someone logged in the first letter of
// the name; clicking it opens a menu (Dashboard, Settings, Log out). Nothing
// while it is not known yet. `loginClass` is for a header with no room for "Log in".
export default function AccountButton({ loginClass = "" }) {
  const t = useTranslations("nav");
  const account = useTranslations("account");
  const { status, user } = useAccount();
  const pathname = usePathname();
  const logOut = useLogOut();
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const buttonRef = useRef(null);
  useDismiss(boxRef, open, setOpen);

  // Opening puts the keyboard on the first item.
  useEffect(() => {
    if (open) boxRef.current?.querySelector("[role=menuitem]")?.focus({ preventScroll: true });
  }, [open]);

  if (status === "out") {
    return (
      <Link href={authHref("/login", pathname)} className={buttonStyles({ variant: "ghost", size: "sm", className: loginClass })}>
        {t("login")}
      </Link>
    );
  }
  if (status !== "in") return null;

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onKeyDown(event) {
    if (!open) return;
    if (event.key === "Escape") return close();
    if (event.key === "Tab") return setOpen(false);
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = [...boxRef.current.querySelectorAll("[role=menuitem]")];
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(items.indexOf(document.activeElement) + step + items.length) % items.length].focus();
  }

  return (
    <div ref={boxRef} onKeyDown={onKeyDown} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={user.name}
        // The tip would sit on top of the open menu, so it is off while the menu is open.
        data-tip={open ? undefined : user.name}
        onClick={() => setOpen((value) => !value)}
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand-fg transition-colors hover:bg-brand-soft/70"
      >
        {user.name.trim().charAt(0).toUpperCase()}
      </button>

      {open && (
        <div
          role="menu"
          aria-label={user.name}
          className="absolute end-0 top-full z-50 mt-2 w-60 rounded-lg border border-border bg-surface p-1.5 text-start shadow-lg shadow-black/10 dark:shadow-black/50"
        >
          <div className="border-b border-border px-2.5 pb-2.5 pt-1.5">
            <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
            <p className="truncate text-xs text-fg-subtle">{user.email}</p>
          </div>
          <div className="pt-1.5">
            <Link href="/dashboard" role="menuitem" onClick={() => setOpen(false)} className={ITEM}>
              <LayoutGrid />
              {t("dashboard")}
            </Link>
            <Link href="/dashboard/settings" role="menuitem" onClick={() => setOpen(false)} className={ITEM}>
              <Settings />
              {t("settings")}
            </Link>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                logOut();
              }}
              className={ITEM}
            >
              <LogOut />
              {account("logout")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
