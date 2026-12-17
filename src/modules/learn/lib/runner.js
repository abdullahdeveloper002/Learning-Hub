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

// Wraps HTML code in a small base page. <base> keeps "#" links inside the
// preview (they would otherwise load this app into it). The learner's own CSS
// still wins over these defaults; :where() gives the code and form control
// rule no weight at all.
export function webDocument(code) {
  const base =
    `<meta charset="utf-8"><base href="about:srcdoc">${FONTS}` +
    "<style>body{font-family:Poppins,system-ui,sans-serif;margin:16px;color:#161b18}" +
    `:where(button,input,select,textarea){font-family:inherit}:where(code,pre,kbd,samp){font-family:${CODE_FONT}}</style>`;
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

export function cssDocument(code) {
  return webDocument(`<style>${code}</style>${CSS_SAMPLE}`);
}

// The playground's index.html with its style.css: the CSS goes in where the page
// links to it. No <link> to style.css means no styles, as on a real website.
export function linkedDocument(html, css) {
  return webDocument(
    html.replace(/<link\b[^>]*>/gi, (tag) =>
      /\brel\s*=\s*["']?stylesheet\b/i.test(tag) && /\bhref\s*=\s*["']?(?:\.\/)?style\.css["'\s/>]/i.test(tag) ? `<style>${css}</style>` : tag,
    ),
  );
}

const TIME_LIMIT_MS = 4000;
const LINE_LIMIT = 200;

// Runs in a worker, so a long loop never freezes the page.
const WORKER = `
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
let lines = 0;
const send = (level, args) => {
  lines += 1;
  if (lines <= ${LINE_LIMIT}) postMessage({ type: "log", level, text: args.map(format).join(" ") });
  else if (lines === ${LINE_LIMIT} + 1) postMessage({ type: "log", level: "warn", text: "More output was left out." });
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
    send({ type: "log", level: "error", text: "Stopped: the code ran for too long. Is there an endless loop?" });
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
