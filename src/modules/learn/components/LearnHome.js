"use client";

import Link from "next/link";
import { ArrowRight, Check, LayoutGrid, List } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { saveLayout } from "@/modules/dashboard/lib/layout";
import StatCard, { StatGrid } from "@/modules/dashboard/components/StatCard";
import ContinueLink from "@/modules/learn/components/ContinueLink";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import LessonSearch from "@/modules/learn/components/LessonSearch";
import ProgressBar from "@/modules/learn/components/ProgressBar";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { courseStats, resumeHref, streak, useProgress } from "@/modules/learn/lib/progress";
import { Container, IconTile, PageHeader } from "@/shared/components/ui/layout";
import SegmentedControl from "@/shared/components/ui/segmented";

// The "Start here" row is switched off for now. Set this to true to show it again.
const SHOW_START_HERE = false;

// The order a beginner should take the courses in.
const PATH = ["html", "css", "tailwind", "javascript", "typescript", "react", "nodejs", "python", "sql", "dsa", "git"];

const LAYOUTS = [
  { value: "cards", key: "cards", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", key: "list", icon: <List />, iconOnly: true },
];

// The dashboard: your numbers and the courses, as cards or as a list. Where to
// carry on is behind the bell in the header.
export default function LearnHome({ initialLayout = "cards" }) {
  const t = useTranslations("home");
  const { courses, lessonCount } = useCatalog();
  const progress = useProgress();
  const [layout, setLayout] = useState(initialLayout);

  const stats = courses.map((course) => ({
    course,
    href: resumeHref(course, progress),
    ...courseStats(course, progress.done),
  }));
  const finished = stats.reduce((total, item) => total + item.finished, 0);
  const started = stats.filter((item) => item.finished > 0).length;
  const days = streak(progress.days);
  const value = (n) => (progress.ready ? n : "–");

  function changeLayout(next) {
    setLayout(next);
    saveLayout(next);
  }

  return (
    <>
      {/* On wide screens the sidebar has this button. */}
      <PageHeader title={t("welcome")} actions={progress.ready && <ContinueLink variant="primary" className="lg:hidden" />} />

      <Container className="flex flex-col gap-6 py-6">
        <StatGrid>
          <StatCard
            label={t("lessonsCompleted")}
            value={value(finished)}
            bar={<ProgressBar percent={(finished / lessonCount) * 100} label={t("lessonsCompletedLabel", { done: finished, total: lessonCount })} />}
            hint={t("ofLessons", { count: lessonCount })}
          />
          <StatCard
            label={t("coursesStarted")}
            value={value(started)}
            bar={<ProgressBar percent={(started / courses.length) * 100} label={t("coursesStartedLabel", { done: started, total: courses.length })} />}
            hint={t("ofCourses", { count: courses.length })}
          />
          <StatCard
            label={t("dayStreak")}
            value={value(days)}
            // A week fills the bar.
            bar={<ProgressBar percent={(Math.min(days, 7) / 7) * 100} label={t("daysInRow", { count: days })} />}
            hint={days ? t("streakKeep") : t("streakStart")}
          />
        </StatGrid>

        {/* Switched off: see SHOW_START_HERE at the top of this file. */}
        {SHOW_START_HERE && <StartHere items={stats} ready={progress.ready} />}

        <section aria-labelledby="courses-title" className="@container">
          {/* `relative`: on phones the search results are as wide as this row. */}
          <div className="relative mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 id="courses-title" className="text-base font-semibold text-foreground">
              {t("courses")}
            </h2>
            {/* Too narrow for all three: these two move to their own line. */}
            <div className="flex min-w-[min(16rem,100%)] flex-1 items-center justify-end gap-2">
              <LessonSearch />
              <SegmentedControl
                label={t("courseLayout")}
                options={LAYOUTS.map((option) => ({ ...option, label: t(option.key) }))}
                value={layout}
                onChange={changeLayout}
              />
            </div>
          </div>

          {layout === "list" ? <CourseList items={stats} /> : <CourseCards items={stats} />}
        </section>
      </Container>
    </>
  );
}

// "Start here": the courses in the order to take them, with the next one marked.
function StartHere({ items, ready }) {
  const t = useTranslations("home");
  const common = useTranslations("common");
  const steps = PATH.map((id) => items.find((item) => item.course.id === id)).filter(Boolean);
  const current = ready ? steps.findIndex((step) => step.finished < step.total) : -1;

  return (
    <section aria-labelledby="path-title">
      <h2 id="path-title" className="text-base font-semibold text-foreground">
        {t("pathTitle")}
      </h2>
      <p className="mb-3 mt-0.5 text-sm text-fg-muted">{t("pathIntro")}</p>
      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {steps.map(({ course, href, finished, total, percent }, index) => {
          const complete = finished === total;
          return (
            <li key={course.id}>
              <Link
                href={href}
                className={`flex items-center gap-3 rounded-lg border bg-surface px-4 py-3 transition-colors hover:border-brand ${
                  index === current ? "border-brand" : "border-border"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    complete ? "bg-brand text-brand-contrast" : "bg-brand-soft text-brand-fg"
                  }`}
                >
                  {complete ? <Check className="size-4" /> : index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-fg-subtle">{t("step", { n: index + 1 })}</span>
                  <span className="block truncate text-sm font-semibold text-foreground">{course.name}</span>
                </span>
                {ready && (
                  <span className="shrink-0 text-xs font-medium text-brand-fg">
                    {complete ? t("done") : index === current ? t("next") : <span className="text-fg-subtle">{common("percentComplete", { percent })}</span>}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// "Start", "Continue" or "Review", with the arrow that nudges on hover.
function CourseAction({ done, total }) {
  const t = useTranslations("home");

  return (
    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-brand-fg">
      {done === 0 ? t("start") : done === total ? t("review") : t("continue")}
      <ArrowRight className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
    </span>
  );
}

function CourseCards({ items }) {
  const t = useTranslations("home");
  const common = useTranslations("common");

  return (
    // The number of columns follows the room this list has (not the window, the
    // sidebar takes some): 1 to 4 across.
    <ul className="grid grid-cols-1 gap-3 @xl:grid-cols-2 @4xl:grid-cols-3 @min-[76rem]:grid-cols-4">
      {items.map(({ course, href, finished, total, percent }) => (
        <li key={course.id}>
          <Link
            href={href}
            className="group flex h-full flex-col gap-4 rounded-lg border border-border bg-surface p-5 transition-colors hover:border-brand"
          >
            <span className="flex items-center gap-3">
              <IconTile size="md">
                <CourseIcon id={course.id} />
              </IconTile>
              <span className="min-w-0">
                <span className="block text-base font-semibold text-foreground">{course.name}</span>
                <span className="block text-sm text-fg-muted">{course.tagline}</span>
              </span>
            </span>
            <ProgressBar percent={percent} label={common("percentComplete", { percent })} className="mt-auto" />
            <span className="flex items-center justify-between text-xs text-fg-subtle">
              <span>{t("lessonsOf", { done: finished, total })}</span>
              <CourseAction done={finished} total={total} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// One course per row. The progress column needs room, so phones leave it out.
function CourseList({ items }) {
  const t = useTranslations("home");
  const common = useTranslations("common");

  return (
    <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
      {items.map(({ course, href, finished, total, percent }) => (
        <li key={course.id}>
          <Link
            href={href}
            className="group flex items-center gap-3 px-5 py-4 transition-colors hover:bg-muted focus-visible:-outline-offset-2"
          >
            <IconTile size="md">
              <CourseIcon id={course.id} />
            </IconTile>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-semibold text-foreground">{course.name}</span>
              <span className="block text-sm text-fg-muted">{course.tagline}</span>
            </span>
            <div className="hidden w-56 shrink-0 flex-col gap-1.5 text-xs text-fg-subtle md:flex">
              <ProgressBar percent={percent} label={common("percentComplete", { percent })} />
              <span>{t("lessonsOf", { done: finished, total })}</span>
            </div>
            <span className="flex w-20 shrink-0 justify-end">
              <CourseAction done={finished} total={total} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
