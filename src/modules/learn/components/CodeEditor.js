"use client";

import { ALargeSmall, IndentIncrease, Play, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ColouredCode, { NumberedCode } from "@/modules/learn/components/ColouredCode";
import PagePreview from "@/modules/learn/components/PagePreview";
import { CODE_SIZES, setEditorView, useEditorView } from "@/modules/learn/lib/editor-view";
import { KIND_LANGUAGE } from "@/modules/learn/lib/highlight";
import { pythonLoaded, runPython } from "@/modules/learn/lib/python";
import { reactDocument } from "@/modules/learn/lib/react";
import { JS_RUNNER_DOC, WEB_SANDBOX, cssDocument, tailwindDocument, webDocument } from "@/modules/learn/lib/runner";
import { toJavaScript } from "@/modules/learn/lib/typescript";
import { sqlProgram } from "@/modules/learn/lib/sql";
import { useTheme } from "@/modules/theme/lib/theme";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import CopyButton from "@/shared/components/ui/copy-button";
import Popover from "@/shared/components/ui/popover";
import SegmentedControl from "@/shared/components/ui/segmented";
import SizeStepper from "@/shared/components/ui/size-stepper";
import { useInBrowser } from "@/shared/hooks/useInBrowser";

const LINE_REM = 1.5;
const MIN_LINES = 10;
const MAX_LINES = 22;
const MAX_REM = 36; // for a big text size

const FILE_NAMES = { web: "index.html", css: "style.css", js: "script.js", ts: "main.ts", py: "main.py", sql: "query.sql", react: "App.jsx", tailwind: "index.html" };
// Signs that are slow to find on a phone's keyboard, the most used first.
const SYMBOLS = {
  web: ["<", ">", "/", "=", '"', "{", "}", ":", ";", "(", ")", "'", "#", "."],
  css: ["{", "}", ":", ";", "#", ".", "(", ")", "-", "%", "*"],
  js: ["(", ")", "{", "}", ";", "=", '"', "`", "[", "]", ">", "<", "+", "$", "'"],
  ts: ["(", ")", "{", "}", ":", ";", "=", '"', "<", ">", "|", "[", "]", "?", "`", "'"],
  tailwind: ["<", ">", "/", "=", '"', "-", ":", "[", "]", "(", ")", "#", "."],
  py: [":", "(", ")", '"', "=", "[", "]", "_", "#", "'", "{", "}", "+"],
  sql: ["*", ",", "(", ")", "'", "=", "<", ">", ";", "-"],
  react: ["<", ">", "/", "{", "}", "(", ")", "=", '"', ";", "[", "]", "'"],
};
// Both layers of the code must break their lines at the same place, so both keep
// the same room free for a scrollbar.
const WRAPPED = "whitespace-pre-wrap break-words [scrollbar-gutter:stable]";
const LEVELS = { error: "text-danger", warn: "text-warning", log: "text-foreground", info: "text-foreground" };

// "Try it yourself": edit the code and see the result. With little room (a
// phone) it shows one of them at a time, with a switch, and running the code
// opens the result. With more room the result is under the code, or beside it
// when `split`.
//
// `kind`: "web" shows the code as a page, "css" styles a sample page with it,
// "js" and "py" show what it prints, "sql" shows the rows it finds, "react"
// renders its components. It runs once when the page opens, then on Run or
// Ctrl + Enter. "Reset" goes back to `initialCode`; `startCode` is what the box
// holds at first (a saved draft, if there is one).
//
// In a lesson it is a card as tall as its code. `fill` is for a page made of
// panels (the playground, a challenge): no card, as tall as its place. `toolbar`
// takes the place of the title, and `footer` goes at the bottom.
//
// The size of the code and wrapping are the learner's choice (editor-view.js).
//
// `wholePage` is for a "web" page that is more than an example (the playground):
// what it prints is shown under it, and an endless loop in it is stopped.
export default function CodeEditor({
  initialCode,
  startCode = initialCode,
  kind,
  onChange,
  fill = false,
  split = false,
  toolbar,
  footer,
  wholePage = false,
}) {
  const t = useTranslations("editor");
  const common = useTranslations("common");
  const [code, setCode] = useState(startCode);
  const [run, setRun] = useState({ id: 0, code: startCode });
  const [view, setView] = useState("code"); // what a phone shows: code | result
  const [output, setOutput] = useState([]);
  const inPython = kind === "py" || kind === "sql"; // SQL runs inside Python
  const [running, setRunning] = useState(inPython);
  const [preview, setPreview] = useState(null); // the built React page
  const script = kind === "js" || kind === "ts"; // TypeScript runs as JavaScript, once its types are out
  const prints = inPython || script;
  const stopPython = useRef(null);
  // The frames are only made in the browser, so their load event can't be missed.
  const inBrowser = useInBrowser();
  // The result page is light or dark like the app. Changing the theme draws it again.
  const theme = useTheme();
  const frameRef = useRef(null);
  const boxRef = useRef(null);
  const gutterRef = useRef(null);
  const coloursRef = useRef(null);
  const leaveOnTab = useRef(false);
  const runId = useRef(0);

  const lineCount = code.split("\n").length;
  const { size, wrap } = useEditorView();
  const scale = size / 100;
  const height = `${Math.min(Math.min(Math.max(lineCount, MIN_LINES), MAX_LINES) * LINE_REM * scale + 1.5, MAX_REM)}rem`;
  // Room for the line numbers: as wide as the biggest one.
  const gutter = `calc(${Math.max(2, String(lineCount).length)}ch + 1.5rem)`;

  // The numbers and the coloured code follow the box you type in.
  function followScroll() {
    const { scrollTop, scrollLeft } = boxRef.current;
    if (gutterRef.current) gutterRef.current.scrollTop = scrollTop;
    coloursRef.current.scrollTop = scrollTop;
    coloursRef.current.scrollLeft = scrollLeft;
  }
  useLayoutEffect(followScroll, [size, wrap]);

  // What a JavaScript run prints.
  useEffect(() => {
    if (!script) return;
    function onMessage(event) {
      if (event.source !== frameRef.current?.contentWindow || event.data.run !== runId.current) return;
      if (event.data.type === "done") setRunning(false);
      else setOutput((lines) => [...lines, event.data]);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [script]);

  // Hands `source` to the hidden runner page. TypeScript is turned into JavaScript
  // first; code that can't be read (a missing bracket) is reported like an error it printed.
  async function send(source, id) {
    let code = source;
    if (kind === "ts") {
      try {
        code = await toJavaScript(source);
      } catch (error) {
        if (id !== runId.current) return;
        setOutput([{ level: "error", text: error.message }]);
        return setRunning(false);
      }
      if (id !== runId.current) return; // Run was pressed again meanwhile
    }
    frameRef.current?.contentWindow?.postMessage({ code, run: id }, "*");
  }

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
    reactDocument(run.code, theme).then((doc) => current && setPreview({ id: `${run.id}-${theme}`, doc }));
    return () => {
      current = false;
    };
  }, [kind, run, theme]);

  function start(source) {
    runId.current += 1;
    setRun({ id: runId.current, code: source });
    if (!prints) return;
    setOutput([]);
    setRunning(true);
    if (inPython) listen(source);
    else send(source, runId.current);
  }

  function edit(next) {
    setCode(next);
    onChange?.(next);
  }

  function runCode() {
    setView("result");
    start(code);
  }

  // Puts `text` where the cursor is.
  function type(text) {
    const box = boxRef.current;
    box.setRangeText(text, box.selectionStart, box.selectionEnd, "end");
    edit(box.value);
  }

  // Python is usually indented by four spaces, the rest by two.
  const indent = kind === "py" ? "    " : "  ";

  function reset() {
    edit(initialCode);
    start(initialCode);
  }

  function onKeyDown(event) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      runCode();
    } else if (event.key === "Escape") {
      leaveOnTab.current = true; // the next Tab moves on, as usual
    } else if (event.key === "Tab" && !event.shiftKey && !leaveOnTab.current) {
      event.preventDefault();
      type(indent);
    } else {
      leaveOnTab.current = false;
    }
  }

  const resultName = prints ? t("console") : t("result");
  // HTML with nothing in it yet makes a blank page: say what to do instead.
  const blank = (kind === "web" || kind === "tailwind") && !run.code.replace(/<!--[\s\S]*?(?:-->|$)/g, "").trim();
  // Beside the title or the toolbar; a challenge has neither, so there it joins the other buttons.
  const hasTopBar = !fill || Boolean(toolbar);
  const runButton = (
    <Button size="sm" variant={hasTopBar ? "primary" : "secondary"} onClick={runCode}>
      <Play />
      {t("run")}
    </Button>
  );
  const beside = "@lg:grid-rows-[auto_minmax(0,3fr)_auto_minmax(0,2fr)] @2xl:grid-cols-2 @2xl:grid-rows-[auto_minmax(0,1fr)]";
  const under = "@lg:grid-rows-[auto_minmax(0,1fr)_auto_minmax(0,8rem)]";
  const rows = fill
    ? `grid-rows-[auto_minmax(0,1fr)] ${split ? beside : under}`
    : "grid-rows-[auto_var(--code-height)] @lg:grid-rows-[auto_var(--code-height)_auto_auto]";

  return (
    <Card
      className={`@container flex min-w-0 flex-col ${fill ? "min-h-[20rem] flex-1 rounded-none border-0" : ""}`}
      aria-label={fill ? t("yourCode") : t("tryIt")}
    >
      {hasTopBar && (
        <div className="flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-2">
          {toolbar ?? <h2 className="min-w-0 truncate text-[0.9375rem] font-semibold text-foreground">{t("tryIt")}</h2>}
          <div className="flex shrink-0 items-center gap-4">
            <p className={`hidden text-xs text-fg-subtle pointer-coarse:hidden ${toolbar ? "@5xl:block" : "@lg:block"}`}>{t("hint")}</p>
            {runButton}
          </div>
        </div>
      )}

      <div dir="ltr" className={`grid min-h-0 flex-1 grid-cols-1 ${rows}`} style={{ "--code-scale": scale, "--code-height": height }}>
        <PaneBar>
          <SegmentedControl
            label={t("yourCode")}
            options={[
              { value: "code", label: t("code") },
              { value: "result", label: resultName },
            ]}
            value={view}
            onChange={setView}
            className="@lg:hidden"
          />
          <span className="truncate font-mono text-xs text-fg-muted @max-lg:hidden">{FILE_NAMES[kind]}</span>
          <div className="ms-auto flex shrink-0 items-center gap-1">
            {/* On a phone the box lines up with the bar, not the button, so it stays on the screen. */}
            <Popover label={t("view")} icon={<ALargeSmall className="size-5" />} className="@max-lg:static">
              <div className="flex items-center justify-between gap-6">
                {common("textSize")}
                <SizeStepper label={common("textSize")} sizes={CODE_SIZES} value={size} onChange={(next) => setEditorView({ size: next })} />
              </div>
              <label className="mt-2 flex min-h-9 cursor-pointer items-center justify-between gap-6">
                {t("wrap")}
                <input
                  type="checkbox"
                  checked={wrap}
                  onChange={(event) => setEditorView({ wrap: event.target.checked })}
                  className="size-5 accent-(--brand)"
                />
              </label>
            </Popover>
            {hasTopBar && <CopyButton value={code} label={common("copyCode")} />}
            <Button size="sm" variant="ghost" onClick={reset} disabled={code === initialCode} aria-label={t("reset")} data-tip={t("reset")}>
              <RotateCcw />
              <span className="hidden @lg:inline">{t("reset")}</span>
            </Button>
            {!hasTopBar && runButton}
          </div>
        </PaneBar>

        <div className={`flex min-h-0 min-w-0 flex-col bg-surface ${view === "code" ? "" : "@max-lg:hidden"}`}>
          <SymbolKeys symbols={SYMBOLS[kind]} indent={indent} onType={type} />
          {/* 16px letters on touch screens: with smaller ones an iPhone zooms the page when you tap the box. */}
          <div className="flex min-h-0 min-w-0 flex-1 font-mono text-[calc(0.8125rem*var(--code-scale))] leading-[calc(1.5rem*var(--code-scale))] pointer-coarse:text-[calc(1rem*var(--code-scale))]">
            {!wrap && (
              <pre
                ref={gutterRef}
                aria-hidden="true"
                style={{ width: gutter }}
                className="shrink-0 select-none overflow-hidden py-3 pr-3 text-right text-fg-faint"
              >
                {Array.from({ length: lineCount }, (_, i) => i + 1).join("\n")}
                {"\n\n"}
              </pre>
            )}
            {/* The coloured code lies under the box you type in, whose own letters
                are invisible. Both use the same letters and spacing, and scroll together. */}
            <div className="relative min-w-0 flex-1">
              <pre
                ref={coloursRef}
                aria-hidden="true"
                style={wrap ? { paddingLeft: `calc(${gutter} + 0.5rem)` } : undefined}
                className={`pointer-events-none absolute inset-0 overflow-hidden px-2 py-3 text-foreground ${wrap ? WRAPPED : ""}`}
              >
                {wrap ? <NumberedCode code={code} language={KIND_LANGUAGE[kind]} /> : <ColouredCode code={code} language={KIND_LANGUAGE[kind]} />}
                {"\n\n"}
              </pre>
              <textarea
                ref={boxRef}
                aria-label={t("code")}
                value={code}
                onChange={(e) => edit(e.target.value)}
                onKeyDown={onKeyDown}
                onScroll={followScroll}
                wrap={wrap ? "soft" : "off"}
                style={wrap ? { paddingLeft: `calc(${gutter} + 0.5rem)` } : undefined}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                className={`absolute inset-0 size-full resize-none bg-transparent px-2 py-3 text-transparent caret-foreground outline-none selection:bg-brand/25 selection:text-transparent ${wrap ? WRAPPED : "whitespace-pre"}`}
              />
            </div>
          </div>
        </div>

        <PaneBar className={`border-t @max-lg:hidden ${split ? "@2xl:col-start-2 @2xl:row-start-1 @2xl:border-l @2xl:border-t-0" : ""}`}>
          <span className="text-xs font-medium text-fg-muted">{resultName}</span>
        </PaneBar>

        <div
          className={`min-h-0 min-w-0 ${view === "result" ? "" : "@max-lg:hidden"} ${fill ? "" : kind === "react" || kind === "tailwind" ? "@lg:h-72" : "@lg:h-56"} ${
            split ? "border-border @2xl:col-start-2 @2xl:border-l" : ""
          }`}
        >
          {prints ? (
            <div
              role="log"
              aria-label={t("consoleOutput")}
              className="h-full overflow-auto bg-surface px-4 py-3 font-mono text-[calc(0.8125rem*var(--code-scale))] leading-[calc(1.5rem*var(--code-scale))]"
            >
              {output.map((line, i) => (
                <p key={i} className={`min-h-[1lh] ${kind === "sql" && line.level === "log" ? "whitespace-pre" : "whitespace-pre-wrap break-words"} ${LEVELS[line.level]}`}>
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
              {script && inBrowser && (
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
          ) : wholePage && !blank ? (
            inBrowser && <PagePreview key={`${run.id}-${theme}`} code={run.code} theme={theme} opening={run.id === 0} />
          ) : (
            <div className={`h-full ${blank ? "flex items-center justify-center bg-surface p-6" : "bg-white dark:bg-surface"}`}>
              {blank && <p dir="auto" className="text-center text-sm text-fg-subtle">{t("blank")}</p>}
              {!blank && inBrowser && (kind !== "react" || preview) && (
                <iframe
                  key={kind === "react" ? preview.id : `${run.id}-${theme}`}
                  title={t("resultOfCode")}
                  sandbox={WEB_SANDBOX}
                  srcDoc={
                    kind === "react"
                      ? preview.doc
                      : kind === "css"
                        ? cssDocument(run.code, theme)
                        : kind === "tailwind"
                          ? tailwindDocument(run.code, theme)
                          : webDocument(run.code, theme)
                  }
                  className="size-full"
                />
              )}
            </div>
          )}
        </div>
      </div>
      {footer}
    </Card>
  );
}

// The bar above the code, and above the result.
function PaneBar({ className = "", children }) {
  return (
    <div className={`relative flex min-h-10 min-w-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-border bg-muted/50 py-1 pl-4 pr-2 @lg:pr-3 ${className}`}>{children}</div>
  );
}

// Touch screens only: the signs code is full of, one tap away.
function SymbolKeys({ symbols, indent, onType }) {
  const t = useTranslations("editor");
  const key = "flex h-10 min-w-10 shrink-0 items-center justify-center rounded-md font-mono text-base text-foreground active:bg-accent";

  return (
    <div
      role="group"
      aria-label={t("symbols")}
      // Keeps the cursor in the code, so the phone's keyboard stays open.
      onMouseDown={(event) => event.preventDefault()}
      className="hidden shrink-0 overflow-x-auto border-b border-border px-2 [scrollbar-width:none] pointer-coarse:flex [&::-webkit-scrollbar]:hidden"
    >
      <button type="button" aria-label="Tab" onClick={() => onType(indent)} className={key}>
        <IndentIncrease />
      </button>
      {symbols.map((symbol) => (
        <button key={symbol} type="button" onClick={() => onType(symbol)} className={key}>
          {symbol}
        </button>
      ))}
    </div>
  );
}
