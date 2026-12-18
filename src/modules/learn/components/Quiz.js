"use client";

import { Check, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Rich from "@/modules/learn/components/Rich";
import { addMissed, clearMissed, recordQuiz, useProgress } from "@/modules/learn/lib/progress";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { INSET } from "@/modules/learn/lib/inset";

// One question's answer buttons. Picking one shows right or wrong at once.
// `choice` is the picked option (undefined until picked); `onPick(n)` hears it.
export function QuestionOptions({ id, q, choice, onPick }) {
  const t = useTranslations("quiz");
  const done = choice !== undefined;

  return (
    <div role="group" aria-labelledby={id} className="mt-3 flex flex-col gap-2">
      {q.options.map((option, n) => {
        const correct = done && n === q.answer;
        const wrong = done && n === choice && n !== q.answer;
        return (
          <button
            key={option}
            type="button"
            disabled={done}
            onClick={() => onPick(n)}
            className={`group flex min-h-(--h-lg) w-full items-center gap-3 rounded-(--radius-control) border px-3 py-1.5 text-start text-sm transition-colors ${
              correct
                ? "border-brand/40 bg-brand-soft font-medium text-brand-fg"
                : wrong
                  ? "border-danger/40 bg-danger/10 text-danger"
                  : done
                    ? "border-border text-fg-subtle"
                    : "border-border text-foreground hover:border-brand hover:bg-brand-soft"
            }`}
          >
            <span
              aria-hidden="true"
              className={`flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-medium ${
                correct || wrong ? "border-current" : "border-border-strong text-fg-subtle"
              }`}
            >
              {correct ? <Check className="size-3.5" /> : wrong ? <X className="size-3.5" /> : String.fromCharCode(65 + n)}
            </span>
            <span className="min-w-0 break-words">
              <Rich text={option} plain />
            </span>
            {correct && <span className="sr-only">{t("correctAnswer")}</span>}
            {wrong && <span className="sr-only">{t("wrongAnswer")}</span>}
          </button>
        );
      })}
    </div>
  );
}

// A few questions at the end of a lesson. Picking an option shows right or
// wrong at once, with a line of why. Answering them all saves the score. A
// question answered wrong goes to Practice at once.
export default function Quiz({ questions, lessonKey }) {
  const t = useTranslations("quiz");
  const progress = useProgress();
  const [picked, setPicked] = useState({});
  const answered = Object.keys(picked).length;
  const right = questions.filter((q, i) => picked[i] === q.answer).length;
  const last = lessonKey ? progress.scores[lessonKey] : null;

  function pick(i, n) {
    const next = { ...picked, [i]: n };
    setPicked(next);
    if (!lessonKey) return;
    if (Object.keys(next).length === questions.length) {
      const missed = questions.map((q, index) => (next[index] === q.answer ? -1 : index)).filter((index) => index >= 0);
      recordQuiz(lessonKey, questions.length - missed.length, questions.length, missed);
    } else if (n === questions[i].answer) clearMissed(lessonKey, i);
    else addMissed(lessonKey, i, questions.length);
  }

  return (
    <Card aria-label={t("label")}>
      <CardHeader
        className="max-sm:px-4"
        title={t("title")}
        description={
          answered === questions.length
            ? t("score", { right, total: questions.length })
            : // Only a quiz that was answered to the end has a score.
              last && last.total === questions.length && last.right + last.missed.length === last.total
              ? t("lastScore", { right: last.right, total: last.total })
              : t("questions", { count: questions.length })
        }
        action={
          answered > 0 && (
            <Button size="sm" onClick={() => setPicked({})}>
              {t("tryAgain")}
            </Button>
          )
        }
      />

      <ol className="divide-y divide-border">
        {questions.map((q, i) => {
          const choice = picked[i];

          return (
            <li key={q.question} dir="auto" className={`py-5 ${INSET}`}>
              <p id={`question-${i}`} className="text-sm font-medium text-foreground">
                {i + 1}. <Rich text={q.question} />
              </p>
              <QuestionOptions id={`question-${i}`} q={q} choice={choice} onPick={(n) => pick(i, n)} />
              {choice !== undefined && (
                <p role="status" className="mt-3 text-sm text-fg-muted">
                  {choice === q.answer ? t("correct") : t("notQuite")}{" "}
                  <Rich text={q.why} />
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
