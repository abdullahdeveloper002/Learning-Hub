// What the admin page shows: how many accounts there are, which lessons are
// opened most, the "Report a mistake" messages learners send from a lesson, and
// the messages from the contact page.
import "server-only";
import { getDb } from "@/modules/account/server/db";
import { COURSES } from "@/modules/learn/data/courses";
import { lessonHref, lessonKey } from "@/modules/learn/data/paths";

export const MAX_REPORT = 1000;
const MAX_REPORTS = 500; // kept at most; a flood can't fill the database
export const MAX_MESSAGE = 2000;
export const MAX_EMAIL = 200;
const MAX_MESSAGES = 500;
const DAY_MS = 24 * 60 * 60 * 1000;

const LESSONS = new Map(
  COURSES.flatMap((course) =>
    course.lessons.map((lesson) => [
      lessonKey(course.id, lesson.id),
      { title: lesson.title, course: course.name, href: lessonHref(course.id, lesson.id) },
    ]),
  ),
);

export const knownLesson = (key) => typeof key === "string" && LESSONS.has(key);

const dayOf = (time) => new Date(time).toISOString().slice(0, 10);

// One more opening of a lesson today.
export function countView(key, now = Date.now()) {
  getDb()
    .prepare("INSERT INTO views (lesson, day, n) VALUES (?, ?, 1) ON CONFLICT(lesson, day) DO UPDATE SET n = n + 1")
    .run(key, dayOf(now));
}

// Returns false when the box is full.
export function addReport(key, text, userId, now = Date.now()) {
  const db = getDb();
  if (db.prepare("SELECT COUNT(*) AS n FROM reports").get().n >= MAX_REPORTS) return false;
  db.prepare("INSERT INTO reports (lesson, text, user_id, at) VALUES (?, ?, ?, ?)").run(key, text.trim().slice(0, MAX_REPORT), userId ?? null, now);
  return true;
}

export function removeReport(id) {
  return getDb().prepare("DELETE FROM reports WHERE id = ?").run(id).changes > 0;
}

// A message from the contact page. `email` may be empty. Returns false when the box is full.
export function addMessage(email, text, now = Date.now()) {
  const db = getDb();
  if (db.prepare("SELECT COUNT(*) AS n FROM messages").get().n >= MAX_MESSAGES) return false;
  db.prepare("INSERT INTO messages (email, text, at) VALUES (?, ?, ?)").run(email || null, text.trim().slice(0, MAX_MESSAGE), now);
  return true;
}

export function removeMessage(id) {
  return getDb().prepare("DELETE FROM messages WHERE id = ?").run(id).changes > 0;
}

export function adminStats(now = Date.now()) {
  const db = getDb();
  const one = (sql, ...values) => db.prepare(sql).get(...values).n;
  const weekAgo = now - 7 * DAY_MS;

  const lessons = db
    .prepare("SELECT lesson, SUM(n) AS opens FROM views WHERE day >= ? GROUP BY lesson ORDER BY opens DESC, lesson LIMIT 10")
    .all(dayOf(now - 30 * DAY_MS))
    .filter((row) => LESSONS.has(row.lesson))
    .map((row) => ({ ...LESSONS.get(row.lesson), opens: row.opens }));

  const reports = db
    .prepare("SELECT reports.id, reports.lesson, reports.text, reports.at, users.name FROM reports LEFT JOIN users ON users.id = reports.user_id ORDER BY reports.at DESC")
    .all()
    .map((row) => ({
      id: row.id,
      text: row.text,
      at: row.at,
      from: row.name ?? null,
      ...(LESSONS.get(row.lesson) ?? { title: row.lesson, course: "", href: null }),
    }));

  return {
    users: {
      total: one("SELECT COUNT(*) AS n FROM users"),
      fresh: one("SELECT COUNT(*) AS n FROM users WHERE created_at > ?", Math.floor(weekAgo / 1000)),
      active: one("SELECT COUNT(*) AS n FROM progress WHERE updated_at > ?", weekAgo),
    },
    opens: one("SELECT COALESCE(SUM(n), 0) AS n FROM views WHERE day >= ?", dayOf(weekAgo)),
    lessons,
    reports,
    messages: db.prepare("SELECT id, email, text, at FROM messages ORDER BY at DESC").all().map((row) => ({ ...row })),
  };
}
