"use client";

import Link from "next/link";
import { Bookmark, NotebookPen } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import ContinueLink from "@/modules/learn/components/ContinueLink";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { lessonHref } from "@/modules/learn/data/paths";
import { toggleSaved, useProgress } from "@/modules/learn/lib/progress";
import { IconButton } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Container, IconTile, PageHeader } from "@/shared/components/ui/layout";

// Saved lessons, and every lesson you wrote a note on.
export default function SavedView() {
  const t = useTranslations("saved");
  const { courses } = useCatalog();
  const { saved, notes, ready } = useProgress();

  // "html/lists" -> the course and the lesson, if they still exist.
  const find = (key) => {
    const [courseId, lessonId] = key.split("/");
    const course = courses.find((item) => item.id === courseId);
    const lesson = course?.lessons.find((item) => item.id === lessonId);
    return lesson ? { key, course, lesson } : null;
  };
  const savedItems = ready ? saved.map(find).filter(Boolean) : [];
  const noteItems = ready ? Object.keys(notes).map(find).filter(Boolean) : [];

  return (
    <>
      <PageHeader title={t("title")} />
      <Container className="flex flex-col gap-6 pb-6 pt-2">
        <p className="max-w-2xl text-sm text-fg-muted">{t("intro")}</p>

        <Card aria-label={t("lessons")}>
          <CardHeader title={t("lessons")} />
          {savedItems.length === 0 ? (
            <div className="flex min-h-[4.75rem] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-4 text-sm text-fg-muted">
              {ready && (
                <>
                  <p>{t("emptyLessons")}</p>
                  <ContinueLink size="sm" />
                </>
              )}
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {savedItems.map(({ key, course, lesson }) => (
                // The row opens the lesson; the bookmark beside it takes the lesson off the list.
                <li key={key} className="flex items-center gap-2 pe-4 transition-colors hover:bg-muted">
                  <Link
                    href={lessonHref(course.id, lesson.id)}
                    className="flex min-w-0 flex-1 items-center gap-4 py-3 ps-6 focus-visible:-outline-offset-2"
                  >
                    <IconTile>
                      <CourseIcon id={course.id} />
                    </IconTile>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">{lesson.title}</span>
                      <span className="block truncate text-xs text-fg-subtle">{course.name}</span>
                    </span>
                  </Link>
                  <IconButton label={t("saved")} aria-pressed="true" onClick={() => toggleSaved(key)} className="text-brand-fg">
                    <Bookmark className="fill-current" />
                  </IconButton>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card aria-label={t("notes")}>
          <CardHeader title={t("notes")} />
          {noteItems.length === 0 ? (
            <p className="px-6 py-6 text-sm text-fg-muted">{ready ? t("emptyNotes") : ""}</p>
          ) : (
            <ul className="divide-y divide-border">
              {noteItems.map(({ key, course, lesson }) => (
                <li key={key}>
                  <Link
                    href={lessonHref(course.id, lesson.id)}
                    className="flex items-start gap-4 px-6 py-3 transition-colors hover:bg-muted focus-visible:-outline-offset-2"
                  >
                    <NotebookPen className="mt-0.5 size-4 shrink-0 text-fg-subtle" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {course.name}: {lesson.title}
                      </span>
                      <span dir="auto" className="mt-0.5 line-clamp-3 whitespace-pre-wrap break-words text-sm text-fg-muted">
                        {notes[key]}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </Container>
    </>
  );
}
