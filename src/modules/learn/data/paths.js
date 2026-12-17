// Addresses of courses and lessons. Safe to use in the browser: nothing here
// loads any lesson text.

// The key a lesson is saved under, e.g. "javascript/loops".
export const lessonKey = (courseId, lessonId) => `${courseId}/${lessonId}`;

export const lessonHref = (courseId, lessonId) => `/dashboard/courses/${courseId}/${lessonId}`;

export const challengeHref = (id) => `/dashboard/challenges/${id}`;

// Opens the course's first topic.
export const courseHref = (courseId) => `/dashboard/courses/${courseId}`;

// Which of `courses` and which topic a dashboard address is in, if any:
// /dashboard/courses/<course>/<lesson>
export function parseCoursePath(pathname, courses) {
  const [, , section, courseId, lessonId] = pathname.split("/");
  return { course: section === "courses" ? courses.find((course) => course.id === courseId) : undefined, lessonId };
}
