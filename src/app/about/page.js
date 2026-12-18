import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { LOCALES } from "@/i18n/locales";
import InfoPage, { InfoBand, InfoFacts, InfoRow, TEXT_LINK } from "@/modules/landing/components/InfoPage";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { COURSES } from "@/modules/learn/data/courses";
import { courseHref } from "@/modules/learn/data/paths";
import { ButtonLink } from "@/shared/components/ui/button";

export const metadata = {
  title: "About",
  description: "What Learning Hub is, how its lessons work and who it is for.",
};

// What every lesson is made of, in the order you meet it.
const LESSON_PARTS = [
  ["A plain definition", "One or two sentences that say what the idea is, before anything else."],
  ["A picture", "A small diagram of the idea, because a shape is easier to remember than a paragraph."],
  ["Code you can run", "An editor sits beside the text. Change the example, press Run and see what happens."],
  ["A short quiz", "A few questions at the end tell you whether the idea stuck, with a line that explains why."],
];

export default function AboutPage() {
  const lessons = COURSES.flatMap((course) => course.lessons);
  const facts = [
    [COURSES.length, "Courses"],
    [lessons.length, "Lessons"],
    [lessons.reduce((sum, lesson) => sum + lesson.quiz.length, 0).toLocaleString("en"), "Quiz questions"],
    [LOCALES.length, "Menu languages"],
  ];

  return (
    <InfoPage
      eyebrow="About"
      title="A free place to learn to code"
      intro="You read a short lesson, run the code in your browser and check yourself with a quiz. Nothing to install, and no account needed."
      actions={
        <ButtonLink href="/dashboard" variant="primary" size="lg" className="group">
          Start learning
          <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
        </ButtonLink>
      }
    >
      <InfoFacts compact label="Learning Hub in numbers">
        {facts.map(([value, label]) => (
          <li key={label} className="bg-surface p-5 sm:p-6">
            <p className="text-3xl font-semibold leading-none tracking-tight text-foreground tabular-nums sm:text-4xl">{value}</p>
            <p className="mt-2.5 text-sm text-fg-muted">{label}</p>
          </li>
        ))}
      </InfoFacts>

      <InfoRow title="Why it exists">
        <p>
          Most people who give up on coding do not give up because it is too hard. They give up because the first week is spent installing tools, or because a lesson
          explains ten ideas at once.
        </p>
        <p>Learning Hub removes both problems: there is nothing to install, and every lesson teaches one idea.</p>
      </InfoRow>

      <InfoRow title="How a lesson works" aside="The same four parts, every time.">
        <ol className="divide-y divide-border">
          {LESSON_PARTS.map(([title, text], index) => (
            <li key={title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
              <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand-fg">
                {index + 1}
              </span>
              <p>
                <span className="font-semibold text-foreground">{title}.</span> {text}
              </p>
            </li>
          ))}
        </ol>
      </InfoRow>

      <InfoRow title="What you can learn" aside="Each course ends with a cheat sheet and interview questions.">
        <ul className="grid gap-3 sm:grid-cols-2">
          {COURSES.map((course) => (
            <li key={course.id}>
              <Link
                href={courseHref(course.id)}
                className="flex h-full items-center gap-3.5 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-brand"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-fg ring-1 ring-inset ring-brand/15">
                  <CourseIcon id={course.id} className="size-[1.125rem]" />
                </span>
                <span className="min-w-0 flex-1 leading-6">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-foreground">{course.name}</span>
                    <span className="shrink-0 text-xs tabular-nums text-fg-subtle">{course.lessons.length} lessons</span>
                  </span>
                  <span className="block text-sm text-fg-muted">{course.tagline}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p>
          Beside the lessons there is a playground for your own experiments, coding challenges that check your answer, and a practice page that brings back the quiz
          questions you got wrong.
        </p>
      </InfoRow>

      <InfoRow title="Who it is for">
        <p>
          Complete beginners, students who want a second explanation, and anyone who learns better by typing than by watching. You do not need to know anything
          before the first HTML lesson.
        </p>
      </InfoRow>

      <InfoRow title="What it costs">
        <p>
          Nothing. Every lesson is free and there are no ads. An account is optional: it carries your progress to another device and puts you on the weekly
          leaderboard. The{" "}
          <Link href="/privacy" className={TEXT_LINK}>
            privacy policy
          </Link>{" "}
          says exactly what is saved.
        </p>
      </InfoRow>

      <InfoBand title="Your first lesson takes a few minutes" text="Open a lesson and run your first line of code. No account needed.">
        <ButtonLink href="/dashboard" variant="primary" size="lg">
          Start learning
        </ButtonLink>
        <ButtonLink href="/dashboard/playground" size="lg">
          Open playground
        </ButtonLink>
      </InfoBand>
    </InfoPage>
  );
}
