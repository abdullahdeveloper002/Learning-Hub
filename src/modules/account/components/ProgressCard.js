"use client";

import Link from "next/link";
import { Award } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import BackupControls from "@/modules/account/components/BackupControls";
import CertificateDialog from "@/modules/account/components/CertificateDialog";
import SettingsSection from "@/modules/account/components/SettingsSection";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { courseStats, resetCourse, resetProgress, resumeHref, useProgress } from "@/modules/learn/lib/progress";
import { Button } from "@/shared/components/ui/button";
import { CardFooter } from "@/shared/components/ui/card";
import ConfirmDialog from "@/shared/components/ui/dialog";
import { IconTile } from "@/shared/components/ui/layout";

// Lesson progress. Each course has its own Reset button; the footer resets all.
// It lives in the browser, so it can be cleared from here.
export default function ProgressCard() {
  const t = useTranslations("settings");
  const { courses, lessonCount } = useCatalog();
  const progress = useProgress();
  const [confirming, setConfirming] = useState(false);
  const [courseToReset, setCourseToReset] = useState(null);
  const [certificateFor, setCertificateFor] = useState(null);
  const count = Object.keys(progress.done).length;
  const percent = Math.round((count / lessonCount) * 100);

  return (
    <>
      <SettingsSection
        id="progress"
        title={t("progress.title")}
        description={progress.ready ? t("progress.summary", { count, total: lessonCount }) : t("progress.lessons", { total: lessonCount })}
        action={
          <p className="text-2xl font-semibold tabular-nums text-foreground">{progress.ready ? `${percent}%` : "–"}</p>
        }
      >
        <ul className="divide-y divide-border">
          {courses.map((course) => {
            const { finished, total } = courseStats(course, progress.done);
            return (
              <li key={course.id} className="flex items-center gap-4 px-6 py-3">
                <Link
                  href={resumeHref(course, progress)}
                  className="flex min-w-0 flex-1 items-center gap-4 rounded-md py-1 transition-colors hover:text-brand-fg"
                >
                  <IconTile size="md">
                    <CourseIcon id={course.id} />
                  </IconTile>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-foreground">{course.name}</span>
                    <span className="block truncate text-xs text-fg-subtle">{progress.ready ? t("progress.of", { done: finished, total }) : "–"}</span>
                  </span>
                </Link>
                {progress.ready && finished === total && (
                  <Button
                    size="sm"
                    aria-label={t("certificate.label", { course: course.name })}
                    onClick={() => setCertificateFor(course)}
                  >
                    <Award />
                    <span className="hidden sm:inline">{t("certificate.button")}</span>
                  </Button>
                )}
                {finished > 0 && (
                  <Button
                    variant="danger"
                    size="sm"
                    aria-label={t("progress.resetCourseLabel", { course: course.name })}
                    onClick={() => setCourseToReset(course)}
                  >
                    {t("progress.resetCourse")}
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
        <BackupControls />
        <CardFooter>
          <p>{t("savedInBrowser")}</p>
          {count > 0 && (
            <Button variant="danger" size="sm" onClick={() => setConfirming(true)}>
              {t("progress.reset")}
            </Button>
          )}
        </CardFooter>
      </SettingsSection>
      <CertificateDialog course={certificateFor} onClose={() => setCertificateFor(null)} />
      {/* Beside the card, not in it, so the card doesn't draw a line for it. */}
      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={() => {
          resetProgress();
          setConfirming(false);
        }}
        title={t("progress.resetTitle")}
        description={t("progress.resetText")}
        confirmLabel={t("progress.reset")}
      />
      <ConfirmDialog
        open={courseToReset !== null}
        onClose={() => setCourseToReset(null)}
        onConfirm={() => {
          resetCourse(courseToReset);
          setCourseToReset(null);
        }}
        title={t("progress.resetCourseTitle", { course: courseToReset?.name ?? "" })}
        description={t("progress.resetCourseText")}
        confirmLabel={t("progress.resetCourse")}
      />
    </>
  );
}
