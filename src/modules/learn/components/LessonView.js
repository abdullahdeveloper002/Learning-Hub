"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Check, Clock } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import ReportMistake from "@/modules/community/components/ReportMistake";
import { noteView } from "@/modules/community/lib/feedback";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import NotesCard from "@/modules/learn/components/NotesCard";
import Quiz from "@/modules/learn/components/Quiz";
import { lessonHref, lessonKey } from "@/modules/learn/data/paths";
import { setLessonDone, toggleSaved, useProgress, visitLesson } from "@/modules/learn/lib/progress";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonLink } from "@/shared/components/ui/button";
import { TEXT } from "@/modules/learn/lib/inset";

// One topic (inside CourseShell), read from top to bottom: the explanation,
// the code to try, then the quiz. The page (a server component) looks the lesson
// up and draws its text, which arrives as `children`.
export default function LessonView({
  courseId,
  courseName,
  lessonId,
  title,
  minutes,
  section,
  index,
  total,
  previous,
  next,
  code,
  kind,
  questions,
  children,
}) {
  const t = useTranslations("lesson");
  const common = useTranslations("common");
  const router = useRouter();
  const saves = useTranslations("saved");
  const { done, saved } = useProgress();
  const key = lessonKey(courseId, lessonId);
  const isSaved = saved.includes(key);
  const completed = Boolean(done[key]);

  useEffect(() => {
    visitLesson(key);
    noteView(key);
  }, [key]);

  function completeAndContinue() {
    setLessonDone(key, true);
    router.push(next ? lessonHref(courseId, next.id) : "/dashboard");
  }

  return (
    // The lesson column always reads left to right: its text is English.
    <article dir="ltr" className="flex min-w-0 flex-col gap-8">
      <header className={`border-b border-border pb-5 ${TEXT}`}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-subtle">
          <span>
            <span className="hidden sm:inline">{section} · </span>
            {t("lessonOf", { number: index + 1, total })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {common("minutes", { count: minutes })}
          </span>
          <button
            type="button"
            onClick={() => toggleSaved(key)}
            aria-pressed={isSaved}
            className={`inline-flex items-center gap-1.5 rounded-md py-1 text-sm transition-colors ${
              isSaved ? "text-brand-fg" : "text-fg-subtle hover:text-foreground"
            }`}
          >
            <Bookmark className={`size-3.5 ${isSaved ? "fill-current" : ""}`} />
            {isSaved ? saves("saved") : saves("save")}
          </button>
          {completed && (
            <Badge tone="brand">
              <Check className="size-3" />
              {t("completed")}
            </Badge>
          )}
        </p>
        <h1 dir="auto" className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
      </header>

      {children}

      {/* key: each lesson starts with its own code and fresh answers. */}
      {kind && <CodeEditor key={`code-${key}`} initialCode={code} kind={kind} />}

      <Quiz key={`quiz-${key}`} questions={questions} lessonKey={key} />

      <NotesCard key={`notes-${key}`} lessonKey={key} />

      <div className={`flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 ${TEXT}`}>
        {previous ? (
          <Link
            href={lessonHref(courseId, previous.id)}
            className="min-w-0 rounded-(--radius-control) text-fg-muted hover:text-foreground"
          >
            <span className="block text-xs text-fg-subtle">{t("previous")}</span>
            <span className="block truncate text-sm font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}

        <div className="ms-auto flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
          <p className="hidden text-end sm:block">
            <span className="block text-xs text-fg-subtle">{next ? t("upNext") : t("lastLesson")}</span>
            <span className="block text-sm font-medium text-fg-muted">{next ? next.title : courseName}</span>
          </p>
          {completed ? (
            <>
              <Button onClick={() => setLessonDone(key, false)}>{t("markNotDone")}</Button>
              <ButtonLink variant="primary" href={next ? lessonHref(courseId, next.id) : "/dashboard"}>
                {next ? t("nextLesson") : t("backToDashboard")}
              </ButtonLink>
            </>
          ) : (
            <Button variant="primary" onClick={completeAndContinue}>
              {t("continue")}
            </Button>
          )}
        </div>
      </div>

      <div dir="auto" className={`flex flex-col ${TEXT}`}>
        <ReportMistake key={`report-${key}`} lessonKey={key} />
      </div>
    </article>
  );
}
