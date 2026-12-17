import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import css from "@/content/css/index";
import dsa from "@/content/dsa/index";
import git from "@/content/git/index";
import html from "@/content/html/index";
import javascript from "@/content/javascript/index";
import python from "@/content/python/index";
import react from "@/content/react/index";
import sql from "@/content/sql/index";
import { withLessons } from "@/modules/learn/data/catalog";
import { FILES, PAGES, filesIn, lessonPaths } from "@/modules/offline/lib/offline";

// The service worker can't import the app's code, so it repeats the two names.
// If they ever differ, saving still "works" but nothing opens without internet.
test("the service worker reads the same two stores the Save button fills", () => {
  const worker = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");
  assert.ok(worker.includes(`const PAGES = "${PAGES}";`));
  assert.ok(worker.includes(`const FILES = "${FILES}";`));
});

test("every lesson is on the list to save, once", () => {
  const courses = withLessons([html, css, javascript, react, python, sql, dsa, git]);
  const paths = lessonPaths(courses);
  assert.equal(paths.length, courses.reduce((total, course) => total + course.lessons.length, 0));
  assert.equal(new Set(paths).size, paths.length);
});

test("the files a page or stylesheet needs are found", () => {
  const html = String.raw`<script src="/_next/static/chunks/a-1.js"></script><link href="/_next/static/chunks/b.css">
    <script>self.__next_f.push([1,"[\"/_next/static/chunks/a-1.js\",\"/_next/static/chunks/c~2.js\"]"])</script>`;
  assert.deepEqual(filesIn(html), ["/_next/static/chunks/a-1.js", "/_next/static/chunks/b.css", "/_next/static/chunks/c~2.js"]);
  assert.deepEqual(filesIn("src:url(../media/f.woff2)format('woff2')"), ["/_next/static/media/f.woff2"]);
});
