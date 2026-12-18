// The weekly leaderboard. Points come from the progress a learner saves to their
// account: every lesson finished and every challenge solved this week. The week
// runs Monday to Sunday (UTC) and then starts again from zero.
import "server-only";
import challenges from "@/content/challenges";
import { getDb } from "@/modules/account/server/db";
import { COURSES } from "@/modules/learn/data/courses";
import { lessonKey } from "@/modules/learn/data/paths";

export const LESSON_POINTS = 10;
export const CHALLENGE_POINTS = 20;
const TOP = 20;
const KEEP_WEEKS = 8;

// Only real lessons and challenges count, whatever a browser sends.
const LESSONS = new Set(COURSES.flatMap((course) => course.lessons.map((lesson) => lessonKey(course.id, lesson.id))));
const CHALLENGES = new Set(challenges.map((challenge) => challenge.id));

const iso = (date) => date.toISOString().slice(0, 10);

// The Monday of the week `now` is in, as "2026-12-14". `back` weeks earlier if given.
export function weekStart(now = new Date(), back = 0) {
  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7) - back * 7);
  return iso(date);
}

// This week's points in a progress record ({ done, challenges }: name -> date).
export function weekPoints(data, now = new Date()) {
  const from = weekStart(now);
  // A learner's own date can be one day ahead of UTC, never more.
  const to = iso(new Date(now.getTime() + 24 * 60 * 60 * 1000));
  const count = (dates, known) =>
    Object.entries(dates && typeof dates === "object" ? dates : {}).filter(
      ([name, date]) => known.has(name) && typeof date === "string" && date >= from && date <= to,
    ).length;
  return count(data?.done, LESSONS) * LESSON_POINTS + count(data?.challenges, CHALLENGES) * CHALLENGE_POINTS;
}

// Called whenever progress is saved to an account.
export function saveScore(userId, data, now = new Date()) {
  const db = getDb();
  db.prepare("DELETE FROM scores WHERE week < ?").run(weekStart(now, KEEP_WEEKS));
  db.prepare(
    "INSERT INTO scores (user_id, week, points) VALUES (?, ?, ?) ON CONFLICT(user_id, week) DO UPDATE SET points = excluded.points",
  ).run(userId, weekStart(now), weekPoints(data, now));
}

// "Muhammad Abdullah" is shown to other learners as "Muhammad A.".
export function shortName(name) {
  const [first = "", ...rest] = String(name).trim().split(/\s+/);
  const last = rest.at(-1);
  return `${first.slice(0, 24)}${last ? ` ${[...last][0].toUpperCase()}.` : ""}`;
}

// The top learners of the week, and where `userId` stands (place is null with no points yet).
export function leaderboard(userId, now = new Date()) {
  const db = getDb();
  const week = weekStart(now);
  const top = db
    .prepare(
      "SELECT users.id, users.name, scores.points FROM scores JOIN users ON users.id = scores.user_id WHERE scores.week = ? AND scores.points > 0 ORDER BY scores.points DESC, scores.user_id LIMIT ?",
    )
    .all(week, TOP)
    .map((row, index) => ({ place: index + 1, name: shortName(row.name), points: row.points, you: row.id === userId }));

  const points = db.prepare("SELECT points FROM scores WHERE user_id = ? AND week = ?").get(userId, week)?.points ?? 0;
  const ahead = db
    .prepare("SELECT COUNT(*) AS n FROM scores WHERE week = ? AND (points > ? OR (points = ? AND user_id < ?))")
    .get(week, points, points, userId).n;
  return { week, top, you: { points, place: points > 0 ? ahead + 1 : null } };
}
