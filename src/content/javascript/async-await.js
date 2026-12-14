import { ask } from "@/content/ask";

const lesson = {
  id: "async-await",
  title: "async and await",
  minutes: 9,
  body: [
    { definition: "`async` and `await` are keywords for working with promises. An `async` function always returns a promise, and `await` waits for a promise and gives you its result." },
    "`await` pauses inside an `async` function until a promise is ready, so the code reads top to bottom. Only that function pauses. The rest of the program keeps running.",
    "Use `try` and `catch` for failures, and `Promise.all` to wait for several at once.",
    "Follow this program. Only `load()` pauses at the `await`. The line after the call, `console.log(\"B\")`, does not wait.",
    {
      code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function load() {
  console.log("A");
  await wait(100);
  console.log("C");
}

load();
console.log("B");`,
      output: "A\nB\nC",
    },
    {
      steps: {
        lanes: ["Call stack", "Waiting", "Console"],
        stack: [0, 1],
        frames: [
          { lanes: [["load()"], [], []], mark: ["load()"], note: "`load()` is called. It runs like a normal function, from the top." },
          { lanes: [["load()"], [], ["A"]], mark: ["A"], note: "It prints A." },
          { lanes: [["load()"], ["timer 100 ms"], ["A"]], mark: ["timer 100 ms"], note: "`wait(100)` starts a timer. `await` tells `load()` to pause until the timer is done." },
          { lanes: [[], ["timer 100 ms", "load()"], ["A"]], mark: ["load()"], note: "`load()` pauses and leaves the call stack. The rest of the program is free to run." },
          { lanes: [[], ["timer 100 ms", "load()"], ["A", "B"]], mark: ["B"], note: "The next line, `console.log(\"B\")`, runs now. The program did not wait." },
          { lanes: [[], ["load()"], ["A", "B"]], mark: ["load()"], note: "100 ms later the timer is done, so the promise is ready." },
          { lanes: [["load()"], [], ["A", "B"]], mark: ["load()"], note: "`load()` goes back on the call stack and continues after the `await`." },
          { lanes: [[], [], ["A", "B", "C"]], done: ["A", "B", "C"], note: "It prints C. The order is A, B, C." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "async function name() {\n  try {\n    const result = await promise;\n    return result;\n  } catch (error) {\n    // handle the failure\n  }\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`async`", "Marks a function that can use `await`"],
        ["`await promise`", "Waits, then gives the result of the promise"],
        ["`return`", "Becomes the result of the function's own promise"],
        ["`try` / `catch`", "Catches a rejected promise"],
      ],
    },

    { heading: "When to use async and await" },
    {
      list: [
        "When one slow step needs the result of the step before it.",
        "When several `then` calls become hard to read.",
        "When you want to handle async errors with normal `try` and `catch`.",
      ],
    },

    { heading: "Examples" },
    "An `async` function returns a promise, even when you return a plain value.",
    {
      code: `async function getNumber() {
  return 5;
}

async function main() {
  const promise = getNumber();
  console.log(promise instanceof Promise);
  console.log(await promise);
}

main();`,
      output: "true\n5",
    },
    "A rejected promise acts like a thrown error at the `await` line.",
    {
      code: `const loadUser = () => Promise.reject(new Error("Not found"));

async function main() {
  try {
    await loadUser();
    console.log("Loaded");
  } catch (error) {
    console.log(error.message);
  }
}

main();`,
      output: "Not found",
    },
    "In a page, you often `await` twice with `fetch`: once for the response and once for its data.",
    {
      code: `async function loadPosts() {
  const response = await fetch("/api/posts");

  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }

  const posts = await response.json();
  console.log(posts);
}`,
    },

    "Awaiting one task after another adds up their times. `Promise.all` lets them run side by side, so you only wait for the slowest one.",
    { bars: [["One after another", 6], ["Promise.all", 3]], unit: "seconds", caption: "Waiting time for three tasks of 1, 2 and 3 seconds" },
    {
      code: `const task = (name, ms) =>
  new Promise((resolve) =>
    setTimeout(() => {
      console.log(name + " done");
      resolve(name);
    }, ms),
  );

async function main() {
  console.log("One by one:");
  await task("A", 60);
  await task("B", 40);
  await task("C", 20);

  console.log("Together:");
  await Promise.all([task("A", 60), task("B", 40), task("C", 20)]);
}

main();`,
      output: "One by one:\nA done\nB done\nC done\nTogether:\nC done\nB done\nA done",
    },

    { heading: "Waiting for several promises" },
    {
      table: [
        ["Method", "Finishes when", "Result"],
        ["`Promise.all`", "All succeed, or one fails", "An array of values, or the first error"],
        ["`Promise.allSettled`", "All have finished", "The status of each one"],
        ["`Promise.race`", "The first one finishes", "Its value or error"],
        ["`Promise.any`", "The first one succeeds", "Its value, or an error if all fail"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `await`, so you work with a promise instead of the value.",
        "Using `await` in a normal function. This is a `SyntaxError`.",
        "Waiting one by one for tasks that do not depend on each other. Start them together with `Promise.all`.",
        "Using `await` inside `forEach`. `forEach` does not wait. Use `for...of`.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Load a script file with a promise, and show an alert with `then` when it is ready.",
        "Write the same program with `async` and `await`.",
        "Make a promise that rejects after 3 seconds. Await it inside `try` and `catch`.",
        "Await three promises with `Promise.all`, then one by one. Compare how long each way takes.",
        "Write a function that takes `n` and resolves after `n` seconds. Call it from an IIFE with different values.",
      ],
    },
    { note: "In a JavaScript module you can also use `await` outside any function. This is called top-level await." },
  ],
  code: `const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function main() {
  console.log("Start");
  const user = await wait(500, "Muhammad Abdullah");
  console.log("Got", user);

  const both = await Promise.all([wait(300, "A"), wait(300, "B")]);
  console.log(both);
}

main();
console.log("This prints before the waiting ends");`,
  quiz: [
    ask("Where can you use `await` in this lesson?", ["Inside an `async` function", "In any normal function"], 0, "A normal function cannot pause."),
    ask("What does `Promise.all` do?", ["Waits for all of them", "Runs only the first"], 0, "It resolves when every promise has."),
    ask("What does an `async` function always return?", ["A string", "`undefined`", "A promise"], 2, "A returned value is wrapped in a promise."),
    ask("How do you catch a failed `await`?", ["With `if` only", "With `try` and `catch`", "It cannot be caught"], 1, "A rejection is thrown at the `await` line."),
  ],
};

export default lesson;
