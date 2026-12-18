"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import LanguageMenu from "@/i18n/LanguageMenu";
import AccountButton from "@/modules/account/components/AccountButton";
import ProgressSync from "@/modules/account/components/ProgressSync";
import { useAccount } from "@/modules/account/lib/account";
import NotificationBell from "@/modules/dashboard/components/NotificationBell";
import Sidebar from "@/modules/dashboard/components/Sidebar";
import { saveSidebarCollapsed } from "@/modules/dashboard/lib/sidebar";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { courseHref, lessonHref, parseCoursePath } from "@/modules/learn/data/paths";
import ThemeToggle from "@/modules/theme/components/ThemeToggle";
import { IconButton } from "@/shared/components/ui/button";
import { useModalDialog } from "@/shared/hooks/useModalDialog";

// Each page's name in the header (a key in messages/*.json "nav"), and the
// pages above it (the breadcrumb).
const PAGES = {
  "/dashboard": "dashboard",
  "/dashboard/playground": "playground",
  "/dashboard/challenges": "challenges",
  "/dashboard/practice": "practice",
  "/dashboard/leaderboard": "leaderboard",
  "/dashboard/admin": "admin",
  "/dashboard/saved": "saved",
  "/dashboard/settings": "settings",
};

function pageFor(pathname, courses, t, admin) {
  const HOME = { href: "/dashboard", title: t("dashboard") };
  // The admin page is "not found" for everyone but the site owner.
  const known = pathname === "/dashboard/admin" ? admin : true;
  if (PAGES[pathname] && known) return { title: t(PAGES[pathname]), parents: [] };
  // One challenge: /dashboard/challenges/<id>
  if (pathname.startsWith("/dashboard/challenges/")) {
    return { title: t("challenges"), parents: [HOME] };
  }
  const { course, lessonId } = parseCoursePath(pathname, courses);
  // The course's own address, which forwards to its first lesson.
  if (pathname === courseHref(course?.id)) return { title: course.name, parents: [HOME] };
  const lesson = course?.lessons.find((item) => item.id === lessonId);
  return lesson && pathname === lessonHref(course.id, lesson.id)
    ? { title: lesson.title, parents: [HOME, { href: courseHref(course.id), title: course.name }] }
    : { title: t("pageNotFound"), parents: [HOME] };
}

// The frame around every dashboard page: sidebar on the left (a slide-out
// menu on phones), and the header on top.
//
// On wide screens the sidebar can be collapsed to a rail of icons. The choice
// is remembered in a cookie, which the layout reads (`initialCollapsed`).
export default function DashboardShell({ initialCollapsed = false, children }) {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const { courses } = useCatalog();
  const admin = Boolean(useAccount().user?.admin);
  const [navOpen, setNavOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(initialCollapsed);

  function toggleCollapsed() {
    const next = !collapsed;
    setCollapsed(next);
    saveSidebarCollapsed(next);
  }

  return (
    // `dash` gives everything inside the dashboard's tighter shape (see globals.css).
    <div className="dash flex flex-1">
      <ProgressSync />
      {/* For the keyboard: the first Tab offers a way past the menu. */}
      <a
        href="#content"
        className="fixed start-3 top-2 z-50 -translate-y-20 rounded-(--radius-control) bg-brand px-4 py-2 text-sm font-medium text-brand-contrast focus:translate-y-0"
      >
        {t("skipToContent")}
      </a>
      {/* Desktop sidebar. Its width and the page's left padding slide together
          when it collapses. */}
      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 start-0 z-30 hidden border-e border-border bg-surface text-foreground motion-safe:transition-[width] motion-safe:duration-200 motion-safe:ease-out lg:block ${
          collapsed ? "w-14" : "w-60"
        }`}
      >
        <Sidebar pathname={pathname} collapsed={collapsed} onToggleCollapse={toggleCollapsed} />
      </aside>

      <div
        className={`flex min-w-0 flex-1 flex-col motion-safe:transition-[padding] motion-safe:duration-200 motion-safe:ease-out ${
          collapsed ? "lg:ps-14" : "lg:ps-60"
        }`}
      >
        <Header page={pageFor(pathname, courses, t, admin)} navOpen={navOpen} onOpenNav={() => setNavOpen(true)} />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      </div>

      <MobileNav open={navOpen} onClose={() => setNavOpen(false)}>
        <Sidebar pathname={pathname} onNavigate={() => setNavOpen(false)} onClose={() => setNavOpen(false)} />
      </MobileNav>
    </div>
  );
}

// The bar across the top: where you are, notifications and light/dark.
function Header({ page, navOpen, onOpenNav }) {
  const t = useTranslations("nav");

  return (
    // Same side padding as the page content (Container), so the edges line up.
    <header className="@container sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-surface/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Phones and tablets: the sidebar is hidden, so this opens it (with the app name). */}
      <IconButton label={t("openNavigation")} onClick={onOpenNav} aria-expanded={navOpen} className="-ms-1.5 lg:hidden">
        <Menu className="size-[1.125rem]" />
      </IconButton>

      <nav aria-label={t("breadcrumb")} className="min-w-0 flex-1">
        <ol className="flex min-w-0 items-center gap-2 text-sm">
          {page.parents.map((parent) => (
            <li key={parent.href} className="hidden items-center gap-2 sm:flex">
              <Link href={parent.href} className="rounded-sm text-fg-muted transition-colors hover:text-foreground">
                {parent.title}
              </Link>
              <Separator />
            </li>
          ))}
          <li aria-current="page" className="truncate text-sm font-semibold text-foreground">
            {page.title}
          </li>
        </ol>
      </nav>

      <NotificationBell />
      <LanguageMenu />
      {/* Settings has it too, so it makes room on a narrow phone or with big text. */}
      <div className="@max-[18.5rem]:hidden">
        <ThemeToggle />
      </div>
      {/* On a phone the menu has "Log in", and the page's name needs the room. */}
      <AccountButton loginClass="max-sm:hidden" />
    </header>
  );
}

function Separator() {
  return (
    <span aria-hidden="true" className="select-none text-fg-faint">
      /
    </span>
  );
}

// The phone navigation drawer, built on <dialog> so focus and Escape work for free.
function MobileNav({ open, onClose, children }) {
  const t = useTranslations("nav");
  const dialogRef = useModalDialog(open);

  return (
    <dialog
      ref={dialogRef}
      aria-label={t("navigation")}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      className="dash m-0 h-dvh max-h-none w-72 max-w-[85vw] border-e border-border bg-surface p-0 text-foreground backdrop:bg-black/40 motion-safe:animate-drawer-in dark:backdrop:bg-black/70"
    >
      {children}
    </dialog>
  );
}
