"use client";

import Link from "next/link";
import { Check, ChevronRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { challengeHref } from "@/modules/learn/data/paths";
import { useProgress } from "@/modules/learn/lib/progress";
import { Button, IconButton } from "@/shared/components/ui/button";
import { useModalDialog } from "@/shared/hooks/useModalDialog";

// On top of a challenge: its course, that course's challenges as numbered
// steps, and the button for the list of every challenge.
export default function ChallengeNav({ challenges, openId }) {
  const t = useTranslations("challenges");
  const { courses } = useCatalog();
  const { challenges: solved } = useProgress();
  const [listOpen, setListOpen] = useState(false);
  const courseId = challenges.find((item) => item.id === openId).course;
  const steps = challenges.filter((item) => item.course === courseId);

  return (
    <div className="flex flex-col gap-3 border-b border-border pb-4">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <CourseIcon id={courseId} className="size-4 text-brand-fg" />
          {courses.find((item) => item.id === courseId)?.name}
        </p>
        <Button variant="ghost" size="sm" onClick={() => setListOpen(true)} aria-haspopup="dialog" className="-me-2">
          {t("all")}
          <ChevronRight className="rtl:rotate-180" />
        </Button>
      </div>

      <nav aria-label={t("title")}>
        <ol className="flex gap-1.5">
          {steps.map((item, i) => {
            const open = item.id === openId;
            const isSolved = Boolean(solved[item.id]);
            return (
              <li key={item.id} className="min-w-0 flex-1">
                <Link
                  href={challengeHref(item.id)}
                  aria-current={open ? "page" : undefined}
                  aria-label={isSolved ? `${item.title}, ${t("solved")}` : item.title}
                  data-tip={item.title}
                  className={`flex h-(--h-sm) items-center justify-center rounded-(--radius-control) text-sm font-medium tabular-nums transition-colors ${
                    open ? "bg-brand text-brand-contrast" : isSolved ? "bg-brand-soft text-brand-fg" : "bg-muted text-fg-muted hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {isSolved ? <Check /> : i + 1}
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <ChallengeList challenges={challenges} openId={openId} open={listOpen} onClose={() => setListOpen(false)} />
    </div>
  );
}

// Every challenge, course by course, in a panel over the page.
function ChallengeList({ challenges, openId, open, onClose }) {
  const t = useTranslations("challenges");
  const common = useTranslations("common");
  const { courses } = useCatalog();
  const { challenges: solved, ready } = useProgress();
  const dialogRef = useModalDialog(open);
  const listRef = useRef(null);
  const done = challenges.filter((item) => solved[item.id]).length;

  // Start at the open challenge.
  useEffect(() => {
    if (open) listRef.current.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={t("all")}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      className="m-0 h-dvh max-h-none w-80 max-w-[85vw] border-e border-border bg-surface p-0 text-foreground backdrop:bg-black/40 motion-safe:animate-drawer-in dark:backdrop:bg-black/70"
    >
      <div className="flex h-full flex-col">
        <div className="shrink-0 border-b border-border px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-foreground">{t("title")}</h2>
            <IconButton label={common("close")} onClick={onClose} className="-me-2">
              <X />
            </IconButton>
          </div>
          <p className="mt-1 text-sm text-fg-muted">
            {done === challenges.length ? t("allSolved") : t("count", { done, total: challenges.length })}
          </p>
        </div>

        <nav ref={listRef} aria-label={t("all")} className="sidebar-scroll min-h-0 flex-1 overflow-y-auto px-3 pb-4">
          {courses
            .map((course) => ({ course, list: challenges.filter((item) => item.course === course.id) }))
            .filter(({ list }) => list.length)
            .map(({ course, list }) => (
              <section key={course.id} aria-label={course.name}>
                <div className="sticky top-0 z-10 flex items-center gap-2.5 bg-surface px-2 pb-2 pt-4 text-sm font-semibold text-foreground">
                  <CourseIcon id={course.id} className="size-4 text-brand-fg" />
                  {course.name}
                  <span className="ms-auto text-xs font-normal text-fg-subtle tabular-nums">
                    {ready && `${list.filter((item) => solved[item.id]).length}/${list.length}`}
                  </span>
                </div>
                <ol className="flex flex-col gap-0.5">
                  {list.map((item, index) => {
                    const current = item.id === openId;
                    const isSolved = Boolean(solved[item.id]);
                    return (
                      <li key={item.id}>
                        <Link
                          href={challengeHref(item.id)}
                          onClick={onClose}
                          aria-current={current ? "page" : undefined}
                          className={`flex items-center gap-3 rounded-(--radius-control) px-2 py-2 text-sm transition-colors pointer-coarse:py-3 ${
                            current ? "bg-brand-soft font-medium text-brand-fg" : "text-fg-muted hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`flex size-5 shrink-0 items-center justify-center rounded-full text-xs tabular-nums ${
                              isSolved ? "bg-brand text-brand-contrast" : current ? "" : "text-fg-subtle"
                            }`}
                          >
                            {isSolved ? <Check className="size-3" /> : index + 1}
                          </span>
                          <span dir="ltr" className="min-w-0 flex-1 truncate rtl:text-right">
                            {item.title}
                          </span>
                          {isSolved && <span className="sr-only">{t("solved")}</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
        </nav>
      </div>
    </dialog>
  );
}
