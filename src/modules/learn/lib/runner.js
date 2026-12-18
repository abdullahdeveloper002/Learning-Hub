// Runs the learner's code, always inside a sandboxed <iframe> WITHOUT
// allow-same-origin: the code can't read this site's cookies or storage, or
// call its API as you.

// What the preview of HTML / CSS code may do.
export const WEB_SANDBOX = "allow-scripts allow-forms allow-modals";

// The preview is a page of its own and can't use the app's font files, so it
// asks Google Fonts for the same two. Offline it falls back to system fonts.
export const FONTS =
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap">';
export const CODE_FONT = "'DM Mono',ui-monospace,monospace";

// How a preview looks before the learner's own CSS: the app's fonts and the text
// colour of the app's theme ("light" or "dark", the foreground of globals.css).
// The learner's CSS still wins over these defaults; :where() gives a rule no
// weight at all.
//
// A dark page has no background of its own: the frame is see-through, so the
// app's dark surface shows behind it. `color-scheme` makes the browser's own
// parts dark too: buttons, inputs, links, scrollbars.
//
// `bare` is for a page styled with Tailwind: only the theme's text colour. Tailwind
// resets margins and fonts itself, in CSS layers, and any rule out here would beat
// its classes (`font-mono` on a button would do nothing). See tailwindDocument.
function baseStyle(theme, bare = false) {
  const colour = theme === "dark" ? ":root{color-scheme:dark}:where(body){color:#e9edeb}" : ":where(body){color:#161b18}";
  if (bare) return colour;
  return (
    (theme === "dark" ? ":root{color-scheme:dark}:where(body){color:#e9edeb}" : "body{color:#161b18}") +
    "body{font-family:Poppins,system-ui,sans-serif;margin:16px}" +
    `:where(button,input,select,textarea){font-family:inherit}:where(code,pre,kbd,samp){font-family:${CODE_FONT}}`
  );
}

// Lessons are written for a white page: "background: lightblue" and nothing else
// gives dark text there. On the dark page the same box would get light text that
// nobody can read. So this script, in the dark page only, gives every box with a
// light background the dark text (and the light buttons and links) it has on a
// white page. It never changes a colour the learner wrote: its rules have no
// weight (:where), and it adds nothing to the page's HTML (the rules live in a
// style sheet of its own, and find each box by its place in the page).
const DARK_BOXES = String.raw`<script>(() => {
const LIGHT = "rgb(233, 237, 235)", DARK = "rgb(22, 27, 24)";
const PAGE = [20, 25, 23, 1]; // the app's dark surface, behind the frame
const sheet = new CSSStyleSheet();
document.adoptedStyleSheets = [sheet];
const canvas = document.createElement("canvas");
canvas.width = canvas.height = 1;
const ink = canvas.getContext("2d", { willReadFrequently: true });
const known = new Map();
// Any CSS colour as [red, green, blue, alpha].
const read = (text) => {
  if (known.size > 500) known.clear();
  if (!known.has(text)) {
    ink.clearRect(0, 0, 1, 1);
    ink.fillStyle = "#000";
    ink.fillStyle = text;
    ink.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ink.getImageData(0, 0, 1, 1).data;
    known.set(text, [r, g, b, a / 255]);
  }
  return known.get(text);
};
const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
const part = (v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const light = (c) => 0.2126 * part(c[0]) + 0.7152 * part(c[1]) + 0.0722 * part(c[2]);
const contrast = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);
const TEXT = { light: read(DARK), dark: read(LIGHT) };
const root = document.documentElement;
// The browser paints buttons and inputs itself, dark or light. Those backgrounds
// are not the learner's, so they don't count. Asked now, before the page's own
// CSS is read, and taken out again at once.
const CONTROLS = "button,input,select,textarea";
const ownPaint = new Set();
const probe = document.createElement("div");
probe.innerHTML = ["dark", "light"]
  .map((scheme) => '<div style="color-scheme:' + scheme + '"><button></button><input><input type="submit"><input type="checkbox"><select></select><textarea></textarea></div>')
  .join("");
root.appendChild(probe);
for (const el of probe.querySelectorAll(CONTROLS)) ownPaint.add(getComputedStyle(el).backgroundColor);
probe.remove();
let last = "";
let queued = false;
const later = () => {
  if (queued) return;
  queued = true;
  setTimeout(check, 60);
};
function check() {
  queued = false;
  // A colour on its way to another one says nothing yet.
  if (document.getAnimations().some((a) => /color/.test(a.transitionProperty || ""))) return later();
  const rules = [];
  let count = 0;
  // behind: the colour under this element (null when a picture hides it).
  // scheme: "dark" or "light" around it. text: the text colour it gets from its
  // parent when nobody chose one (null when somebody did).
  const visit = (el, behind, scheme, text, path) => {
    if (++count > 4000) return;
    const style = getComputedStyle(el);
    const fill = read(style.backgroundColor);
    const picture = style.backgroundImage;
    let here = behind;
    if (fill[3] > 0) here = fill[3] === 1 ? fill : behind && over(fill, behind);
    if (picture !== "none") {
      // A gradient counts as the middle of its colours. A photo could be anything.
      const stops = picture.includes("url(") ? null : picture.match(/(rgba?|color|oklch|oklab|lab|lch|hsla?)\([^()]*\)/g);
      if (stops && here) {
        const all = stops.map((stop) => over(read(stop), here));
        here = [0, 1, 2].map((i) => all.reduce((sum, c) => sum + c[i], 0) / all.length).concat(1);
      } else here = null;
    }
    const set = [];
    const painted = picture !== "none" || (fill[3] > 0 && !(el.matches(CONTROLS) && ownPaint.has(style.backgroundColor)));
    if (painted && here) {
      const fits = contrast(here, TEXT.light) > contrast(here, TEXT.dark) ? "light" : "dark";
      if (fits !== scheme) set.push("color-scheme:" + fits);
      scheme = fits;
    }
    if (style.color === LIGHT || style.color === DARK) {
      const want = scheme === "light" ? DARK : LIGHT;
      if (want !== text) set.push("color:" + want);
      text = want;
    } else if (el !== root) text = null;
    if (set.length) rules.push(":where(" + path + "){" + set.join(";") + "}");
    let place = 0;
    for (const child of el.children) {
      place += 1;
      if (child instanceof HTMLElement) visit(child, here, scheme, text, path + ">:nth-child(" + place + ")");
    }
  };
  visit(root, PAGE, "dark", LIGHT, "html");
  const css = rules.join("");
  if (css !== last) sheet.replaceSync(css);
  last = css;
}
new MutationObserver(later).observe(root, { subtree: true, childList: true, attributes: true });
addEventListener("DOMContentLoaded", check);
addEventListener("load", check);
addEventListener("resize", later);
})()</script>`;

// What goes at the top of every preview: its look, for this theme.
export function baseHead(theme = "light", bare = false) {
  return `<style>${baseStyle(theme, bare)}</style>${theme === "dark" ? DARK_BOXES : ""}`;
}

// Wraps HTML code in a small base page. <base> keeps "#" links inside the
// preview (they would otherwise load this app into it).
// `first` is put before everything else in it.
export function webDocument(code, theme = "light", first = "", bare = false) {
  const base = `${first}<meta charset="utf-8"><base href="about:srcdoc">${FONTS}${baseHead(theme, bare)}`;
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

// The Tailwind course: the same page with Tailwind's own browser build in it,
// which makes the CSS for the classes it finds (and reads <style type="text/tailwindcss">).
// It comes over the internet. Keep the version in step with package.json.
//
// The page looks as a real Tailwind page does (no margin round it), in the app's
// fonts: they are given to Tailwind as its own theme, so `font-sans` and
// `font-mono` use them and a learner's own @theme can still replace them.
const TAILWIND =
  '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.3"></script>' +
  `<style type="text/tailwindcss">@theme{--font-sans:Poppins,system-ui,sans-serif;--font-mono:${CODE_FONT}}</style>`;

export function tailwindDocument(code, theme) {
  return webDocument(code, theme, TAILWIND, true);
}

export const TIME_LIMIT_MS = 4000;
export const TIME_LIMIT_TEXT = "Stopped: the code ran for too long. Is there an endless loop?";
const LINE_LIMIT = 200;
export const LINE_LIMIT_TEXT = "More output was left out.";

// How a printed value looks. Used inside the worker and inside the playground's page.
export const FORMAT = `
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
