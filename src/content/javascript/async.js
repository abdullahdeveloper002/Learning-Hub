import { ask } from "@/content/ask";

const lesson = {
  id: "async",
  title: "Async code and promises",
  minutes: 12,
  body: [
    { definition: "Asynchronous code starts a task and lets the rest of the program continue before the task is finished. A promise is an object that stands for the result of such a task." },
    "Some work takes time, such as loading data. JavaScript does not stop and wait; it carries on and comes back later.",
    "A promise stands for a result that will arrive. It starts as pending, then becomes either fulfilled (it worked) or rejected (it failed). `await` pauses an `async` function until the promise is finished.",

    "Watch a promise change state.",
    {
      steps: {
        lanes: ["Pending", "Fulfilled", "Rejected"],
        frames: [
          { lanes: [["promise"], [], []], mark: ["promise"], note: "`new Promise(...)` starts as pending. The work is not finished." },
          { lanes: [["promise", "then()"], [], []], mark: ["then()"], note: "`.then(...)` saves a function to run later. The code after it keeps running." },
          { lanes: [["then()"], ["promise"], []], mark: ["promise"], note: "The work succeeds and calls `resolve(value)`. The promise is now fulfilled." },
          { lanes: [[], ["promise"], []], mark: ["promise"], note: "Now the `.then` function runs with the result. A promise changes state only once. A rejected promise would go to the third lane and run `.catch` instead." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const promise = new Promise((resolve, reject) => {\n  // later: resolve(value) or reject(error)\n});\n\npromise\n  .then((value) => { })\n  .catch((error) => { })\n  .finally(() => { });" },
    {
      table: [
        ["Part", "What it means"],
        ["`resolve(value)`", "Finishes the promise with a result"],
        ["`reject(error)`", "Finishes the promise with a failure"],
        ["`then`", "Runs when it works, and receives the result"],
        ["`catch`", "Runs when it fails, and receives the error"],
        ["`finally`", "Runs in both cases"],
      ],
    },

    { graph: { nodes: { pending: [0, 0.5], fulfilled: [2, 0], rejected: [2, 1] }, edges: [["pending", "fulfilled"], ["pending", "rejected"]], directed: true, mark: ["pending"] }, caption: "A promise settles once: resolve leads to fulfilled, reject leads to rejected" },
    "The function that you give to `new Promise` is called the executor, and it runs at once. A promise keeps its state (pending, fulfilled or rejected) and its result inside. You cannot read them directly: use `then`, `catch` or `await`.",

    { heading: "When you meet async code" },
    {
      list: [
        "Loading data from a server with `fetch`.",
        "Waiting with a timer.",
        "Reading files or a database in server programs.",
        "Asking the browser for something, such as the user's location.",
      ],
    },

    { heading: "Examples" },
    "A timer's function runs later, even with a delay of 0. The code around it finishes first.",
    {
      code: `console.log("1");
setTimeout(() => console.log("3"), 0);
console.log("2");`,
      output: "1\n2\n3",
    },
    "Each `then` receives what the one before it returned.",
    {
      code: `Promise.resolve(2)
  .then((n) => n * 10)
  .then((n) => console.log(n));

console.log("first");`,
      output: "first\n20",
    },
    "When a promise is rejected, the program jumps to `catch`.",
    {
      code: `const order = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Sold out")), 10);
});

order
  .then(() => console.log("Done"))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Closed"));`,
      output: "Sold out\nClosed",
    },

    "`then` can take two functions: one for success and one for failure. `catch(f)` is the short form of `then(null, f)`.",
    {
      code: `const promise = new Promise((resolve) => {
  setTimeout(() => resolve("done"), 10);
});

promise.then(
  (result) => console.log("Success:", result),
  (error) => console.log("Failed:", error.message),
);`,
      output: "Success: done",
    },

    { heading: "Chaining and several handlers" },
    "Every `then` returns a new promise. If your function returns a promise, the next step waits for it.",
    {
      code: `const later = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 10));

later(1)
  .then((n) => {
    console.log(n);
    return later(n + 1); // the chain waits for this
  })
  .then((n) => {
    console.log(n);
    return n + 1;
  })
  .then((n) => console.log(n));`,
      output: "1\n2\n3",
    },
    "Calling `then` several times on the same promise is not a chain. Each handler gets the same result and works on its own.",
    {
      code: `const p = Promise.resolve(5);

p.then((n) => console.log("first", n + 1));
p.then((n) => console.log("second", n + 2));
p.then((n) => console.log("third", n + 3));`,
      output: "first 6\nsecond 7\nthird 8",
    },

    { heading: "The Promise API" },
    "These six methods belong to `Promise` itself.",
    {
      table: [
        ["Method", "What you get"],
        ["`Promise.all(list)`", "All values in an array. Fails as soon as one fails"],
        ["`Promise.allSettled(list)`", "One object per promise, with `status` and `value` or `reason`"],
        ["`Promise.race(list)`", "The first one to settle, success or failure"],
        ["`Promise.any(list)`", "The first success. An `AggregateError` if all fail"],
        ["`Promise.resolve(value)`", "A promise that is already fulfilled"],
        ["`Promise.reject(error)`", "A promise that is already rejected"],
      ],
    },
    {
      code: `const ok = (value, ms) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const bad = (text, ms) => new Promise((_, reject) => setTimeout(() => reject(new Error(text)), ms));

async function main() {
  console.log(await Promise.all([ok("A", 30), ok("B", 10)]));
  console.log(await Promise.race([ok("slow", 40), ok("fast", 10)]));
  console.log(await Promise.any([bad("no", 10), ok("yes", 20)]));

  const results = await Promise.allSettled([ok(1, 10), bad("broken", 10)]);
  for (const r of results) {
    console.log(r.status, r.value ?? r.reason.message);
  }
}

main();`,
      output: `["A","B"]
fast
yes
fulfilled 1
rejected broken`,
    },
    "Here is the `loadScript` function from the Callbacks lesson, rewritten with a promise. It needs a real web page.",
    {
      code: `function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(script);
    script.onerror = () => reject(new Error("Could not load " + src));
    document.head.append(script);
  });
}

// loadScript("app.js").then(() => alert("Loaded"));`,
    },

    { heading: "Async tools" },
    {
      table: [
        ["Tool", "What it does"],
        ["`setTimeout(fn, ms)`", "Runs `fn` once after at least `ms` milliseconds"],
        ["`setInterval(fn, ms)`", "Runs `fn` again and again"],
        ["`clearTimeout(id)` / `clearInterval(id)`", "Cancels a timer"],
        ["`new Promise(...)`", "Creates a promise"],
        ["`then`, `catch`, `finally`", "React to the result of a promise"],
        ["`async` / `await`", "A simpler way to write code with promises"],
        ["`fetch(url)`", "Requests data and returns a promise"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting the result on the next line. `const data = fetch(url)` gives a promise, not the data.",
        "Forgetting `return` inside `then`, so the next step gets `undefined`.",
        "Having no `catch`, so failures are not handled.",
        "Thinking `fetch` fails on a 404 page. It does not, so check `response.ok`.",
      ],
    },
    { note: "`1000` milliseconds is one second." },
  ],
  code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function makeTea() {
  console.log("Boiling water...");
  await wait(500);
  console.log("Steeping...");
  await wait(500);
  console.log("Tea is ready!");
}

makeTea();
console.log("This prints before the tea is ready.");`,
  quiz: [
    ask("Where can you use `await` like this?", ["Inside an `async` function", "Inside any `if`", "Only in HTML"], 0, "`async` functions can `await` promises."),
    ask("What is a promise?", ["A kind of loop", "A result that arrives later", "A comment"], 1, "It either resolves or rejects."),
    ask("What does `catch` handle on a promise?", ["A success", "A timer", "A rejection"], 2, "`then` handles success, `catch` handles failure."),
    ask("What prints first: a `setTimeout` with `0`, or the line after it?", ["The timer", "The line after it", "It is random"], 1, "The current code always finishes first."),
  ],
};

export default lesson;
