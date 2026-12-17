import { getTranslations } from "next-intl/server";
import { codeLanguage, highlight } from "@/modules/learn/lib/highlight";
import CopyButton from "@/shared/components/ui/copy-button";

const NAMES = { html: "HTML", css: "CSS", js: "JavaScript", jsx: "JSX", python: "Python", sql: "SQL", terminal: "Terminal", ignore: ".gitignore", text: "Text" };
const COLOURS = {
  comment: "text-fg-subtle",
  tag: "text-code-keyword",
  keyword: "text-code-keyword",
  attr: "text-code-name",
  function: "text-code-name",
  string: "text-code-string",
  number: "text-code-number",
};

const CODE = "overflow-x-auto px-4 py-3 sm:px-6 font-mono text-[0.8125rem] leading-6 text-foreground";

// Code in a lesson: the language and a copy button on top, the coloured code
// under it, and what it prints (when there is something to print) at the bottom.
export default async function CodeBlock({ courseId, code, output, language: named }) {
  const t = await getTranslations("lesson");
  const common = await getTranslations("common");
  const language = codeLanguage(courseId, code, named);

  return (
    <div dir="ltr" className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/60 py-1 pl-4 pr-1.5 sm:pl-6">
        <span className="text-xs font-medium text-fg-muted">{NAMES[language]}</span>
        <CopyButton value={code} label={common("copyCode")} />
      </div>
      <pre className={CODE}>
        {highlight(code, language).map((piece, i) =>
          piece.type ? (
            <span key={i} className={COLOURS[piece.type]}>
              {piece.text}
            </span>
          ) : (
            piece.text
          ),
        )}
      </pre>
      {output && (
        <div className="border-t border-border bg-muted/60">
          <p className="px-4 pt-2 text-xs font-medium text-fg-muted sm:px-6">{t("output")}</p>
          <pre className={`${CODE} pt-1`}>{output}</pre>
        </div>
      )}
    </div>
  );
}
