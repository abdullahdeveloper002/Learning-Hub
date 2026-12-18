import { ChevronDown, Lightbulb } from "lucide-react";
import { getTranslations } from "next-intl/server";
import CodeBlock from "@/modules/learn/components/CodeBlock";
import Diagram from "@/modules/learn/components/Diagram";
import Rich from "@/modules/learn/components/Rich";
import { DIAGRAM_KINDS } from "@/modules/learn/lib/diagram";
import { INSET, TEXT } from "@/modules/learn/lib/inset";

// For the question of a { qa } pair: no word in it is marked as a hard word, so a
// tap on the question only opens it. The word is marked in the answer instead.
const NO_TERMS = { has: () => true, add: () => {} };

// The text of a lesson (the block kinds are described in content/index.js).
export default async function LessonBody({ courseId, blocks }) {
  // A hard word is marked the first time it shows up in the whole lesson.
  const seen = new Set();
  const t = await getTranslations("lesson");

  return (
    // No card: the text reads straight on the page; boxes are for things you use.
    <div dir="ltr" className="flex flex-col gap-4 text-[0.9375rem] leading-7 text-fg-muted">
        {blocks.map((block, i) => {
          if (typeof block === "string") {
            return (
              <p key={i} className={`text-pretty ${TEXT}`}>
                <Rich text={block} seen={seen} />
              </p>
            );
          }
          if (block.heading) {
            return (
              <h2 key={i} className={`mt-3 text-lg font-semibold text-foreground ${TEXT}`}>
                {block.heading}
              </h2>
            );
          }
          if (block.definition) {
            return (
              <div key={i} className={`rounded-lg border border-border bg-surface py-3 ${INSET}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-fg">{t("definition")}</p>
                <p className="mt-1 text-pretty text-foreground">
                  <Rich text={block.definition} seen={seen} />
                </p>
              </div>
            );
          }
          if (block.syntax || block.code) {
            return <CodeBlock key={i} courseId={courseId} code={block.syntax ?? block.code} output={block.output} language={block.language} />;
          }
          if (DIAGRAM_KINDS.some((kind) => block[kind])) {
            return <Diagram key={i} block={block} />;
          }
          if (block.list) {
            return (
              <ul key={i} className="mx-4 flex list-disc flex-col gap-2 pl-5 marker:text-brand sm:mx-6">
                {block.list.map((item, n) => (
                  <li key={n}>
                    <Rich text={item} seen={seen} />
                  </li>
                ))}
              </ul>
            );
          }
          if (block.qa) {
            // Each answer stays closed until it is asked for, so you can try your own first.
            return (
              <div key={i} className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
                {block.qa.map(([question, answer], n) => (
                  <details key={n} className="group">
                    <summary className={`flex cursor-pointer list-none items-start gap-3 py-3 font-medium text-foreground hover:bg-muted/60 [&::-webkit-details-marker]:hidden ${INSET}`}>
                      <span className="min-w-0 flex-1">
                        <Rich text={question} seen={NO_TERMS} />
                      </span>
                      <ChevronDown className="mt-1.5 size-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-180" />
                    </summary>
                    <p className={`pb-4 text-pretty ${INSET}`}>
                      <Rich text={answer} seen={seen} />
                    </p>
                  </details>
                ))}
              </div>
            );
          }
          if (block.note) {
            return (
              <div key={i} className={`flex gap-3 rounded-lg border border-brand/20 bg-brand-soft py-3 text-sm leading-6 ${INSET}`}>
                <Lightbulb className="mt-1 shrink-0 text-brand-fg" />
                <p className="min-w-0 text-foreground">
                  <span className="block font-semibold text-brand-fg">{t("tip")}</span>
                  <Rich text={block.note} seen={seen} />
                </p>
              </div>
            );
          }
          const [head, ...rows] = block.table;
          return (
            <div key={i} className="overflow-x-auto rounded-lg border border-border bg-surface">
              <table className="w-full text-left text-sm leading-6">
                <thead className="bg-muted/60 text-foreground">
                  <tr>
                    {head.map((cell, n) => (
                      <th key={n} scope="col" className="px-4 py-2 font-medium sm:first:pl-6 sm:last:pr-6">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, n) => (
                        <td key={n} className="px-4 py-2 sm:first:pl-6 sm:last:pr-6">
                          <Rich text={cell} seen={seen} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
    </div>
  );
}
