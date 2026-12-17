"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import ContinueLink from "@/modules/learn/components/ContinueLink";
import { QuestionOptions } from "@/modules/learn/components/Quiz";
import Rich from "@/modules/learn/components/Rich";
import { clearMissed, useProgress } from "@/modules/learn/lib/progress";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { Container, PageHeader } from "@/shared/components/ui/layout";

// Practice: the quiz questions you got wrong, asked again. A right answer clears
// the question. The list is taken once when the page opens, so a cleared one
// stays on the page (marked) instead of jumping away.
export default function PracticeView() {
  const t = useTranslations("practice");
  const progress = useProgress();
  const [items, setItems] = useState(null); // null: loading; "error"
  const [choices, setChoices] = useState({});
  const [round, setRound] = useState(0);

  const ready = progress.ready;
  const missedIds = ready
    ? Object.entries(progress.scores).flatMap(([key, score]) => score.missed.map((n) => `${key}:${n}`))
    : null;

  useEffect(() => {
    if (!ready || items !== null || missedIds.length === 0) return;
    let current = true;
    fetch(`/api/review?items=${encodeURIComponent(missedIds.join(","))}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => current && setItems(data.items))
      .catch(() => current && setItems("error"));
    return () => {
      current = false;
    };
    // Only the first time the progress is known.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  function answer(item, n) {
    setChoices((all) => ({ ...all, [item.id]: n }));
    if (n === item.q.answer) {
      const [key, number] = item.id.split(":");
      clearMissed(key, Number(number));
    }
  }

  const shown = items ?? (ready && missedIds.length === 0 ? [] : null);
  const left = Array.isArray(shown) ? shown.filter((item) => choices[item.id] !== item.q.answer && missedIds?.includes(item.id)).length : 0;

  return (
    <>
      <PageHeader title={t("title")} />
      <Container className="flex flex-col gap-4 pb-6 pt-2">
        <p className="max-w-2xl text-sm text-fg-muted">{t("intro")}</p>

        {shown === null && <p className="text-sm text-fg-subtle">{t("loading")}</p>}
        {items === "error" && <p className="text-sm text-danger">{t("failed")}</p>}
        {Array.isArray(shown) && shown.length === 0 && (
          <Card>
            <div className="flex flex-col items-center gap-4 px-6 py-8 text-center text-sm text-fg-muted">
              <p>{t("empty")}</p>
              <ContinueLink size="sm" />
            </div>
          </Card>
        )}

        {Array.isArray(shown) && shown.length > 0 && (
          <>
            <p role="status" className="text-sm font-medium text-foreground">
              {left === 0 ? t("allClear") : t("left", { count: left })}
            </p>
            <ol className="flex flex-col gap-4">
              {shown.map((item, i) => {
                const choice = choices[item.id];
                const cleared = choice === item.q.answer;
                return (
                  <li key={`${item.id}-${round}`}>
                    <Card>
                      <div dir="auto" className="px-6 py-5 max-sm:px-4">
                        <p className="mb-1 text-xs text-fg-subtle">
                          {t("from", { lesson: "" })}
                          <Link href={item.href} className="font-medium text-brand-fg hover:underline">
                            {item.course}: {item.lesson}
                          </Link>
                        </p>
                        <p id={`practice-${i}`} className="text-sm font-medium text-foreground">
                          <Rich text={item.q.question} />
                        </p>
                        <QuestionOptions id={`practice-${i}`} q={item.q} choice={choice} onPick={(n) => answer(item, n)} />
                        {choice !== undefined && (
                          <div role="status" className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-fg-muted">
                            <p>
                              {cleared ? t("correct") : t("notQuite")} <Rich text={item.q.why} />
                            </p>
                            {!cleared && (
                              <Button
                                size="sm"
                                onClick={() => setChoices((all) => Object.fromEntries(Object.entries(all).filter(([id]) => id !== item.id)))}
                              >
                                {t("tryAgain")}
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </Card>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </Container>
    </>
  );
}
