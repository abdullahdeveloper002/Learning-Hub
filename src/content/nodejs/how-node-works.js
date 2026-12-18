import { ask } from "@/content/ask";

const lesson = {
  id: "how-node-works",
  title: "How Node.js works",
  minutes: 8,
  body: [
    { definition: "Node.js runs your JavaScript on one thread, with the V8 engine. An event loop lets it start slow work, such as reading a file, and keep going instead of waiting for the answer." },
    "This design is why one Node.js program can serve thousands of users at the same time. It also explains why your output sometimes appears in an order you did not expect.",

    { heading: "The words you need" },
    {
      table: [
        ["Word", "Meaning"],
        ["V8", "The engine that turns JavaScript into instructions your computer can run. Chrome uses the same one"],
        ["Thread", "One line of work. A thread does one thing at a time"],
        ["I/O", "Input and output: files, the network, a database"],
        ["Blocking", "Waiting for a job to finish before doing anything else"],
        ["Non-blocking", "Starting a job and moving on. The result arrives later"],
        ["Callback", "A function that runs when the job is done"],
        ["Event loop", "The loop inside Node.js that runs waiting callbacks, one at a time, when your code is not busy"],
      ],
    },

    { heading: "A waiter, not a cook" },
    "Think of one waiter in a restaurant. The waiter takes an order, hands it to the kitchen and walks to the next table. Nobody stands at the kitchen door waiting for the food. When a dish is ready, the waiter carries it out. One waiter serves many tables, because the kitchen does the slow part.",
    "Your JavaScript is the waiter. The kitchen is the operating system, together with a few helper threads inside Node.js. They do the slow I/O in the background.",
    {
      sequence: {
        actors: ["Your code", "Node.js", "Disk"],
        steps: [
          ["Your code", "Node.js", "read notes.txt"],
          ["Node.js", "Disk", "start reading"],
          ["Your code", "Your code", "keeps running"],
          ["Disk", "Node.js", "file contents", "reply"],
          ["Node.js", "Your code", "run the callback", "reply"],
        ],
      },
      caption: "Your code asks for a file and moves on. When the data is ready, the event loop runs your callback.",
    },

    { heading: "See the order" },
    "`setTimeout` is the smallest way to see this. The delay here is 0 milliseconds.",
    {
      code: `console.log("1. start");

setTimeout(() => {
  console.log("3. timer done");
}, 0);

console.log("2. end");`,
      output: "1. start\n2. end\n3. timer done",
    },
    "Even with a delay of 0, the callback waits. The event loop runs a callback only after the code that is running now has finished.",
    {
      flow: ["Run the file", "Wait for a result", "Run its callback", "Nothing left: exit"],
      caption: "Steps two and three repeat while a timer, a file or a network job is still open. Then the program ends.",
    },
    "Jobs finish in the order they are ready, not in the order you wrote them.",
    {
      code: `setTimeout(() => console.log("Slow job done"), 200);
setTimeout(() => console.log("Fast job done"), 50);

console.log("Both jobs started");`,
      output: "Both jobs started\nFast job done\nSlow job done",
    },

    { heading: "One thread means one thing at a time" },
    "The timer below is ready after 100 milliseconds. But a loop keeps the thread busy for half a second.",
    {
      code: `const start = Date.now();

setTimeout(() => {
  console.log("Timer ran after", Date.now() - start, "ms");
}, 100);

// A loop that keeps the thread busy for half a second.
while (Date.now() - start < 500) {}

console.log("Loop finished");`,
      output: "Loop finished\nTimer ran after 502 ms",
    },
    "Your number will be a little different. The timer had to wait, because nothing else can run while your JavaScript is busy: no timer, no file callback, no other user's request. This is called blocking the event loop.",

    { heading: "What Node.js is good at" },
    {
      compare: [
        { title: "A good fit", tone: "good", lines: ["Web servers and APIs", "Chat and live updates", "Reading and writing many files", "Work that is mostly waiting"] },
        { title: "A poor fit", tone: "bad", lines: ["Heavy maths on large data", "Processing video in JavaScript", "Any work that keeps the thread busy for seconds"] },
      ],
      caption: "Waiting costs Node.js almost nothing. Long calculations stop everything else.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting `setTimeout(fn, 0)` to run at once. It runs after the current code has finished.",
        "Writing a long loop or a heavy calculation in a server. Every user waits until it ends.",
        "Thinking two of your functions run at the same moment. The slow I/O happens in the background, but your JavaScript runs one piece at a time.",
        "Expecting the result on the next line after you start a slow job. The result arrives later, in a callback or a promise.",
      ],
    },
    { note: "The JavaScript course has a lesson on the event loop in the browser. The idea is the same here. Node.js adds files and the network to the list of things that finish later." },
  ],
  quiz: [
    ask("How many threads run your JavaScript in Node.js?", ["One", "One for each user", "One for each file"], 0, "Your code runs on a single thread. Slow I/O is done in the background."),
    ask("What does non-blocking mean?", ["The program can never fail", "Node.js starts a job and moves on without waiting for it", "Node.js runs all functions at the same time"], 1, "The result comes back later, through a callback or a promise."),
    ask("What does this code print first: `setTimeout(() => console.log(\"A\"), 0); console.log(\"B\");`", ["`A`", "Nothing", "`B`"], 2, "The timer callback runs only after the current code has finished."),
    ask("Why is a very long loop a problem in a Node.js server?", ["It blocks the one thread, so all other work waits", "It uses too much disk space", "Loops are not allowed in Node.js"], 0, "While the loop runs, the event loop cannot run any callback."),
  ],
};

export default lesson;
