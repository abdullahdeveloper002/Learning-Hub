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
// the question. A question stays on the page once it is there, so a cleared one
// is marked instead of jumping away. Questions that turn up later (the account's
// progress arrives after the page opens) are added under the others.
export default function PracticeView() {
  const t = useTranslations("practice");
  const progress = useProgress();
  const [items, setItems] = useState([]);
  const [asked, setAsked] = useState([]); // the ids the server has answered for
  const [failed, setFailed] = useState(false);
  const [choices, setChoices] = useState({});

  const ready = progress.ready;
  const missedIds = ready
    ? Object.entries(progress.scores).flatMap(([key, score]) => score.missed.map((n) => `${key}:${n}`))
    : null;
  // The missed questions whose text isn't here yet.
  const wanted = missedIds?.filter((id) => !asked.includes(id)).join(",") ?? "";

  useEffect(() => {
    if (!wanted) return;
    let current = true;
    fetch(`/api/review?items=${encodeURIComponent(wanted)}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        if (!current) return;
        setItems((all) => [...all, ...data.items.filter((item) => !all.some((old) => old.id === item.id))]);
        setAsked((all) => [...all, ...wanted.split(",")]);
        setFailed(false);
      })
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [wanted]);

  function answer(item, n) {
    setChoices((all) => ({ ...all, [item.id]: n }));
    if (n === item.q.answer) {
      const [key, number] = item.id.split(":");
      clearMissed(key, Number(number));
    }
  }

  // Nothing is shown as "empty" while questions are still on their way.
  const loading = !ready || (Boolean(wanted) && !failed);
  const shown = items.length > 0 || !loading ? items : null;
  const left = items.filter((item) => choices[item.id] !== item.q.answer && missedIds?.includes(item.id)).length;

  return (
    <>
      <PageHeader title={t("title")} />
      <Container className="flex flex-col gap-4 pb-6 pt-2">
        <p className="max-w-2xl text-sm text-fg-muted">{t("intro")}</p>

        {shown === null && <p className="text-sm text-fg-subtle">{t("loading")}</p>}
        {failed && <p className="text-sm text-danger">{t("failed")}</p>}
        {Array.isArray(shown) && shown.length === 0 && !failed && (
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
                  <li key={item.id}>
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
