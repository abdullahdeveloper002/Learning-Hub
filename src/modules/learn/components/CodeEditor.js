"use client";

import { Play, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { pythonLoaded, runPython } from "@/modules/learn/lib/python";
import { reactDocument } from "@/modules/learn/lib/react";
import { JS_RUNNER_DOC, WEB_SANDBOX, cssDocument, webDocument } from "@/modules/learn/lib/runner";
import { sqlProgram } from "@/modules/learn/lib/sql";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import CopyButton from "@/shared/components/ui/copy-button";
import { useInBrowser } from "@/shared/hooks/useInBrowser";

const LINE_REM = 1.5;
const MIN_LINES = 10;
const MAX_LINES = 22;

const FILE_NAMES = { web: "index.html", css: "style.css", js: "script.js", py: "main.py", sql: "query.sql", react: "App.jsx" };
const LEVELS = { error: "text-danger", warn: "text-warning", log: "text-foreground", info: "text-foreground" };

// "Try it yourself": edit the code on the left, see the result on the right
// (below on narrow screens). `kind`: "web" shows the code as a page, "css"
// styles a sample page with it, "js" and "py" show what it prints, "sql" shows the
// rows it finds, "react" renders its components. It runs once when the page opens, then on Run or
// Ctrl + Enter. "Reset" goes back to `initialCode`; `startCode` is what the box
// holds at first (a saved draft, if there is one). `stacked` keeps the result
// under the code at every width; `fixedHeight` stops the box sizing itself to
// the code.
export default function CodeEditor({
  initialCode,
  startCode = initialCode,
  kind,
  title,
  onChange,
  stacked = false,
  fixedHeight,
}) {
  const t = useTranslations("editor");
  const common = useTranslations("common");
  const heading = title ?? t("tryIt");
  const [code, setCode] = useState(startCode);
  const [run, setRun] = useState({ id: 0, code: startCode });
  const [output, setOutput] = useState([]);
  const inPython = kind === "py" || kind === "sql"; // SQL runs inside Python
  const [running, setRunning] = useState(inPython);
  const [preview, setPreview] = useState(null); // the built React page
  const prints = kind === "js" || inPython;
  const stopPython = useRef(null);
  // The frames are only made in the browser, so their load event can't be missed.
  const inBrowser = useInBrowser();
  const frameRef = useRef(null);
  const gutterRef = useRef(null);
  const leaveOnTab = useRef(false);
  const runId = useRef(0);

  const lineCount = code.split("\n").length;
  const height = fixedHeight ?? `${Math.min(Math.max(lineCount, MIN_LINES), MAX_LINES) * LINE_REM + 1.5}rem`;

  // What a JavaScript run prints.
  useEffect(() => {
    if (kind !== "js") return;
    function onMessage(event) {
      if (event.source !== frameRef.current?.contentWindow || event.data.run !== runId.current) return;
      if (event.data.type === "done") setRunning(false);
      else setOutput((lines) => [...lines, event.data]);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [kind]);

  // What a Python or SQL run prints. `listen` also runs the code once when the page opens.
  function listen(source) {
    stopPython.current?.();
    stopPython.current = runPython(kind === "sql" ? sqlProgram(source) : source, (message) => {
      if (message.type === "done") setRunning(false);
      else if (message.type === "log") setOutput((lines) => [...lines, message]);
    });
  }

  useEffect(() => {
    if (!inPython) return;
    listen(startCode);
    return () => stopPython.current?.();
    // Only on opening: later runs come from the Run button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (kind !== "react") return;
    let current = true;
    reactDocument(run.code).then((doc) => current && setPreview({ id: run.id, doc }));
    return () => {
      current = false;
    };
  }, [kind, run]);

  function start(source) {
    runId.current += 1;
    setRun({ id: runId.current, code: source });
    if (!prints) return;
    setOutput([]);
    setRunning(true);
    if (inPython) listen(source);
    else frameRef.current?.contentWindow?.postMessage({ code: source, run: runId.current }, "*");
  }

  function edit(next) {
    setCode(next);
    onChange?.(next);
  }

  function reset() {
    edit(initialCode);
    start(initialCode);
  }

  function onKeyDown(event) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      start(code);
    } else if (event.key === "Escape") {
      leaveOnTab.current = true; // the next Tab moves on, as usual
    } else if (event.key === "Tab" && !event.shiftKey && !leaveOnTab.current) {
      event.preventDefault();
      const box = event.currentTarget;
      // Python is usually indented by four spaces, the rest by two.
      box.setRangeText(kind === "py" ? "    " : "  ", box.selectionStart, box.selectionEnd, "end");
      edit(box.value);
    } else {
      leaveOnTab.current = false;
    }
  }

  return (
    <Card className="@container" aria-label={heading}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <h2 className="truncate text-[0.9375rem] font-semibold text-foreground">{heading}</h2>
          <p className="hidden truncate text-xs text-fg-subtle @md:block">{t("hint")}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <CopyButton value={code} label={common("copyCode")} />
          <Button size="sm" onClick={reset} disabled={code === initialCode} aria-label={t("reset")} data-tip={t("reset")}>
            <RotateCcw />
            <span className="hidden @md:inline">{t("reset")}</span>
          </Button>
          <Button size="sm" variant="primary" onClick={() => start(code)}>
            <Play />
            {t("run")}
          </Button>
        </div>
      </div>

      <div dir="ltr" className={`grid grid-cols-1 ${stacked ? "" : "@3xl:grid-cols-2"}`}>
        <div className="flex min-w-0 flex-col">
          <PaneTitle>
            <span className="font-mono">{FILE_NAMES[kind]}</span>
          </PaneTitle>
          <div className="flex min-w-0 font-mono text-[0.8125rem] leading-6" style={{ height }}>
            <pre
              ref={gutterRef}
              aria-hidden="true"
              className="w-11 shrink-0 select-none overflow-hidden border-r border-border bg-muted/50 py-3 pr-2.5 text-right text-fg-faint"
            >
              {Array.from({ length: lineCount }, (_, i) => i + 1).join("\n")}
              {"\n\n"}
            </pre>
            <textarea
              aria-label={t("code")}
              value={code}
              onChange={(e) => edit(e.target.value)}
              onKeyDown={onKeyDown}
              onScroll={(e) => {
                gutterRef.current.scrollTop = e.currentTarget.scrollTop;
              }}
              wrap="off"
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              className="min-w-0 flex-1 resize-none whitespace-pre bg-surface px-3 py-3 text-foreground outline-none focus:bg-background"
            />
          </div>
        </div>

        <div className={`flex min-h-56 min-w-0 flex-col border-t border-border ${stacked ? "" : "@3xl:border-l @3xl:border-t-0"}`}>
          <PaneTitle>{prints ? t("console") : t("result")}</PaneTitle>

          {prints ? (
            <div
              role="log"
              aria-label={t("consoleOutput")}
              className="h-0 min-h-0 flex-1 overflow-auto px-4 py-3 font-mono sm:px-6 text-[0.8125rem] leading-6"
            >
              {output.map((line, i) => (
                <p key={i} className={`min-h-6 ${kind === "sql" && line.level === "log" ? "whitespace-pre" : "whitespace-pre-wrap break-words"} ${LEVELS[line.level]}`}>
                  {line.text}
                </p>
              ))}
              {output.length === 0 && (
                <p className="text-fg-subtle">
                  {!running
                    ? t("nothingPrinted")
                    : inPython && inBrowser && !pythonLoaded()
                      ? t(kind === "sql" ? "loadingSql" : "loadingPython")
                      : t("running")}
                </p>
              )}
              {kind === "js" && inBrowser && (
                <iframe
                  ref={frameRef}
                  title={t("codeRunner")}
                  sandbox="allow-scripts"
                  srcDoc={JS_RUNNER_DOC}
                  onLoad={() => start(run.code)}
                  className="hidden"
                />
              )}
            </div>
          ) : (
            <div className={`h-0 min-h-0 flex-1 bg-white ${kind === "react" ? "min-h-72" : ""}`}>
              {inBrowser && (kind !== "react" || preview) && (
                <iframe
                  key={kind === "react" ? preview.id : run.id}
                  title={t("resultOfCode")}
                  sandbox={WEB_SANDBOX}
                  srcDoc={kind === "react" ? preview.doc : kind === "css" ? cssDocument(run.code) : webDocument(run.code)}
                  className="size-full"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

// The small bar naming each half of the editor.
function PaneTitle({ children }) {
  return <p className="border-b border-border bg-muted/50 px-4 py-1.5 sm:px-6 text-xs font-medium text-fg-muted">{children}</p>;
}
