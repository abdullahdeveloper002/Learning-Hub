// The courses with everything in them, and the helpers around them. The lessons
// themselves are written in src/content/, one folder per course and one file
// per topic.
//
// Server only: this loads the text of every lesson. The browser gets the small
// list (useCatalog) and the one lesson that is open, and nothing else. Importing
// this from a "use client" file stops the build.
import "server-only";
import content from "@/content";
import { toCatalog, withLessons } from "@/modules/learn/data/catalog";

export const COURSES = withLessons(content);

// The small list, for CatalogProvider.
export const CATALOG = toCatalog(content);

export function findCourse(courseId) {
  return COURSES.find((course) => course.id === courseId);
}

// How a lesson's code runs: "web" shows it as a page, "js" and "py" show what
// it prints, "sql" prints the rows it finds, "react" renders components. A course with `playground: false` (Git:
// commands cannot run in a browser) has no editor, so this is null.
const KINDS = { javascript: "js", dsa: "js", python: "py", react: "react", sql: "sql" };

export function runKind(course, lesson) {
  if (course.playground === false) return null;
  return lesson.kind ?? KINDS[course.id] ?? "web";
}

// The lessons before and after this one in its course, and the heading it is under.
export function neighbours(course, lessonId) {
  const index = course.lessons.findIndex((lesson) => lesson.id === lessonId);
  const lesson = course.lessons[index];
  return {
    index,
    lesson,
    section: course.sections.find((section) => section.lessons.includes(lesson))?.title,
    previous: course.lessons[index - 1],
    next: course.lessons[index + 1],
  };
}
