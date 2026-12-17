// Checks a challenge: runs the learner's code (always inside a sandboxed frame or
// worker, like every other run) and says if it is right.
import { runPython } from "@/modules/learn/lib/python";
import { JS_RUNNER_DOC, WEB_SANDBOX, cssDocument, webDocument } from "@/modules/learn/lib/runner";

const MARK = "@@TEST";
const WAIT_MS = 9000;

// JavaScript: the output lines of `source`.
function runJs(source) {
  return new Promise((resolve) => {
    const lines = [];
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.hidden = true;
    frame.srcdoc = JS_RUNNER_DOC;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.removeEventListener("message", onMessage);
      frame.remove();
      resolve(lines);
    };
    function onMessage(event) {
      if (event.source !== frame.contentWindow || event.data.run !== 1) return;
      if (event.data.type === "done") finish();
      else if (event.data.type === "log") lines.push(event.data);
    }
    window.addEventListener("message", onMessage);
    frame.onload = () => frame.contentWindow.postMessage({ code: source, run: 1 }, "*");
    document.body.appendChild(frame);
    setTimeout(finish, WAIT_MS);
  });
}

// Python: the output lines of `source`.
function runPy(source) {
  return new Promise((resolve) => {
    const lines = [];
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      resolve(lines);
    };
    runPython(source, (message) => {
      if (message.type === "log") lines.push(message);
      else if (message.type === "done") finish();
    });
    setTimeout(finish, WAIT_MS * 2); // Python may need to load first
  });
}

// HTML and CSS: the page is built, then the challenge's own check runs on it.
function runWeb(challenge, code) {
  return new Promise((resolve) => {
    const id = Math.random().toString(36).slice(2);
    const script =
      "<script>addEventListener('load',function(){var ok=false;try{ok=!!(function(){" +
      challenge.check +
      `})()}catch(e){}parent.postMessage({check:'${id}',ok:ok},'*')})<\/script>`;
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", WEB_SANDBOX);
    frame.hidden = true;
    frame.srcdoc = (challenge.kind === "css" ? cssDocument(code) : webDocument(code)) + script;

    const finish = (ok) => {
      window.removeEventListener("message", onMessage);
      frame.remove();
      resolve({ ok });
    };
    function onMessage(event) {
      if (event.source === frame.contentWindow && event.data?.check === id) finish(Boolean(event.data.ok));
    }
    window.addEventListener("message", onMessage);
    document.body.appendChild(frame);
    setTimeout(() => finish(false), 6000);
  });
}

// The tests of a js/py challenge one by one: [{ call: "double(4)", expected: "8" }].
// Empty for a challenge without `tests`. Each line of `tests` prints one call.
export function testCases({ tests, expect }) {
  if (!tests) return [];
  const expected = expect.split("\n");
  return tests
    .split(/;\s*|\n/)
    .filter(Boolean)
    .map((line, i) => ({ call: line.replace(/^(?:console\.log|print)\((.*)\)$/, "$1"), expected: expected[i] }));
}

// Resolves { ok, got }. `got` is what a js/py run printed (to show when it is wrong).
export async function checkChallenge(challenge, code) {
  if (challenge.kind === "web" || challenge.kind === "css") return runWeb(challenge, code);

  const source = challenge.tests
    ? `${code}\n${challenge.kind === "py" ? `print("${MARK}")` : `;console.log("${MARK}");`}\n${challenge.tests}\n`
    : code;
  const lines = await (challenge.kind === "py" ? runPy(source) : runJs(source));
  const texts = lines.map((line) => line.text);
  const start = challenge.tests ? texts.indexOf(MARK) : -1;
  const got = (challenge.tests ? (start < 0 ? texts : texts.slice(start + 1)) : texts).join("\n");
  const failed = lines.some((line) => line.level === "error") || (challenge.tests && start < 0);
  return { ok: !failed && got.trim() === challenge.expect.trim(), got };
}
