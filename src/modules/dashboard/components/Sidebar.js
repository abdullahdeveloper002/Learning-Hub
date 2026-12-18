"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Award,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  House,
  LayoutGrid,
  Bookmark,
  Medal,
  Play,
  Repeat,
  Settings,
  ShieldCheck,
  SquareTerminal,
  Trophy,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { useContinue } from "@/modules/learn/components/ContinueLink";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import ProgressBar from "@/modules/learn/components/ProgressBar";
import Topics from "@/modules/learn/components/Topics";
import { courseHref, parseCoursePath } from "@/modules/learn/data/paths";
import { courseStats, resumeHref, useProgress } from "@/modules/learn/lib/progress";
import SidebarAccount from "@/modules/account/components/SidebarAccount";
import { useAccount } from "@/modules/account/lib/account";
import Logo from "@/shared/components/Logo";
import { IconButton, buttonStyles } from "@/shared/components/ui/button";
import { IconTile } from "@/shared/components/ui/layout";

// The main pages, listed under their `section` heading. Courses are added from
// the course list, so a new course shows up here by itself.
const navFor = (courses, t) => [
  { section: "learn", label: t("dashboard"), href: "/dashboard", icon: LayoutGrid, matches: (p) => p === "/dashboard" },
  { section: "learn", label: t("playground"), href: "/dashboard/playground", icon: SquareTerminal },
  { section: "learn", label: t("challenges"), href: "/dashboard/challenges", icon: Trophy, loginOnly: true },
  { section: "learn", label: t("practice"), href: "/dashboard/practice", icon: Repeat, loginOnly: true },
  { section: "learn", label: t("leaderboard"), href: "/dashboard/leaderboard", icon: Medal, loginOnly: true },
  ...courses.map((course) => ({
    section: "courses",
    label: course.name,
    href: courseHref(course.id),
    icon: (props) => <CourseIcon id={course.id} {...props} />,
    course,
  })),
  { section: "more", label: t("saved"), href: "/dashboard/saved", icon: Bookmark },
  { section: "more", label: t("settings"), href: "/dashboard/settings", icon: Settings },
  { section: "more", label: t("admin"), href: "/dashboard/admin", icon: ShieldCheck, adminOnly: true },
];

const SECTIONS = ["learn", "courses", "more"];

function isActive(item, pathname) {
  return item.matches ? item.matches(pathname) : pathname.startsWith(item.href);
}

// Every row in the sidebar has the same shape: a 36px row, plain icon, label.
// The row clips its own text, so labels don't spill out while the sidebar is
// sliding open.
const ROW =
  "group flex h-9 w-full items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-md px-2.5 text-start text-sm transition-colors";

// The same row when the sidebar is collapsed: just the icon in a square.
const RAIL_ROW = "group relative flex size-9 items-center justify-center rounded-md transition-colors";

// The page you're on is the green tint; the others are quiet until hovered.
function toneFor(active) {
  return active
    ? "bg-brand-soft font-medium text-brand-fg"
    : "text-fg-muted hover:bg-muted hover:text-foreground [&_svg]:text-fg-subtle hover:[&_svg]:text-foreground";
}

// The name that pops out beside an icon when the sidebar is collapsed (on
// hover or keyboard focus). The row itself carries the name for screen readers.
function RailTip({ children }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute start-full top-1/2 z-10 ms-2.5 -translate-y-1/2 whitespace-nowrap rounded-md border border-border-strong bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-lg shadow-black/10 transition-opacity delay-100 group-hover:opacity-100 group-focus-visible:opacity-100 dark:shadow-black/40"
    >
      {children}
    </span>
  );
}

// The sidebar has two views. The main menu: "Continue learning", the pages and
// courses, and a link to the home page at the bottom. And, while you're in a
// course, that course alone: its progress and topics, with a way back to the menu.
//
// On wide screens it can be collapsed to a narrow rail of icons
// (`collapsed` + `onToggleCollapse`); each icon then shows its name on hover,
// and clicking a course opens the sidebar again to show its topics.
// Also used inside the phone navigation drawer (`onClose` shows the X), which
// is never collapsed.
export default function Sidebar({ pathname, onNavigate, onClose, collapsed = false, onToggleCollapse }) {
  const t = useTranslations("nav");
  const common = useTranslations("common");
  const settings = useTranslations("settings");
  const { courses } = useCatalog();
  // Kept between renders, so the course icons aren't remounted each time.
  const { status, user } = useAccount();
  const admin = Boolean(user?.admin);
  // Challenges, Practice and the Leaderboard are for people who are logged in;
  // Admin is for the site owner.
  const all = useMemo(() => navFor(courses, t), [courses, t]);
  const nav = useMemo(
    () => all.filter((item) => (!item.loginOnly || status === "in") && (!item.adminOnly || admin)),
    [all, status, admin],
  );
  const progress = useProgress();
  const { href: continueHref, label: continueLabel } = useContinue();
  const { course, lessonId } = parseCoursePath(pathname, courses);
  // "Back to menu" shows the main menu without leaving the lesson. Moving to
  // another page brings the course's topics back.
  const [view, setView] = useState({ pathname, menu: false });
  if (view.pathname !== pathname) setView({ pathname, menu: false });
  const showMenu = (menu) => setView({ pathname, menu });
  const inCourse = Boolean(course) && !collapsed && !view.menu;
  const scrollRef = useRef(null);

  // Keep the open topic (or page) in sight, without moving the page itself.
  useEffect(() => {
    const box = scrollRef.current;
    const link = box?.querySelector("[aria-current=page]");
    if (!link) return;
    const outer = box.getBoundingClientRect();
    const inner = link.getBoundingClientRect();
    if (inner.top < outer.top || inner.bottom > outer.bottom) box.scrollTop += inner.top - outer.top - outer.height / 2;
  }, [pathname, inCourse, status]); // `status`: the account row makes the list shorter

  const header = (
    // Same height as the page header, so the two line up.
    <div
      className={`flex h-14 shrink-0 items-center gap-2 overflow-hidden border-b border-border ${
        collapsed ? "justify-center" : "justify-between ps-5 pe-3"
      }`}
    >
      {!collapsed && <Logo href="/dashboard" onClick={onNavigate} />}
      {onToggleCollapse && (
        <IconButton
          label={collapsed ? t("expandSidebar") : t("collapseSidebar")}
          aria-expanded={!collapsed}
          aria-controls="dashboard-sidebar"
          onClick={onToggleCollapse}
          className="size-8"
        >
          {collapsed ? <ChevronsRight className="size-4 rtl:rotate-180" /> : <ChevronsLeft className="size-4 rtl:rotate-180" />}
        </IconButton>
      )}
      {onClose && (
        <IconButton label={t("closeNavigation")} onClick={onClose} className="size-8">
          <X />
        </IconButton>
      )}
    </div>
  );

  if (inCourse) {
    const stats = courseStats(course, progress.done);

    return (
      <div className="flex h-full flex-col">
        {header}

        <div className="shrink-0 border-b border-border px-3 pb-4 pt-2">
          <button
            type="button"
            onClick={() => showMenu(true)}
            className={`${ROW} text-fg-muted hover:bg-muted hover:text-foreground`}
          >
            <ArrowLeft className="size-[1.0625rem] rtl:rotate-180" />
            {t("backToMenu")}
          </button>
          <div className="mt-2 flex items-center gap-3 px-2.5">
            <IconTile>
              <CourseIcon id={course.id} />
            </IconTile>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{course.name}</p>
              <p className="truncate text-xs text-fg-subtle">
                {t("completedOf", { finished: stats.finished, total: stats.total })}
              </p>
            </div>
          </div>
          <ProgressBar percent={stats.percent} label={common("percentComplete", { percent: stats.percent })} className="mt-3" />
          {progress.ready && stats.finished === stats.total && (
            <Link href="/dashboard/settings#progress" onClick={onNavigate} className={buttonStyles({ size: "sm", className: "mt-4 w-full" })}>
              <Award />
              {settings("certificate.button")}
            </Link>
          )}
        </div>

        <nav
          // A new course starts at the top of its own list.
          key={course.id}
          ref={scrollRef}
          aria-label={t("topics", { course: course.name })}
          className="sidebar-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-3"
        >
          {/* The minimum width stops titles re-wrapping while the sidebar slides open. */}
          <div className="min-w-48">
            <Topics course={course} current={lessonId} onSelect={onNavigate} />
          </div>
        </nav>

        <SidebarAccount onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {header}

      {/* The one main action, in the same place on every page */}
      <div className={`shrink-0 pt-4 ${collapsed ? "flex justify-center" : "border-b border-border px-3 pb-4"}`}>
        {collapsed ? (
          <Link
            href={continueHref}
            aria-label={continueLabel}
            className={`${RAIL_ROW} bg-brand text-brand-contrast shadow-xs hover:bg-brand-hover`}
          >
            <Play className="size-4" />
            <RailTip>{continueLabel}</RailTip>
          </Link>
        ) : (
          <Link
            href={continueHref}
            onClick={onNavigate}
            className={buttonStyles({ variant: "primary", size: "md", className: "w-full overflow-hidden" })}
          >
            <Play />
            {continueLabel}
          </Link>
        )}
      </div>

      {/* Collapsed: nothing to scroll, and the hover names must be free to
          stick out past the rail, so the box doesn't clip. */}
      <div
        ref={collapsed ? undefined : scrollRef}
        className={`flex min-h-0 flex-1 flex-col py-4 ${
          collapsed ? "items-center overflow-visible" : "sidebar-scroll overflow-y-auto overflow-x-hidden px-3"
        }`}
      >
        <nav aria-label={t("dashboard")} className={`flex flex-col ${collapsed ? "items-center gap-3" : "gap-4"}`}>
          {SECTIONS.map((section, index) => (
            <div key={section} className={collapsed ? "flex flex-col items-center gap-3" : undefined}>
              {/* Collapsed: a short line stands in for the section name. */}
              {collapsed ? (
                index > 0 && <span aria-hidden="true" className="h-px w-5 bg-border-strong" />
              ) : (
                <p className="truncate px-2.5 pb-1.5 text-[0.6875rem] font-medium uppercase tracking-wider text-fg-subtle">
                  {t(section)}
                </p>
              )}
              <ul className={`flex flex-col gap-0.5 ${collapsed ? "items-center" : ""}`}>
                {nav.filter((item) => item.section === section).map((item) => {
                  const active = isActive(item, pathname);
                  // A course opens straight at your topic. The one you're already in
                  // stays on the topic that's open.
                  const target = !item.course ? item.href : active ? pathname : resumeHref(item.course, progress);
                  // How far through a course you are, once you've started it.
                  const percent = item.course && progress.ready ? courseStats(item.course, progress.done).percent : 0;

                  return (
                    <li key={item.href}>
                      {collapsed ? (
                        <Link
                          href={target}
                          onClick={
                            item.course
                              ? () => {
                                  showMenu(false);
                                  onToggleCollapse?.();
                                }
                              : undefined
                          }
                          aria-label={percent ? t("courseProgress", { name: item.label, percent }) : item.label}
                          aria-current={active ? "page" : undefined}
                          className={`${RAIL_ROW} ${toneFor(active)}`}
                        >
                          <item.icon className="size-[1.0625rem]" />
                          <RailTip>
                            {item.label}
                            {percent > 0 && <span className="ms-1.5 text-brand-fg">{percent}%</span>}
                          </RailTip>
                        </Link>
                      ) : (
                        <Link
                          href={target}
                          // In the phone drawer a course keeps it open, so its topics can be picked.
                          onClick={item.course ? () => showMenu(false) : onNavigate}
                          aria-current={active ? "page" : undefined}
                          className={`${ROW} ${toneFor(active)}`}
                        >
                          <item.icon className="size-[1.0625rem]" />
                          {item.label}
                          {item.course && (
                            <span className="ms-auto flex items-center gap-2.5">
                              {percent > 0 && (
                                <span className="text-xs tabular-nums text-fg-subtle">
                                  {percent}%<span className="sr-only"> {t("complete")}</span>
                                </span>
                              )}
                              <ChevronRight className="size-4 shrink-0 rtl:rotate-180" />
                            </span>
                          )}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={`border-t border-border pb-1 pt-3 ${collapsed ? "flex justify-center" : "px-3"}`}>
        {collapsed ? (
          <Link href="/" aria-label={t("homePage")} className={`${RAIL_ROW} ${toneFor(false)}`}>
            <House className="size-[1.0625rem]" />
            <RailTip>{t("homePage")}</RailTip>
          </Link>
        ) : (
          <Link href="/" onClick={onNavigate} className={`${ROW} ${toneFor(false)}`}>
            <House className="size-[1.0625rem]" />
            {t("homePage")}
          </Link>
        )}
      </div>

      <SidebarAccount collapsed={collapsed} onNavigate={onNavigate} bordered={false} />
    </div>
  );
}
