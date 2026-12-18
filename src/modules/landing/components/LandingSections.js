import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Fragment } from "react";
import { ArrowRight, Check, CircleHelp, Flame, Play, SquareTerminal, TrendingUp } from "lucide-react";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { COURSES } from "@/modules/learn/data/courses";
import { courseHref } from "@/modules/learn/data/paths";
import Logo from "@/shared/components/Logo";
import RingBackdrop from "@/shared/components/RingBackdrop";
import { ButtonLink } from "@/shared/components/ui/button";

// The parts of the home page below the hero. Everything listed here is
// something the app really does today.

// The words are in messages/*.json ("landing": step1Title, f1Text ...).
const STEPS = [1, 2, 3];

// The course cards stand four in a row on a wide screen, and never in more than
// two rows: a new course does not make the page longer. The rest are behind a link.
const COURSES_SHOWN = 8;

const FEATURES = [
  { icon: SquareTerminal, key: "f1" },
  { icon: Play, key: "f2" },
  { icon: CircleHelp, key: "f3" },
  { icon: TrendingUp, key: "f4" },
  { icon: Flame, key: "f5" },
  { icon: Check, key: "f6" },
];

function SectionIntro({ eyebrow, title, text }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="inline-flex rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg-muted">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-pretty text-fg-muted">{text}</p>}
    </div>
  );
}

export async function Courses() {
  const t = await getTranslations("landing");
  const shown = COURSES.slice(0, COURSES_SHOWN);

  return (
    <section id="courses" className="scroll-mt-20 border-y border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionIntro
          eyebrow={t("coursesLabel")}
          title={t("coursesTitle")}
          text={t("coursesText")}
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((course, i) => (
            <li key={course.id} className="reveal" style={{ "--reveal-i": i }}>
              <Link
                href={courseHref(course.id)}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-brand"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-brand-soft text-brand-fg ring-1 ring-inset ring-brand/15">
                  <CourseIcon id={course.id} className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{course.name}</h3>
                <p className="mt-2 text-sm text-pretty text-fg-muted">{course.description}</p>
                <span className="mt-auto flex items-center justify-between pt-6 text-sm">
                  <span className="text-fg-subtle">{t("lessonsCount", { count: course.lessons.length })}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-brand-fg">
                    {t("start")}
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {COURSES.length > shown.length && (
          <p className="reveal mt-8 text-center">
            <ButtonLink href="/dashboard">
              {t("allCourses", { count: COURSES.length })}
              <ArrowRight className="rtl:rotate-180" />
            </ButtonLink>
          </p>
        )}
      </div>
    </section>
  );
}

export async function HowItWorks() {
  const t = await getTranslations("landing");

  return (
    <section id="how-it-works" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionIntro eyebrow={t("howLabel")} title={t("howTitle")} />
      <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
        {/* One line through the center of every number circle (wide screens).
            It runs from the middle of the first column to the middle of the
            last; the circles sit on top of it. */}
        <span
          aria-hidden="true"
          className="reveal-line absolute start-[16.6%] end-[16.6%] top-6 hidden h-px bg-border-strong md:block"
        />
        {STEPS.map((step, i) => (
          <li
            key={step}
            className="reveal relative flex flex-col items-center text-center"
            style={{ "--reveal-i": i }}
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-brand font-semibold text-brand-contrast ring-4 ring-brand-soft">
              {i + 1}
            </span>
            <h3 className="mt-5 font-semibold text-foreground">{t(`step${step}Title`)}</h3>
            <p className="mt-2 max-w-xs text-sm text-pretty text-fg-muted">{t(`step${step}Text`)}</p>
            {/* On phones the steps stack, so the connector is a short line down. */}
            {i < STEPS.length - 1 && (
              <span aria-hidden="true" className="mt-6 h-8 w-px bg-border-strong md:hidden" />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export async function Features() {
  const t = await getTranslations("landing");

  return (
    <section id="features" className="scroll-mt-20 border-t border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionIntro
          eyebrow={t("featuresLabel")}
          title={t("featuresTitle")}
          text={t("featuresText")}
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, key }, i) => (
            <li key={key} className="group bg-surface p-6 transition-colors hover:bg-muted/50 sm:p-7">
              {/* The card itself stays put; what is inside it eases in, one card after another along a row. */}
              <div className="reveal" style={{ "--reveal-i": i % 3 }}>
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand-fg ring-1 ring-inset ring-brand/15 [&_svg]:size-[1.125rem]">
                  <Icon />
                </span>
                <h3 className="mt-4 font-semibold text-foreground">{t(`${key}Title`)}</h3>
                <p className="mt-2 text-sm text-pretty text-fg-muted">{t(`${key}Text`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function FinalCta() {
  const t = await getTranslations("landing");
  const common = await getTranslations("common");

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      {/* Plain card in the page's own colours (white in light, dark surface in dark), with the brand colour only on the button */}
      <div className="reveal relative isolate overflow-hidden rounded-xl border border-border bg-surface px-6 py-16 text-center shadow-sm sm:px-12 sm:py-20">
        <RingBackdrop className="-z-10 top-1/2" />
        <div>
          <p className="inline-flex items-center gap-2 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-fg-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
            {t("ready")}
          </p>
          {/* Two lines, like the hero: the action first, the promise softer. */}
          <h2 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl">
            {t("ctaLine1")}{" "}
            <span className="block text-fg-muted">{t("ctaLine2")}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-fg-muted">
            {t("ctaText")}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/dashboard" variant="primary" size="xl" className="group">
              {common("startLearning")}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/dashboard/playground" size="xl">
              {common("openPlayground")}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function LandingFooter() {
  const t = await getTranslations("landing");
  // The header already jumps to the parts of this page; down here are the other pages.
  const links = [
    { href: "/dashboard", label: t("dashboard") },
    { href: "/about", label: t("about") },
    { href: "/faq", label: t("faq") },
    { href: "/contact", label: t("contact") },
    { href: "/privacy", label: t("privacy") },
  ];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-fg-subtle sm:flex-row sm:px-8">
        <div className="flex items-center gap-1">
          <Logo />
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span>{t("copyright", { year: new Date().getFullYear() })}</span>
        </div>
        {/* A dot between neighbours; the links stay a plain row. On a phone the
            row wraps, and a dot would be left hanging at the end of a line, so
            space alone separates the links there. */}
        <nav aria-label={t("footer")} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:gap-x-3">
          {links.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 && (
                <span aria-hidden="true" className="hidden select-none sm:inline">
                  ·
                </span>
              )}
              <Link href={link.href} className="rounded-sm py-2 transition-colors hover:text-foreground">
                {link.label}
              </Link>
            </Fragment>
          ))}
        </nav>
      </div>
    </footer>
  );
}
