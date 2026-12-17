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

function Pieces({ pieces }) {
  return pieces.map((piece, i) =>
    piece.type ? (
      <span key={i} className={COLOURS[piece.type]}>
        {piece.text}
      </span>
    ) : (
      piece.text
    ),
  );
}

// The words of some code, each in its colour. Goes inside a <pre>.
export default function ColouredCode({ code, language }) {
  return <Pieces pieces={highlight(code, language)} />;
}

// The same, with every line in a box of its own and its number in front, so the
// numbers stay right when long lines wrap. The <pre> leaves room for them on the left.
export function NumberedCode({ code, language }) {
  const lines = [[]];
  for (const { text, type } of highlight(code, language)) {
    text.split("\n").forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part) lines.at(-1).push({ text: part, type });
    });
  }
  return lines.map((pieces, i) => (
    <div key={i} className="relative min-h-[1lh]">
      <span className="absolute right-full mr-5 whitespace-nowrap text-fg-faint">{i + 1}</span>
      <Pieces pieces={pieces} />
    </div>
  ));
}
