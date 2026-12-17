"use client";

import Link from "next/link";
import { LogIn, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useAccount } from "@/modules/account/lib/account";
import { authHref } from "@/modules/account/lib/return-path";
import { useLogOut } from "@/modules/account/lib/useLogOut";

const ROW =
  "flex items-center rounded-md text-sm text-fg-muted transition-colors hover:bg-muted hover:text-foreground [&_svg]:text-fg-subtle hover:[&_svg]:text-foreground";

// The account at the bottom of the sidebar. Logged in: a Log out button. Logged out: a "Log in" link.
// `collapsed` is the narrow rail of icons.
export default function SidebarAccount({ collapsed = false, onNavigate, bordered = true }) {
  const t = useTranslations("nav");
  const account = useTranslations("account");
  const { status } = useAccount();
  const pathname = usePathname();
  const logOut = useLogOut();
  const wrap = `${bordered ? "border-t border-border py-3" : "pb-3"} ${
    collapsed ? "flex flex-col items-center gap-1" : "flex flex-col gap-1 px-3"
  }`;

  if (status === "out") {
    return (
      <div className={wrap}>
        <Link
          href={authHref("/login", pathname)}
          onClick={onNavigate}
          aria-label={collapsed ? t("login") : undefined}
          data-tip={collapsed ? t("login") : undefined}
          className={`${ROW} ${collapsed ? "size-9 justify-center" : "h-9 w-full gap-2.5 px-2.5"}`}
        >
          <LogIn className="size-[1.0625rem]" />
          {!collapsed && t("login")}
        </Link>
      </div>
    );
  }
  if (status !== "in") return null;

  const logout = () => {
    onNavigate?.();
    logOut();
  };

  return (
    <div className={wrap}>
      <button
        type="button"
        onClick={logout}
        aria-label={collapsed ? account("logout") : undefined}
        data-tip={collapsed ? account("logout") : undefined}
        className={`${ROW} ${collapsed ? "size-9 justify-center" : "h-9 w-full gap-2.5 px-2.5 text-start"}`}
      >
        <LogOut className="size-[1.0625rem]" />
        {!collapsed && account("logout")}
      </button>
    </div>
  );
}
