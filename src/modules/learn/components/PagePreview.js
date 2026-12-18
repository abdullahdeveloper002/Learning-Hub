"use client";

import { useTranslations } from "next-intl";
import { useLayoutEffect, useRef, useState } from "react";
import { LINE_LIMIT_TEXT, TIME_LIMIT_MS, TIME_LIMIT_TEXT, WEB_SANDBOX, pageDocument } from "@/modules/learn/lib/runner";
import { readStored, writeStored } from "@/shared/lib/storage";

// Set while a page is starting. Still there when the playground opens: the last
// run froze the window, so this time the code waits for the Run button.
const STARTING = "learn-playground:starting";
// Code that may take long for a good reason: it waits for an answer, or for the internet.
const MAY_WAIT = /\b(?:alert|confirm|prompt)\s*\(|https?:\/\//;

const LEVELS = { error: "text-danger", warn: "text-warning", log: "text-foreground", info: "text-foreground" };

// One run of a page in the playground (`code` is its HTML), and what it prints
// under it. Give every run its own key; `opening` is for the run nobody asked for.
// `theme` is the app's: "light" or "dark".
export default function PagePreview({ code, theme, opening }) {
  const t = useTranslations("editor");
  const frameRef = useRef(null);
  const [lines, setLines] = useState([]);
  const [state, setState] = useState(() => (opening && readStored(STARTING) ? "waiting" : "on")); // waiting | on | stopped
  const waiting = state === "waiting";
  const mayWait = MAY_WAIT.test(code);

  useLayoutEffect(() => {
    if (waiting) return;
    const print = (level, text) => setLines((all) => [...all, { level, text }]);
    // A page stuck in an endless loop can't say so: it is simply never ready.
    const timer = mayWait
      ? null
      : setTimeout(() => {
          setState("stopped");
          print("error", TIME_LIMIT_TEXT);
        }, TIME_LIMIT_MS);
    const onMessage = ({ source, data }) => {
      if (!frameRef.current || source !== frameRef.current.contentWindow) return;
      if (data?.type === "log") print(data.level, data.text);
      else if (data?.type === "more") print("warn", LINE_LIMIT_TEXT);
      else if (data?.type === "ready") {
        clearTimeout(timer);
        writeStored(STARTING, null);
      }
    };
    writeStored(STARTING, "1");
    window.addEventListener("message", onMessage);
    return () => {
      clearTimeout(timer);
      writeStored(STARTING, null);
      window.removeEventListener("message", onMessage);
    };
  }, [waiting, mayWait]);

  return (
    <div className="flex h-full flex-col bg-surface">
      <div className={`min-h-0 flex-1 ${state === "on" ? "bg-white dark:bg-surface" : "flex items-center justify-center p-6"}`}>
        {waiting && <p dir="auto" className="text-center text-sm text-fg-subtle">{t("blank")}</p>}
        {state === "on" && (
          <iframe ref={frameRef} title={t("resultOfCode")} sandbox={WEB_SANDBOX} srcDoc={pageDocument(code, theme)} className="size-full" />
        )}
      </div>
      {lines.length > 0 && (
        <div className="flex h-2/5 max-h-56 shrink-0 flex-col border-t border-border">
          <p className="shrink-0 border-b border-border bg-muted/50 px-4 py-2 text-xs font-medium text-fg-muted">{t("console")}</p>
          <div role="log" aria-label={t("consoleOutput")} className="min-h-0 flex-1 overflow-auto px-4 py-3 font-mono text-[calc(0.8125rem*var(--code-scale))] leading-[calc(1.5rem*var(--code-scale))]">
            {lines.map((line, i) => (
              <p key={i} className={`min-h-[1lh] whitespace-pre-wrap break-words ${LEVELS[line.level]}`}>
                {line.text}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
