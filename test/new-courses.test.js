// The TypeScript, Node.js and Tailwind CSS courses, and the review pages
// (cheat sheet, interview questions) at the end of every course.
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
import { tailwindDocument, webDocument } from "@/modules/learn/lib/runner";
import { runCode, unknownClasses } from "./lesson-checks.js";

const ALL = [html, css, javascript, react, python, sql, dsa, git, typescript, nodejs, tailwind];
const lessonsOf = (course) => course.sections.flatMap((section) => section.lessons);
const blocksOf = (lesson) => lesson.body.filter((block) => typeof block !== "string");

test("every course ends with its cheat sheet and its interview questions", () => {
  for (const course of ALL) {
    const lessons = lessonsOf(course);
    assert.deepEqual(lessons.slice(-2).map((lesson) => lesson.id), ["cheat-sheet", "interview-questions"], course.id);

    // Eleven pages called just "Interview questions" could not be told apart in search or in a shared link.
    assert.match(lessons.at(-1).title, /^\S.* interview questions$/, course.id);

    const questions = blocksOf(lessons.at(-1)).flatMap((block) => block.qa ?? []);
    assert.ok(questions.length >= 20, `${course.id}: only ${questions.length} interview questions`);
    assert.equal(new Set(questions.map(([question]) => question)).size, questions.length, `${course.id}: a question is asked twice`);
    assert.ok(blocksOf(lessons.at(-2)).filter((block) => block.table).length >= 4, `${course.id}: the cheat sheet needs its tables`);
  }
});

test("TypeScript examples print exactly what the lesson says", async () => {
  for (const lesson of lessonsOf(typescript)) {
    const at = `typescript/${lesson.id}`;
    for (const block of blocksOf(lesson)) {
      if (!block.code || block.output === undefined || (block.language && block.language !== "ts")) continue;
      assert.equal(await runCode(block.code, { typescript: true }), block.output, `${at}:\n${block.code}`);
    }
    // The editor runs the code as one script: no modules, and it has to show something.
    assert.doesNotMatch(lesson.code, /^\s*(?:import|export)\s/m, at);
    const printed = await runCode(lesson.code, { typescript: true });
    assert.ok(printed, `${at}: the editor code prints nothing`);
    assert.doesNotMatch(printed, /^\w*Error: /m, `${at}: the editor code fails`);
  }
});

test("every class in a Tailwind example is one Tailwind really has", async () => {
  for (const lesson of lessonsOf(tailwind)) {
    const pages = [lesson.code, ...blocksOf(lesson).filter((block) => block.code && /^\s*</.test(block.code) && (!block.language || block.language === "html")).map((block) => block.code)];
    for (const page of pages) assert.deepEqual(await unknownClasses(page), [], `tailwind/${lesson.id}`);
    assert.doesNotMatch(JSON.stringify(lesson), /gradient/i, `tailwind/${lesson.id}: no gradients on this site`);
  }
});

test("Node.js lessons have no editor, and use ES modules once they are taught", () => {
  assert.equal(nodejs.playground, false);
  const lessons = lessonsOf(nodejs);
  const from = lessons.findIndex((lesson) => lesson.id === "es-modules");
  assert.ok(from > 0);
  for (const [index, lesson] of lessons.entries()) {
    assert.equal(lesson.code, undefined, `nodejs/${lesson.id}`);
    if (index <= from || /cheat-sheet|interview-questions/.test(lesson.id)) continue;
    for (const block of blocksOf(lesson)) {
      if (block.code && !block.language) assert.doesNotMatch(block.code, /\brequire\(/, `nodejs/${lesson.id} uses require`);
    }
  }
});

test("the Tailwind preview loads Tailwind first and has no rule of its own that beats a class", () => {
  const doc = tailwindDocument('<p class="font-mono">Hi</p>', "dark");
  assert.ok(doc.indexOf("@tailwindcss/browser@") < doc.indexOf("<p class"), "Tailwind is there before the page");
  assert.match(doc, /@theme\{--font-sans:Poppins/, "the app's fonts are Tailwind's theme fonts");
  // A rule outside Tailwind's layers wins over every class, so there is only the theme's text colour.
  const own = doc.match(/<style>([^<]*)<\/style>/)[1];
  assert.equal(own, ":root{color-scheme:dark}:where(body){color:#e9edeb}");
  // Other previews keep their margin and fonts.
  assert.match(webDocument("<p>Hi</p>"), /body\{font-family:Poppins,system-ui,sans-serif;margin:16px\}/);
});

test("TypeScript code is coloured as TypeScript", () => {
  assert.equal(codeLanguage("typescript", "let age: number = 20;"), "ts");
  const typed = highlight("interface User { name: string }", "ts").filter((piece) => piece.type).map((piece) => `${piece.type}:${piece.text}`);
  assert.ok(typed.includes("keyword:interface") && typed.includes("keyword:string"), typed.join(" "));
  assert.equal(codeLanguage("tailwind", '<div class="p-4"></div>'), "html");
  assert.equal(codeLanguage("tailwind", '@import "tailwindcss";'), "css");
});
