import assert from "node:assert/strict";
import test from "node:test";
import css from "@/content/css/index";
import dsa from "@/content/dsa/index";
import git from "@/content/git/index";
import html from "@/content/html/index";
import javascript from "@/content/javascript/index";
import python from "@/content/python/index";
import react from "@/content/react/index";
import sql from "@/content/sql/index";
import { toCatalog, withLessons } from "@/modules/learn/data/catalog";
import { parseCoursePath } from "@/modules/learn/data/paths";

const content = [html, css, javascript, react, python, sql, dsa, git];

test("the browser's course list has every topic and none of the lesson text", () => {
  const full = withLessons(content);
  const small = withLessons(toCatalog(content));
  assert.deepEqual(
    small.map((course) => course.lessons.map((lesson) => [lesson.id, lesson.title, lesson.minutes])),
    full.map((course) => course.lessons.map((lesson) => [lesson.id, lesson.title, lesson.minutes])),
  );
  for (const lesson of small.flatMap((course) => course.lessons)) {
    assert.deepEqual(Object.keys(lesson), ["id", "title", "minutes"]);
  }
  // It travels with every full page load, so it has to stay small.
  const size = JSON.stringify(toCatalog(content)).length;
  assert.ok(size < 30_000, `the course list has grown to ${size} characters`);
});

test("an address is read as a course and a topic", () => {
  const courses = toCatalog(content);
  assert.equal(parseCoursePath("/dashboard/courses/css/flexbox", courses).course.name, "CSS");
  assert.equal(parseCoursePath("/dashboard/courses/css/flexbox", courses).lessonId, "flexbox");
  assert.equal(parseCoursePath("/dashboard/settings", courses).course, undefined);
});
