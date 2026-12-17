// Runs the learner's Python with Pyodide (CPython built for the browser) in a
// background thread, so a long loop never freezes the page. Pyodide is about
// 10 MB (SQLite included, which the SQL lessons use) and comes from a public CDN the first time it is needed.
// It has no access to the page or its saved data (localStorage).
const BASE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
const LINE_LIMIT = 200;

let loading;
function load() {
  loading ??= import(`${BASE}pyodide.mjs`).then(async ({ loadPyodide }) => {
    const pyodide = await loadPyodide({ indexURL: BASE });
    // There is no keyboard to read from in here, so say so plainly.
    pyodide.runPython(`
import builtins

def _no_input(prompt=""):
    raise RuntimeError("input() does not work here. Put the value in a variable instead.")

builtins.input = _no_input
`);
    return pyodide;
  });
  return loading;
}

// A Python error without the frames from inside Pyodide: only the learner's lines.
function readable(message) {
  const lines = message.trimEnd().split("\n");
  const first = lines.findIndex((line) => line.includes('File "<exec>"'));
  if (first === -1) return lines.at(-1);
  const frames = lines.slice(first);
  // Leave out the two lines about our own stand-in for input().
  const ours = frames.findIndex((line) => line.includes("in _no_input"));
  if (ours !== -1) frames.splice(ours, 1);
  return ["Traceback (most recent call last):", ...frames].join("\n");
}

// Collects what Python writes and passes it on a line at a time.
function stream(print) {
  const decoder = new TextDecoder();
  let waiting = "";
  return {
    write(bytes) {
      waiting += decoder.decode(bytes, { stream: true });
      const parts = waiting.split("\n");
      waiting = parts.pop();
      parts.forEach(print);
      return bytes.length;
    },
    // print(..., end="") leaves a line unfinished: pass it on at the end.
    finish() {
      if (waiting) print(waiting);
      waiting = "";
    },
  };
}

async function run({ id, code }) {
  const send = (message) => postMessage({ id, ...message });
  let pyodide;
  try {
    pyodide = await load();
  } catch {
    loading = undefined; // try again on the next run
    send({ type: "log", level: "error", text: "The code runner could not be loaded. Check your internet connection and press Run." });
    send({ type: "done" });
    return;
  }

  send({ type: "start" });
  let lines = 0;
  const print = (level) => (text) => {
    lines += 1;
    if (lines <= LINE_LIMIT) send({ type: "log", level, text });
    else if (lines === LINE_LIMIT + 1) send({ type: "log", level: "warn", text: "More output was left out." });
  };
  const out = stream(print("log"));
  const err = stream(print("error"));
  pyodide.setStdout({ write: out.write });
  pyodide.setStderr({ write: err.write });

  // Every run starts with an empty set of variables.
  const scope = pyodide.globals.get("dict")();
  scope.set("__name__", "__main__");
  let failure = null;
  try {
    await pyodide.runPythonAsync(code, { globals: scope });
  } catch (error) {
    failure = readable(error.message);
  }
  pyodide.runPython("import sys; sys.stdout.flush(); sys.stderr.flush()");
  out.finish();
  err.finish();
  if (failure) send({ type: "log", level: "error", text: failure });
  scope.destroy();
  send({ type: "done" });
}

// One run at a time, in the order they were asked for.
let queue = Promise.resolve();
self.onmessage = (event) => {
  queue = queue.then(() => run(event.data));
};
