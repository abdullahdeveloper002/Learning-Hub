// Runs the learner's code, always inside a sandboxed <iframe> WITHOUT
// allow-same-origin: the code can't read this site's cookies or storage, or
// call its API as you.

// What the preview of HTML / CSS code may do.
export const WEB_SANDBOX = "allow-scripts allow-forms allow-modals";

// The preview is a page of its own and can't use the app's font files, so it
// asks Google Fonts for the same two. Offline it falls back to system fonts.
export const FONTS =
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Droid+Sans+Mono&display=swap">';
export const CODE_FONT = "'Droid Sans Mono',ui-monospace,monospace";

// How a preview looks before the learner's own CSS: the app's fonts, and the
// page and text colours of the app's theme ("light" or "dark", the surface and
// foreground of globals.css). In the dark theme `color-scheme` also makes the
// browser's own parts dark: buttons, inputs, links, scrollbars.
// The learner's CSS still wins over these defaults; :where() gives the code and
// form control rule no weight at all.
export function baseStyle(theme = "light") {
  const colours = theme === "dark" ? "color:#e9edeb;background:#141917" : "color:#161b18";
  return (
    (theme === "dark" ? ":root{color-scheme:dark}" : "") +
    `body{font-family:Poppins,system-ui,sans-serif;margin:16px;${colours}}` +
    `:where(button,input,select,textarea){font-family:inherit}:where(code,pre,kbd,samp){font-family:${CODE_FONT}}`
  );
}

// Wraps HTML code in a small base page. <base> keeps "#" links inside the
// preview (they would otherwise load this app into it).
// `first` is put before everything else in it.
export function webDocument(code, theme = "light", first = "") {
  const base = `${first}<meta charset="utf-8"><base href="about:srcdoc">${FONTS}<style>${baseStyle(theme)}</style>`;
  // A real <head> tag, not <header>.
  const head = /<head(\s[^>]*)?>/i;
  return head.test(code)
    ? code.replace(head, (tag) => tag + base)
    : `<!DOCTYPE html>${base}${code}`;
}

// The page a CSS lesson styles.
const CSS_SAMPLE = `<h1>Sample page</h1>
<p>Your CSS styles this page.</p>
<div class="card">
  <h2>A card</h2>
  <p>It has the class <code>card</code>.</p>
  <button>A button</button>
</div>
<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ul>`;

export function cssDocument(code, theme) {
  return webDocument(`<style>${code}</style>${CSS_SAMPLE}`, theme);
}

export const TIME_LIMIT_MS = 4000;
export const TIME_LIMIT_TEXT = "Stopped: the code ran for too long. Is there an endless loop?";
const LINE_LIMIT = 200;
export const LINE_LIMIT_TEXT = "More output was left out.";

// How a printed value looks. Used inside the worker and inside the playground's page.
const FORMAT = `
const format = (value) => {
  if (typeof value === "string") return value;
  if (value instanceof Error) return value.name + ": " + value.message;
  if (typeof value !== "object" || value === null) return String(value);
  try {
    return JSON.stringify(value, (key, item) => {
      if (item instanceof Map) return Object.fromEntries(item);
      if (item instanceof Set) return [...item];
      if (typeof item === "bigint" || (typeof item === "number" && !isFinite(item))) return String(item);
      return item;
    });
  } catch {
    return String(value);
  }
};
`;

// Runs in a worker, so a long loop never freezes the page.
const WORKER = `${FORMAT}
let lines = 0;
const send = (level, args) => {
  lines += 1;
  if (lines <= ${LINE_LIMIT}) postMessage({ type: "log", level, text: args.map(format).join(" ") });
  else if (lines === ${LINE_LIMIT} + 1) postMessage({ type: "log", level: "warn", text: "${LINE_LIMIT_TEXT}" });
};
for (const level of ["log", "info", "warn", "error"]) console[level] = (...args) => send(level, args);
console.table = (value) => send("log", [value]);
self.onunhandledrejection = (event) => send("error", [event.reason]);
self.onmessage = async (event) => {
  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    await new AsyncFunction(event.data)();
  } catch (error) {
    send("error", [error]);
  }
  postMessage({ type: "done" });
};
`;

// The hidden page that starts a fresh worker for every run, and stops one
// that takes too long.
export const JS_RUNNER_DOC = `<!DOCTYPE html><script>
let worker;
let timer;
addEventListener("message", (event) => {
  if (event.source !== parent) return;
  const { code, run } = event.data;
  worker?.terminate();
  clearTimeout(timer);
  const url = URL.createObjectURL(new Blob([${JSON.stringify(WORKER)}], { type: "text/javascript" }));
  worker = new Worker(url);
  const send = (message) => parent.postMessage({ run, ...message }, "*");
  timer = setTimeout(() => {
    worker.terminate();
    send({ type: "log", level: "error", text: "${TIME_LIMIT_TEXT}" });
    send({ type: "done" });
  }, ${TIME_LIMIT_MS});
  worker.onmessage = (reply) => {
    if (reply.data.type === "done") clearTimeout(timer);
    send(reply.data);
  };
  worker.onerror = (error) => {
    clearTimeout(timer);
    send({ type: "log", level: "error", text: error.message || "The code could not run." });
    send({ type: "done" });
  };
  worker.postMessage(code);
});
</script>`;

// Goes first in the playground's page: sends what it prints, and its errors, to
// PagePreview, and says when the page is ready.
const PAGE_CONSOLE = `<script>(() => {
${FORMAT}
const host = window.parent; // a learner may well name something "parent"
const tell = (type, more) => host.postMessage({ type, ...more }, "*");
// Part of the page is shown as its HTML, like in the browser's own tools.
const show = (value) => {
  if (value instanceof Element) return value.outerHTML.slice(0, 500);
  if (value instanceof NodeList || value instanceof HTMLCollection) return "[" + [...value].map(show).join(", ") + "]";
  return format(value);
};
let lines = 0;
const send = (level, args) => {
  lines += 1;
  if (lines <= ${LINE_LIMIT}) tell("log", { level, text: args.map(show).join(" ") });
  else if (lines === ${LINE_LIMIT} + 1) tell("more");
};
for (const level of ["log", "info", "warn", "error"]) {
  const own = console[level];
  console[level] = (...args) => { own(...args); send(level, args); };
}
console.table = (value) => send("log", [value]);
addEventListener("error", (event) => { if (event.message) send("error", [event.message]); });
addEventListener("unhandledrejection", (event) => send("error", [event.reason]));
addEventListener("DOMContentLoaded", () => tell("ready"));
})()</script>`;

// A page of the playground, with its console.
export function pageDocument(code, theme) {
  // Scripts wait for style files, so here the fonts load on the side: slow
  // internet must not look like code that never ends.
  const fonts = FONTS.replace("<link ", `<link media="print" onload="this.media='all'" `);
  return webDocument(code, theme, PAGE_CONSOLE).replace(FONTS, () => fonts);
}
