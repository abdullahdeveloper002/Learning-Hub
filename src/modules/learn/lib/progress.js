"use client";

import { useSyncExternalStore } from "react";
import { lessonHref, lessonKey } from "@/modules/learn/data/paths";
import { readStored, writeStored } from "@/shared/lib/storage";

// What the learner has done. It is kept in this browser (localStorage):
// { done: { "html/lists": "2026-12-10" }, days: [...], last,
//   scores: { "html/lists": { right, total, missed: [questionNumbers] } },
//   saved: ["html/lists"], notes: { "html/lists": "text" },
//   challenges: { "js-double": "2026-12-10" } }.

const EMPTY = { done: {}, days: [], last: null, scores: {}, saved: [], notes: {}, challenges: {} };
export const MAX_NOTE = 2000;
const STORAGE_KEY = "learn-progress";

const listeners = new Set();
let cache = null; // { raw, value }, so an unchanged record keeps its identity

// Work saved while the app still had accounts had the account id in its name
// ("learn-progress:<id>", "learn-playground:<id>:css"). Take it over, so nothing a learner did is lost.
function adoptAccountWork() {
  try {
    const old = Object.keys(localStorage)
      .filter((key) => /^learn-(?:(?:progress|seen):|playground:[^:]+:)/.test(key))
      // The fullest record wins if there was more than one account.
      .sort((a, b) => localStorage.getItem(b).length - localStorage.getItem(a).length);
    for (const key of old) {
      const [name, , ...rest] = key.split(":");
      const plain = [name, ...rest].join(":");
      if (localStorage.getItem(plain) === null) localStorage.setItem(plain, localStorage.getItem(key));
      localStorage.removeItem(key);
    }
  } catch {}
}
if (typeof window !== "undefined") adoptAccountWork();

function read() {
  const raw = readStored(STORAGE_KEY);
  if (cache && cache.raw === raw) return cache.value;

  let value = EMPTY;
  try {
    if (raw) value = withMissed({ ...EMPTY, ...JSON.parse(raw) });
  } catch {
    // A damaged record is treated as empty.
  }
  cache = { raw, value };
  return value;
}

// Scores saved before Practice existed have no list of missed questions.
function withMissed(progress) {
  const scores = Object.entries(progress.scores ?? {}).filter(([, score]) => score && typeof score === "object");
  if (scores.length === Object.keys(progress.scores ?? {}).length && scores.every(([, score]) => Array.isArray(score.missed))) return progress;
  return {
    ...progress,
    scores: Object.fromEntries(scores.map(([key, score]) => [key, Array.isArray(score.missed) ? score : { ...score, missed: [] }])),
  };
}

function write(value) {
  writeStored(STORAGE_KEY, value && JSON.stringify(value));
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // changes made in another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

// The date here, not in UTC, as "2026-12-10".
function day(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const withToday = (days) => (days.includes(day()) ? days : [...days, day()]);

// Opening a lesson: it becomes the one to continue from.
export function visitLesson(key) {
  const progress = read();
  if (progress.last === key && progress.days.includes(day())) return;
  write({ ...progress, last: key, days: withToday(progress.days) });
}

export function setLessonDone(key, done) {
  const progress = read();
  const next = { ...progress.done };
  if (done) next[key] = day();
  else delete next[key];
  write({ ...progress, done: next, days: withToday(progress.days) });
}

// A lesson quiz that was answered to the end: what you got, and which questions
// you missed (they go to Practice).
export function recordQuiz(key, right, total, missed) {
  const progress = read();
  write({ ...progress, scores: { ...progress.scores, [key]: { right, total, missed } }, days: withToday(progress.days) });
}

// A wrong answer in a quiz that isn't finished yet: the question goes to Practice
// at once, also when the learner leaves the lesson before the last question.
export function addMissed(key, question, total) {
  const progress = read();
  const score = progress.scores[key];
  if (score?.missed.includes(question)) return;
  const missed = [...(score?.missed ?? []), question].sort((a, b) => a - b);
  // No finished quiz yet: `right` stays 0, and Quiz.js doesn't show it as a score.
  const next = score ? { ...score, right: Math.min(score.right, score.total - missed.length), missed } : { right: 0, total, missed };
  write({ ...progress, scores: { ...progress.scores, [key]: next }, days: withToday(progress.days) });
}

// Practice: a missed question answered right is cleared.
export function clearMissed(key, question) {
  const progress = read();
  const score = progress.scores[key];
  if (!score?.missed.includes(question)) return;
  const missed = score.missed.filter((n) => n !== question);
  write({
    ...progress,
    scores: { ...progress.scores, [key]: { ...score, right: Math.min(score.total, score.right + 1), missed } },
    days: withToday(progress.days),
  });
}

export function toggleSaved(key) {
  const progress = read();
  const saved = progress.saved.includes(key) ? progress.saved.filter((item) => item !== key) : [...progress.saved, key];
  write({ ...progress, saved });
}

export function setNote(key, text) {
  const progress = read();
  const notes = { ...progress.notes };
  if (text.trim()) notes[key] = text.slice(0, MAX_NOTE);
  else delete notes[key];
  write({ ...progress, notes });
}

export function solveChallenge(id) {
  const progress = read();
  if (progress.challenges[id]) return;
  write({ ...progress, challenges: { ...progress.challenges, [id]: day() }, days: withToday(progress.days) });
}

// Lessons, quiz scores and the streak start again. Saved lessons, notes and solved
// challenges stay: the question before it doesn't mention them.
export function resetProgress() {
  const { saved, notes, challenges } = read();
  write({ ...EMPTY, saved, notes, challenges });
}

// Clear one course only. The streak and the other courses stay.
export function resetCourse(course) {
  const progress = read();
  const mine = new Set(course.lessons.map((lesson) => lessonKey(course.id, lesson.id)));
  const done = Object.fromEntries(Object.entries(progress.done).filter(([key]) => !mine.has(key)));
  const scores = Object.fromEntries(Object.entries(progress.scores).filter(([key]) => !mine.has(key)));
  write({ ...progress, done, scores, last: mine.has(progress.last) ? null : progress.last });
}

// Two records joined (account sync, restoring a backup): nothing of either is
// lost. `a` wins where both have the same thing.
export function joinProgress(a, b) {
  const first = { ...EMPTY, ...(a ?? {}) };
  const second = { ...EMPTY, ...(b ?? {}) };
  const later = (x = {}, y = {}) => {
    const all = { ...y };
    for (const [key, date] of Object.entries(x)) all[key] = all[key] && all[key] > date ? all[key] : date;
    return all;
  };
  return {
    done: later(first.done, second.done),
    days: [...new Set([...first.days, ...second.days])].sort(),
    last: first.last ?? second.last ?? null,
    scores: { ...second.scores, ...first.scores },
    saved: [...new Set([...first.saved, ...second.saved])],
    notes: { ...second.notes, ...first.notes },
    challenges: later(first.challenges, second.challenges),
  };
}

// A backup file's contents, checked: only the shapes we know, nothing else.
export function cleanProgress(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const isDate = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const isKey = (k) => typeof k === "string" && k.length < 80;
  const object = (o) => (o && typeof o === "object" && !Array.isArray(o) ? Object.entries(o) : []);
  const dates = (o) => Object.fromEntries(object(o).filter(([k, v]) => isKey(k) && isDate(v)));
  const scores = {};
  for (const [key, v] of object(data.scores)) {
    if (!isKey(key) || !v || !Number.isInteger(v.right) || !Number.isInteger(v.total) || !Array.isArray(v.missed)) continue;
    scores[key] = { right: v.right, total: v.total, missed: v.missed.filter((n) => Number.isInteger(n) && n >= 0) };
  }
  const notes = {};
  for (const [key, v] of object(data.notes)) {
    if (isKey(key) && typeof v === "string" && v.trim()) notes[key] = v.slice(0, MAX_NOTE);
  }
  return {
    done: dates(data.done),
    days: Array.isArray(data.days) ? data.days.filter(isDate) : [],
    last: isKey(data.last) ? data.last : null,
    scores,
    saved: Array.isArray(data.saved) ? data.saved.filter(isKey) : [],
    notes,
    challenges: dates(data.challenges),
  };
}

// For the account sync (account/lib/sync.js): read and replace the whole record.
export const currentProgress = read;
export const replaceProgress = write;
export const subscribeProgress = subscribe;

// `ready` is false on the server and for the first paint, when nothing is known yet.
export function useProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => null);
  return { ready: progress !== null, ...(progress ?? EMPTY) };
}

export function courseStats(course, done) {
  const finished = course.lessons.filter((lesson) => done[lessonKey(course.id, lesson.id)]).length;
  const total = course.lessons.length;
  return { finished, total, percent: Math.round((finished / total) * 100) };
}

// How many days in a row, counting back from today (or yesterday, so the
// streak isn't "lost" before today's lesson).
export function streak(days) {
  const seen = new Set(days);
  let offset = seen.has(day()) ? 0 : -1;
  let count = 0;
  while (seen.has(day(offset))) {
    count += 1;
    offset -= 1;
  }
  return count;
}

// Where a course opens: the topic to carry on with, or its first one.
export function resumeHref(course, progress) {
  return lessonHref(course.id, (nextLesson(progress, [course])?.lesson ?? course.lessons[0]).id);
}

// Where "Continue" should go: the lesson you were on if it isn't finished,
// else the next unfinished one in that course, else the first unfinished one.
// null when everything is done.
function nextLesson({ done, last }, courses) {
  const all = courses.flatMap((course) =>
    course.lessons.map((lesson) => ({ course, lesson, key: lessonKey(course.id, lesson.id) })),
  );
  const from = Math.max(
    0,
    all.findIndex((item) => item.key === last),
  );
  return [...all.slice(from), ...all.slice(0, from)].find((item) => !done[item.key]) ?? null;
}

// The "carry on" link, shared by the sidebar button and the header bell.
export function continueTarget(progress, courses) {
  const next = nextLesson(progress, courses);
  return {
    next,
    href: next ? lessonHref(next.course.id, next.lesson.id) : "/dashboard/playground",
    started: Object.keys(progress.done).length > 0,
  };
}
