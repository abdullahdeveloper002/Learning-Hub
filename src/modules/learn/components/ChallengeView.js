"use client";

import { ArrowRight, ChevronDown, CircleCheck, CircleX } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import ChallengeNav from "@/modules/learn/components/ChallengeNav";
import ColouredCode from "@/modules/learn/components/ColouredCode";
import Rich from "@/modules/learn/components/Rich";
import { challengeHref } from "@/modules/learn/data/paths";
import { checkChallenge, testCases } from "@/modules/learn/lib/challenge";
import { KIND_LANGUAGE } from "@/modules/learn/lib/highlight";
import { solveChallenge } from "@/modules/learn/lib/progress";
import { cssDocument, webDocument } from "@/modules/learn/lib/runner";
import { useTheme } from "@/modules/theme/lib/theme";
import { Button, ButtonLink } from "@/shared/components/ui/button";

// One challenge: what to make on one side, the code and its result on the other
// (one above the other when there is no room). Solving it is saved with the rest
// of your progress. `challenges` lists them all ({ id, course, title }); `next` is an id.
export default function ChallengeView({ challenge, challenges, next }) {
  const t = useTranslations("challenges");
  const [code, setCode] = useState(challenge.starter);
  const [result, setResult] = useState({ status: "idle" }); // idle | checking | passed | failed
  const isPage = challenge.kind === "web" || challenge.kind === "css";

  // Solved code that you change needs a new check. What was wrong stays on the
  // page while you fix it.
  function edit(next) {
    setCode(next);
    setResult((last) => (last.status === "passed" ? { status: "idle" } : last));
  }

  async function check() {
    setResult({ status: "checking" });
    const { ok, got } = await checkChallenge(challenge, code);
    if (ok) solveChallenge(challenge.id);
    setResult({ status: ok ? "passed" : "failed", got });
  }

  // The tests, each with what the code gave, when the last check got that far.
  const cases = testCases(challenge);
  const answers = result.got?.split("\n");
  if (cases.length && answers?.length === cases.length) {
    cases.forEach((item, i) => Object.assign(item, { got: answers[i], ok: answers[i].trim() === item.expected }));
  }

  const failed = result.status === "failed";

  return (
    <div className="@container flex min-h-[calc(100dvh-3.5rem)] flex-col lg:h-[calc(100dvh-3.5rem)] lg:min-h-[28rem]">
      <div className="flex min-h-0 flex-1 flex-col @2xl:flex-row @2xl:gap-4 @2xl:p-4">
        <Task challenge={challenge} challenges={challenges}>
          {cases.length ? <Tests cases={cases} kind={challenge.kind} /> : <Goal challenge={challenge} />}
          {/* The tests show their own answers; this is for code that stopped with an error, or that has no tests. */}
          {failed && !isPage && !cases.some((item) => "ok" in item) && (
            <Panel title={t("printed")}>
              <pre dir="ltr" className="max-h-48 overflow-y-auto whitespace-pre-wrap break-words px-4 py-3 font-mono text-[0.8125rem] leading-6 text-danger">
                {result.got || t("nothing")}
              </pre>
            </Panel>
          )}
        </Task>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden border-border @2xl:rounded-lg @2xl:border">
          <CodeEditor
            fill
            split={isPage}
            initialCode={challenge.starter}
            kind={challenge.kind}
            onChange={edit}
            footer={<Verdict status={result.status} onCheck={check} next={next} />}
          />
        </div>
      </div>
    </div>
  );
}

// The task and its goal, with the hint folded away until you ask for it.
function Task({ challenge, challenges, children }) {
  const t = useTranslations("challenges");

  return (
    <section
      aria-label={t("task")}
      className="flex shrink-0 flex-col gap-5 border-b border-border bg-surface p-4 @2xl:w-72 @2xl:overflow-y-auto @2xl:rounded-lg @2xl:border @4xl:p-5 @6xl:w-[22rem] @7xl:w-[25rem]"
    >
      <ChallengeNav challenges={challenges} openId={challenge.id} />
      <div>
        <h1 dir="ltr" className="text-xl font-semibold leading-tight tracking-tight text-foreground rtl:text-right">
          {challenge.title}
        </h1>
        <p dir="ltr" className="mt-2 text-[0.9375rem] leading-7 text-fg-muted rtl:text-right">
          <Rich text={challenge.task} />
        </p>
      </div>

      {children}

      <div className="rounded-lg border border-border">
        <Fold label={t("hint")}>
          <p dir="ltr" className="px-4 pb-4 text-sm leading-6 text-fg-muted rtl:text-right">
            <Rich text={challenge.hint} />
          </p>
        </Fold>
      </div>
    </section>
  );
}

// What to make: the finished page, or the text the code should print.
function Goal({ challenge }) {
  const t = useTranslations("challenges");
  const theme = useTheme();
  const { kind, solution, expect } = challenge;
  if (expect) {
    return (
      <Panel title={t("expected")}>
        <pre dir="ltr" className="max-h-64 overflow-y-auto px-4 py-3 font-mono text-[0.8125rem] leading-6 text-foreground">
          {expect}
        </pre>
      </Panel>
    );
  }
  return (
    <Panel title={t("goal")}>
      {/* Drawn at two thirds of its size, so more of the page fits. Only to look at: nothing in it can be clicked. */}
      <div dir="ltr" className={`overflow-hidden bg-white dark:bg-surface ${kind === "css" ? "h-64" : "h-28"}`}>
        <iframe
          title={t("goal")}
          sandbox="allow-scripts"
          tabIndex={-1}
          srcDoc={kind === "css" ? cssDocument(solution, theme) : webDocument(solution, theme)}
          className="pointer-events-none size-[150%] origin-top-left scale-[0.6667]"
        />
      </div>
    </Panel>
  );
}

// What the code is tried with, and what each try must give. After a check each
// one is marked right or wrong.
function Tests({ cases, kind }) {
  const t = useTranslations("challenges");

  return (
    <Panel title={t("tests")}>
      <ul dir="ltr" className="divide-y divide-border font-mono text-[0.8125rem] leading-6">
        {cases.map(({ call, expected, got, ok }) => (
          <li key={call} className="flex flex-wrap items-center gap-x-3 px-4 py-2.5 text-foreground">
            <span className="min-w-0 break-words">
              <ColouredCode code={call} language={KIND_LANGUAGE[kind]} />
            </span>
            <span className="ms-auto flex items-center gap-2.5">
              {ok === false && <span className="text-danger line-through">{got}</span>}
              <span className="text-fg-muted">{expected}</span>
              {ok === undefined ? (
                <span aria-hidden="true" className="size-4 rounded-full border border-border-strong" />
              ) : ok ? (
                <CircleCheck role="img" aria-label={t("passed")} className="text-brand-fg" />
              ) : (
                <CircleX role="img" aria-label={t("failed")} className="text-danger" />
              )}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Panel({ title, children }) {
  return (
    <div className="shrink-0 overflow-hidden rounded-lg border border-border">
      <h2 className="border-b border-border bg-muted/50 px-4 py-2 text-xs font-medium text-fg-muted">{title}</h2>
      {children}
    </div>
  );
}

// A row that opens to show what is inside it.
function Fold({ label, children }) {
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center px-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden [&_svg]:size-4 [&_svg]:text-fg-subtle">
        {label}
        <ChevronDown className="ms-auto transition-transform group-open:rotate-180" />
      </summary>
      {children}
    </details>
  );
}

// The bar under the editor: the button that checks the code, with the answer
// right beside it.
function Verdict({ status, onCheck, next }) {
  const t = useTranslations("challenges");
  const passed = status === "passed";
  const failed = status === "failed";

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-3 border-t border-border bg-surface px-4 py-3">
      {passed && next ? (
        <ButtonLink variant="primary" href={challengeHref(next)} className="@max-md:w-full">
          {t("next")}
          <ArrowRight className="rtl:rotate-180" />
        </ButtonLink>
      ) : (
        <Button variant="primary" onClick={onCheck} disabled={status === "checking"} className="@max-md:w-full">
          {status === "checking" ? t("checking") : t("check")}
        </Button>
      )}
      <p
        role="status"
        className={`flex min-w-0 items-center gap-2 text-sm font-medium empty:sr-only @max-md:order-first @max-md:w-full ${passed ? "text-brand-fg" : "text-danger"}`}
      >
        {passed && <CircleCheck />}
        {failed && <CircleX />}
        {passed ? t("passed") : failed ? t("failed") : null}
      </p>
    </div>
  );
}
