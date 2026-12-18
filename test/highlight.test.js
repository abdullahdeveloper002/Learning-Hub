import assert from "node:assert/strict";
import test from "node:test";
import css from "@/content/css/index";
import dsa from "@/content/dsa/index";
import git from "@/content/git/index";
import html from "@/content/html/index";
import javascript from "@/content/javascript/index";
import nodejs from "@/content/nodejs/index";
import python from "@/content/python/index";
import react from "@/content/react/index";
import sql from "@/content/sql/index";
import tailwind from "@/content/tailwind/index";
import typescript from "@/content/typescript/index";
import { codeLanguage, highlight } from "@/modules/learn/lib/highlight";

const join = (pieces) => pieces.map((piece) => piece.text).join("");
const typed = (code, language) => highlight(code, language).filter((p) => p.type).map((p) => `${p.type}:${p.text}`);

test("colouring never changes the code of any lesson", () => {
  for (const course of [html, css, javascript, react, python, sql, dsa, git, typescript, nodejs, tailwind]) {
    for (const lesson of course.sections.flatMap((section) => section.lessons)) {
      for (const block of lesson.body) {
        const code = block.syntax ?? block.code;
        if (code) assert.equal(join(highlight(code, codeLanguage(course.id, code, block.language))), code, `${course.id}/${lesson.id}`);
      }
    }
  }
});

test("colours tags, attributes and values", () => {
  assert.deepEqual(typed('<rect x="10" />', "html"), ["tag:<rect", "attr:x", 'string:"10"', "tag:/>"]);
});

test("colours the CSS and JavaScript inside a page", () => {
  const found = typed("<style>p { color: red; }</style>\n<script>const a = 1;</script>", "html");
  assert.ok(found.includes("attr:color"));
  assert.ok(found.includes("keyword:const"));
});

test("colours every line of terminal commands", () => {
  assert.deepEqual(typed('# save it\ngit add .\ngit commit -m "First" # done\nnpm run dev --open', "terminal"), [
    "comment:# save it",
    "keyword:git",
    "keyword:git",
    "attr:-m",
    'string:"First"',
    "comment:# done",
    "keyword:npm",
    "attr:--open",
  ]);
  assert.deepEqual(typed("# logs\n*.log\n!keep.log", "ignore"), ["comment:# logs", "keyword:!"]);
});

test("an apostrophe in text does not start a string", () => {
  assert.deepEqual(typed("<p>Don't stop, it's fine</p>", "jsx"), ["tag:<p", "tag:</p"]);
});
