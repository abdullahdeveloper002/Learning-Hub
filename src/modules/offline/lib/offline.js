import { useSyncExternalStore } from "react";
import { courseHref, lessonHref } from "@/modules/learn/data/paths";

// Saves every lesson on this device, for reading without internet. What is
// saved here is handed out by the service worker in public/sw.js.
export const PAGES = "hub-pages-v1";
export const FILES = "hub-files-v1";

const APP_PAGES = ["/", "/dashboard", "/dashboard/playground", "/dashboard/settings"];
const EXTRAS = ["/api/search-index", "/manifest.webmanifest", "/icons/icon-192.png", "/python-worker.js"];
const AT_ONCE = 6;

export const lessonPaths = (courses) =>
  courses.flatMap((course) => course.lessons.map((lesson) => lessonHref(course.id, lesson.id)));

// The built files (scripts, styles, fonts) a page or a stylesheet asks for.
export function filesIn(text) {
  const direct = text.match(/\/_next\/static\/[^"'\\\s)<>]+\.(?:js|css|woff2|png|svg)/g) ?? [];
  // Stylesheets point at fonts as url(../media/name.woff2).
  const fromCss = [...text.matchAll(/url\(\.\.\/(media\/[^)"']+)\)/g)].map((match) => `/_next/static/${match[1]}`);
  return [...new Set([...direct, ...fromCss])];
}

// Downloads `courses` for offline use. A page is stored only after the files it
// needs, so every saved page works.
async function download(courses, onProgress) {
  await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
  await navigator.serviceWorker.ready;
  navigator.storage?.persist?.(); // ask the browser not to clear it to make room

  const pages = await caches.open(PAGES);
  const files = await caches.open(FILES);

  const get = async (url) => {
    const response = await fetch(url, { cache: "no-cache" });
    if (!response.ok || response.redirected) throw new Error(`${url} answered ${response.status}`);
    return response;
  };

  // Pages share most files, so each one is fetched once.
  const kept = new Map();
  const keepFile = (url) => {
    if (!kept.has(url)) kept.set(url, storeFile(url));
    return kept.get(url);
  };
  async function storeFile(url) {
    const saved = await files.match(url, { ignoreVary: true });
    const response = saved ?? (await get(url));
    if (url.endsWith(".css")) await Promise.all(filesIn(await response.clone().text()).map(keepFile));
    if (!saved) await files.put(url, response);
  }

  async function keepPage(path) {
    const response = await get(path);
    await Promise.all(filesIn(await response.clone().text()).map(keepFile));
    await pages.put(path, response);
  }

  const waiting = [...APP_PAGES, ...lessonPaths(courses)];
  const total = waiting.length;
  let done = 0;
  async function worker() {
    while (waiting.length) {
      await keepPage(waiting.shift());
      onProgress(++done, total);
    }
  }
  await Promise.all(Array.from({ length: AT_ONCE }, worker));

  for (const path of EXTRAS) await pages.put(path, await get(path));
  // A course's own address only forwards to its first lesson; do the same offline.
  for (const course of courses) {
    const first = new URL(lessonHref(course.id, course.lessons[0].id), window.location.origin);
    await pages.put(courseHref(course.id), Response.redirect(first));
  }
}

// How the download is going: null, { done, total } or { failed: true }. It is
// kept here so it carries on, and still shows, if Settings is left and reopened.
let job = null;
const listeners = new Set();

function setJob(next) {
  job = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useSaveJob = () => useSyncExternalStore(subscribe, () => job, () => null);

export async function saveLessons(courses) {
  if (job && !job.failed) return; // already running
  setJob({ done: 0, total: APP_PAGES.length + lessonPaths(courses).length });
  try {
    await download(courses, (done, total) => !job?.failed && setJob({ done, total }));
    setJob(null);
  } catch (error) {
    console.warn("Saving lessons for offline use failed:", error);
    setJob({ failed: true });
  }
}

export async function countSaved(courses) {
  if (!(await caches.has(PAGES))) return 0;
  const keys = await (await caches.open(PAGES)).keys();
  const saved = new Set(keys.map((request) => new URL(request.url).pathname));
  return lessonPaths(courses).filter((path) => saved.has(path)).length;
}

export async function removeLessons() {
  const registration = await navigator.serviceWorker.getRegistration("/");
  // The daily reminder arrives through the same service worker: keep it if that is on.
  const reminding = await registration?.pushManager?.getSubscription().catch(() => null);
  if (!reminding) await registration?.unregister();
  await Promise.all([caches.delete(PAGES), caches.delete(FILES)]);
}

// Saving needs a secure address (https or localhost) and the built site: while
// developing, the files change all the time.
export const canSave = () =>
  process.env.NODE_ENV === "production" && "serviceWorker" in navigator && "caches" in window;
