import { ask } from "@/content/ask";

const lesson = {
  id: "event-loop",
  title: "The event loop",
  minutes: 10,
  body: [
    { definition: "The event loop is the part of JavaScript that decides what runs next. It runs the code on the call stack, then the waiting promise callbacks, then one waiting task, and repeats." },
    "JavaScript does one thing at a time. While a function runs, nothing else can run. So how can a timer, a click and a `fetch` all seem to work together? The answer is the event loop.",
    "Your code runs on the call stack. When you ask for something that takes time, such as a timer, the browser does the waiting and puts your callback in a queue. The event loop takes callbacks from the queues, but only when the call stack is empty.",

    {
      flow: [
        ["Call stack", "your code runs here"],
        ["Microtask queue", "promises and await"],
        ["Task queue", "timers, clicks, fetch"],
      ],
      via: ["stack empty? run all microtasks", "then take one task"],
      mark: [0],
      caption: "The loop always empties the microtasks before it takes the next task",
    },

    { heading: "Two kinds of queue" },
    {
      table: [
        ["Queue", "What waits in it", "When it runs"],
        ["Microtask queue", "`then`, `catch`, `await`, `queueMicrotask`", "Right after the current code, before anything else"],
        ["Task queue", "`setTimeout`, `setInterval`, clicks, network events", "One task at a time, after the microtasks are done"],
      ],
    },
    "That is why a promise callback runs before a `setTimeout` with `0`, even when the timer was written first.",

    { heading: "Syntax" },
    { syntax: "setTimeout(callback, delay);        // adds a task later\nPromise.resolve().then(callback);   // adds a microtask\nqueueMicrotask(callback);           // adds a microtask" },
    {
      table: [
        ["Part", "What it means"],
        ["`setTimeout(f, 0)`", "Puts `f` in the task queue as soon as possible, but never before the current code ends"],
        ["`then(f)`", "Puts `f` in the microtask queue when the promise is done"],
        ["`queueMicrotask(f)`", "Puts `f` in the microtask queue on purpose"],
        ["`await`", "Pauses the function. The rest runs later as a microtask"],
      ],
    },

    { heading: "When it matters" },
    {
      list: [
        "To explain why output appears in a surprising order.",
        "To understand why a heavy loop freezes a page: nothing else can run until it ends.",
        "To know that a delay in `setTimeout` is a minimum, not a promise.",
        "To split a long job into small pieces, so the page stays smooth.",
      ],
    },

    { heading: "Examples" },
    "Read the code first, and guess the order. The plain lines run first, then the microtasks, then the timer.",
    {
      code: `console.log("1 start");

setTimeout(() => console.log("5 timer"), 0);
Promise.resolve().then(() => console.log("3 promise"));
queueMicrotask(() => console.log("4 microtask"));

console.log("2 end");`,
      output: "1 start\n2 end\n3 promise\n4 microtask\n5 timer",
    },
    "Now watch the same program run, one step at a time. A callback is a function that is saved for later. The queue lanes keep short names: `then` is the promise callback, `qm` is the `queueMicrotask` callback and `time` is the timer callback.",
    {
      steps: {
        lanes: ["Call stack", "Microtask queue", "Task queue", "Console"],
        stack: [0],
        frames: [
          { lanes: [["script"], [], [], []], mark: ["script"], note: "The script starts. It goes on the call stack." },
          { lanes: [["script"], [], [], ["1"]], mark: ["1"], note: "`console.log(\"1 start\")` runs at once and prints." },
          { lanes: [["script"], [], ["time"], ["1"]], mark: ["time"], note: "`setTimeout` gives the timer to the browser. When it is done, its callback waits in the task queue." },
          { lanes: [["script"], ["then"], ["time"], ["1"]], mark: ["then"], note: "`Promise.resolve().then(...)` puts its callback in the microtask queue." },
          { lanes: [["script"], ["then", "qm"], ["time"], ["1"]], mark: ["qm"], note: "`queueMicrotask` adds another callback to the microtask queue." },
          { lanes: [["script"], ["then", "qm"], ["time"], ["1", "2"]], mark: ["2"], note: "`console.log(\"2 end\")` prints. That is the last line of the script." },
          { lanes: [[], ["then", "qm"], ["time"], ["1", "2"]], note: "The script is finished, so the call stack is empty. Now the event loop looks at the queues." },
          { lanes: [["then"], ["qm"], ["time"], ["1", "2"]], mark: ["then"], note: "Microtasks go first. The first one moves onto the call stack." },
          { lanes: [[], ["qm"], ["time"], ["1", "2", "3"]], mark: ["3"], note: "It prints `3 promise` and leaves the stack." },
          { lanes: [["qm"], [], ["time"], ["1", "2", "3"]], mark: ["qm"], note: "The next microtask runs." },
          { lanes: [[], [], ["time"], ["1", "2", "3", "4"]], mark: ["4"], note: "It prints `4 microtask`. The microtask queue is empty now." },
          { lanes: [["time"], [], [], ["1", "2", "3", "4"]], mark: ["time"], note: "Only now does the loop take one task: the timer callback." },
          { lanes: [[], [], [], ["1", "2", "3", "4", "5"]], done: ["1", "2", "3", "4", "5"], note: "It prints `5 timer`. The numbers in the Console lane are the order of the lines: 1, 2, 3, 4, 5." },
        ],
      },
    },
    { cells: ["start", "end", "then", "micro", "timer"], under: ["now", "now", "micro", "micro", "task"], mark: [4], caption: "The order of the lines above" },
    "An `async` function runs normally until its first `await`. The code after `await` runs as a microtask.",
    {
      code: `async function run() {
  console.log("a");
  await null;
  console.log("c");
}

run();
console.log("b");`,
      output: "a\nb\nc",
    },
    "A delay is only a minimum. If the stack is busy, the timer has to wait. Here the timer asks for 10 ms, but a slow loop keeps the stack busy for 100 ms.",
    {
      code: `const start = Date.now();

setTimeout(() => {
  const waited = Date.now() - start;
  console.log(waited >= 100 ? "The timer waited for the slow loop" : "On time");
}, 10);

while (Date.now() - start < 100) {
  // busy for 100 ms: nothing else can run
}`,
      output: "The timer waited for the slow loop",
    },

    {
      compare: [
        { title: "One long job", tone: "bad", lines: ["A loop runs for 3 seconds", "Clicks and timers wait", "The page looks frozen"] },
        { title: "Small pieces", tone: "good", lines: ["Do a little work, then `setTimeout`", "The loop can run clicks in between", "The page stays smooth"] },
      ],
      caption: "Long work blocks the event loop. Small pieces give it room to breathe.",
    },

    { heading: "Event loop reference" },
    {
      table: [
        ["Word", "Meaning"],
        ["Call stack", "The list of functions that are running now"],
        ["Task", "A job from a timer, a click or the network"],
        ["Microtask", "A small job from a promise. It runs before the next task"],
        ["Blocking", "Code that keeps the stack busy so nothing else can run"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking `setTimeout(f, 0)` runs `f` at once. It runs after the current code and all microtasks.",
        "Writing a very long loop on the main thread. The page cannot react until it ends.",
        "Creating microtasks that create more microtasks forever. The loop never reaches the next task.",
        "Trusting a timer to be exact. It can only be late, never early.",
      ],
    },
    { note: "Remember the order: the current code, then every microtask, then one task. Then the loop starts again." },
  ],
  code: `console.log("1 start");

setTimeout(() => console.log("5 timer"), 0);
Promise.resolve().then(() => console.log("3 promise"));
queueMicrotask(() => console.log("4 microtask"));

console.log("2 end");`,
  quiz: [
    ask("What does the event loop wait for before it runs a queued callback?", ["The call stack to be empty", "The user to click", "One second to pass"], 0, "Callbacks only run when the current code has finished."),
    ask("Which runs first: a promise `then` or a `setTimeout` with `0`?", ["The `setTimeout`", "The promise `then`", "They run together"], 1, "Microtasks run before the next task."),
    ask("What does `setTimeout(f, 100)` promise?", ["`f` runs in exactly 100 ms", "`f` runs at least 100 ms later", "`f` runs before 100 ms"], 1, "The delay is a minimum. A busy stack makes it later."),
    ask("Why does a very long loop freeze a page?", ["Loops are slow in browsers", "Nothing else can run until the stack is empty", "The browser blocks loops"], 1, "Clicks and timers wait in the queue."),
    ask("When does the code after `await` run?", ["At the same time", "Before the `await`", "Later, as a microtask"], 2, "The function pauses and continues when the promise is ready."),
  ],
};

export default lesson;
