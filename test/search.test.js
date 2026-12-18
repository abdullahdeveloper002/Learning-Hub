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
import { buildIndex, searchLessons } from "@/modules/learn/lib/search";

const index = buildIndex([html, css, javascript, react, python, sql, dsa, git, typescript, nodejs, tailwind]);
const find = (query, limit) => searchLessons(index, query, limit).map((r) => `${r.courseId}/${r.lessonId}`);

test("every lesson can be found by its own title", () => {
  for (const { courseId, lessonId, title } of index) {
    assert.ok(find(title).includes(`${courseId}/${lessonId}`), `searching "${title}" misses ${courseId}/${lessonId}`);
  }
});

test("a lesson named like the search comes first", () => {
  assert.equal(find("loops")[0], "javascript/loops");
  assert.equal(find("flexbox")[0], "css/flexbox");
  // One or many: "string" means the Strings lesson, before "String formatting".
  assert.equal(find("string")[0], "javascript/strings");
});

test("every word has to match, so a course name narrows the search", () => {
  assert.equal(find("python lists")[0], "python/lists");
  assert.deepEqual(find("loops zzzz"), []);
});

test("a cheat sheet covers every topic, but the lesson on the topic comes before it", () => {
  assert.equal(find("typescript generics")[0], "typescript/generics");
  assert.equal(find("tailwind flexbox")[0], "tailwind/flexbox");
  assert.equal(find("node streams")[0], "nodejs/streams-and-buffers");
  // Asked for by name, the review pages are found, the one of the named course first.
  assert.equal(find("react cheat sheet")[0], "react/cheat-sheet");
  assert.equal(find("sql interview questions")[0], "sql/interview-questions");
});

test("half-typed words, capitals and both spellings of color work", () => {
  assert.ok(find("FLEXB").includes("css/flexbox"));
  assert.ok(find("color").includes("css/colors-and-text"));
  assert.ok(find("colou").includes("css/colors-and-text"));
});

test("words inside a lesson are searched, and a matching heading is named", () => {
  assert.ok(find("querySelector").some((key) => key.startsWith("javascript/dom")));
  const [first] = searchLessons(index, "escape characters");
  assert.equal(first.heading, "Escape characters");
});

test("nothing typed, or only symbols, finds nothing, and the list stays short", () => {
  assert.deepEqual(find(""), []);
  assert.deepEqual(find("  <> "), []);
  assert.equal(find("a").length, 8);
});
