// The service worker: it lets saved lessons open without internet, and shows
// the daily reminder. It is only installed when someone presses "Save lessons"
// in Settings (see src/modules/offline/lib/offline.js, which uses the same two
// names) or turns the reminder on there (src/modules/reminder/lib/reminder.js).
const PAGES = "hub-pages-v1";
const FILES = "hub-files-v1";

// Other addresses a saved copy is useful for.
const EXTRAS = ["/api/search-index", "/manifest.webmanifest", "/icon.svg", "/favicon.ico", "/icons/icon-192.png", "/python-worker.js"];

// One saved copy per address, whatever headers or "?..." it was asked with.
const ANY = { ignoreSearch: true, ignoreVary: true };

const NOT_SAVED = `<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>No internet</title><style>body{font:16px/1.6 system-ui,sans-serif;margin:0;padding:48px 24px;text-align:center;color-scheme:light dark}</style>
<h1>No internet</h1><p>This page is not saved on this device.</p><p><a href="/dashboard">Go to the dashboard</a></p>`;

// Shown if the reminder's words can't be fetched.
const REMINDER = { title: "Time to learn", body: "You have not studied today. One short lesson keeps your streak going." };

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (url.pathname.startsWith("/_next/static/")) return event.respondWith(savedFirst(request));

  const page = request.mode === "navigate" && !url.pathname.startsWith("/api/");
  if (page || EXTRAS.includes(url.pathname)) event.respondWith(networkFirst(event, url.pathname));
});

// A file Next.js built gets a new name whenever it changes, so a saved copy is
// never out of date. Only files the server marks "immutable" are kept, which
// leaves the changing files of `npm run dev` alone.
async function savedFirst(request) {
  const cache = await caches.open(FILES);
  const saved = await cache.match(request, { ignoreVary: true });
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok && response.headers.get("cache-control")?.includes("immutable")) {
    cache.put(request, response.clone()).catch(() => {});
  }
  return response;
}

// Pages come from the internet when there is one, and refresh the saved copy.
// Without it, the saved copy is used.
async function networkFirst(event, path) {
  const cache = await caches.open(PAGES);
  try {
    const response = await fetch(event.request);
    // Nothing new is saved here: that is the Save button's job.
    if (response.ok && !response.redirected && (await cache.match(path, ANY))) {
      event.waitUntil(cache.put(path, response.clone()).catch(() => {}));
    }
    return response;
  } catch (error) {
    const saved = await cache.match(path, ANY);
    if (saved) return saved;
    if (event.request.mode !== "navigate") throw error;
    return new Response(NOT_SAVED, { headers: { "content-type": "text/html; charset=utf-8" } });
  }
}

// The daily reminder. The push itself carries no text: the words are fetched, in
// the learner's language. One reminder replaces the last (same tag).
self.addEventListener("push", (event) => {
  const words = fetch("/api/push/message", { cache: "no-store" })
    .then((response) => (response.ok ? response.json() : REMINDER))
    .catch(() => REMINDER);
  event.waitUntil(
    words.then(({ title, body }) =>
      self.registration.showNotification(title, { body, icon: "/icons/icon-192.png", badge: "/icons/icon-192.png", tag: "study-reminder" }),
    ),
  );
});

// Tapping it opens the dashboard: in a window that is already open, if there is one.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((windows) => {
      const open = windows.find((client) => new URL(client.url).origin === self.location.origin);
      return open ? open.focus() : self.clients.openWindow("/dashboard");
    }),
  );
});
