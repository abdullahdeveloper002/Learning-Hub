import { highlight } from "@/modules/learn/lib/highlight";

const COLOURS = {
  comment: "text-fg-subtle",
  tag: "text-code-keyword",
  keyword: "text-code-keyword",
  attr: "text-code-name",
  function: "text-code-name",
  string: "text-code-string",
  number: "text-code-number",
};

// The words of some code, each in its colour. Goes inside a <pre>.
export default function ColouredCode({ code, language }) {
  return highlight(code, language).map((piece, i) =>
    piece.type ? (
      <span key={i} className={COLOURS[piece.type]}>
        {piece.text}
      </span>
    ) : (
      piece.text
    ),
  );
}
