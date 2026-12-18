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
import { checkBlocks, checkLesson, checkPictures } from "./lesson-checks.js";

const lessons = [html, css, javascript, react, python, sql, dsa, git, typescript, nodejs, tailwind].flatMap((course) =>
  course.sections.flatMap((section) =>
    section.lessons.map((lesson) => ({ at: `${course.id}/${lesson.id}`, lesson, tryIt: course.playground !== false })),
  ),
);

test("every lesson has a unique id, code to try (when its course has an editor) and a quiz with valid answers", () => {
  const seen = new Set();
  for (const { at, lesson, tryIt } of lessons) {
    assert.ok(!seen.has(at), `${at} is listed twice`);
    seen.add(at);
    checkLesson(at, lesson, tryIt);
  }
});

test("every block is a kind the lesson page can show", () => {
  for (const { at, lesson } of lessons) checkBlocks(at, lesson);
});

test("every picture has the numbers it needs to be drawn", () => {
  for (const { at, lesson } of lessons) checkPictures(at, lesson);
});
