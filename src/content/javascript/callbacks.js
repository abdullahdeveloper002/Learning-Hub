import { ask } from "@/content/ask";

const lesson = {
  id: "callbacks",
  title: "Callbacks",
  minutes: 9,
  body: [
    { definition: "A callback is a function that you pass to another function, so that it can call it later, often when a task has finished." },
    "Synchronous code runs one line after another, and each line finishes before the next one starts. An asynchronous task is started now and finishes later, such as a timer or a download.",
    "A callback is the oldest way to say: when you are done, run this.",
    { flow: ["Start the task", "Other code runs", "Task finishes", "Callback runs"], caption: "An asynchronous task with a callback" },

    "Watch a callback wait while the rest of the script carries on.",
    {
      steps: {
        lanes: ["Running now", "Waiting", "Output"],
        frames: [
          { lanes: [["script"], [], []], note: "The script starts." },
          { lanes: [["script"], [], ["start"]], mark: ["start"], note: "`console.log(\"start\")` prints start." },
          { lanes: [["script"], ["callback"], ["start"]], mark: ["callback"], note: "`load(...)` starts a slow task. The callback is kept in a waiting place. The script does not wait for it." },
          { lanes: [["script"], ["callback"], ["start", "end"]], mark: ["end"], note: "The script carries on and prints end." },
          { lanes: [[], ["callback"], ["start", "end"]], note: "The script ends. Nothing is running now, but the callback is still waiting." },
          { lanes: [["callback"], [], ["start", "end"]], mark: ["callback"], note: "The slow task is finished. The saved callback is called." },
          { lanes: [["callback"], [], ["start", "end", "done"]], mark: ["done"], note: "The callback prints done. The order was start, end, done." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "function doTask(callback) {\n  // when the work is done:\n  callback(null, result);   // success\n  // or: callback(error);    // failure\n}\n\ndoTask((error, result) => { });" },
    {
      table: [
        ["Part", "What it means"],
        ["`callback`", "A parameter that receives a function"],
        ["`callback(...)`", "Calls that function when the work is done"],
        ["`error`", "By custom the first argument. It is `null` when all went well"],
        ["`result`", "The value the task produced"],
      ],
    },

    { heading: "When to use callbacks" },
    {
      list: [
        "To react to events, such as a click.",
        "To run code after a timer.",
        "To tell array methods such as `map` what to do with each item.",
        "To work with older libraries that do not use promises.",
      ],
    },

    { heading: "Examples" },
    "The code after the call does not wait for the task.",
    {
      code: `function makePizza(callback) {
  setTimeout(() => callback("Pizza"), 20);
}

console.log("Order placed");
makePizza((food) => console.log(food + " is ready"));
console.log("Waiting...");`,
      output: "Order placed\nWaiting...\nPizza is ready",
    },
    "Tasks can fail. A common pattern is to pass the error first and the result second.",
    {
      code: `function loadUser(id, callback) {
  setTimeout(() => {
    if (id < 1) callback(new Error("Bad id"));
    else callback(null, { id, name: "Muhammad Abdullah" });
  }, 20);
}

function show(error, user) {
  if (error) {
    console.log("Error:", error.message);
    return;
  }
  console.log("User:", user.name);
}

loadUser(1, show);
loadUser(0, show);`,
      output: "User: Muhammad Abdullah\nError: Bad id",
    },
    "In a web page, you can load a script file and be told when it is ready, or that it failed.",
    {
      code: `function loadScript(src, callback) {
  const script = document.createElement("script");
  script.src = src;
  script.onload = () => callback(null, script);
  script.onerror = () => callback(new Error("Could not load " + src));
  document.head.append(script);
}

// loadScript("app.js", (error) => { ... });`,
    },

    { heading: "Callback hell" },
    "When each step needs the one before it, callbacks end up inside callbacks. The code drifts to the right and gets hard to read and fix. People call this callback hell, or the pyramid of doom.",
    { layers: ["Step one", "Step two", "Step three"], caption: "Each step sits inside the step before it" },
    {
      code: `const step = (name, next) =>
  setTimeout(() => {
    console.log(name);
    next();
  }, 10);

step("one", () => {
  step("two", () => {
    step("three", () => {
      console.log("done");
    });
  });
});`,
      output: "one\ntwo\nthree\ndone",
    },
    "Promises, in the next lesson, solve this problem.",

    { heading: "Synchronous and asynchronous" },
    {
      table: [
        ["Kind", "How it runs", "Examples"],
        ["Synchronous", "Finishes before the next line", "`console.log`, `array.map`"],
        ["Asynchronous", "Finishes later", "`setTimeout`, `fetch`, events"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `doTask(show())` when you mean `doTask(show)`.",
        "Expecting the result on the line after the call.",
        "Forgetting `return` after handling an error, so the success code runs too.",
        "Calling the callback twice by accident.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Write `divide(a, b, callback)` that passes an error when `b` is `0`.",
        "Write your own `loadScript` with a callback.",
        "Chain three timed steps with callbacks. After the next lesson, rewrite them with promises.",
      ],
    },
    { note: "Not every callback is asynchronous. The one you give to `map` runs at once, during the call." },
  ],
  code: `function download(file, callback) {
  console.log("Downloading " + file + "...");
  setTimeout(() => callback(null, file), 300);
}

download("photo.jpg", (error, first) => {
  console.log(first + " saved");

  download("song.mp3", (error, second) => {
    console.log(second + " saved");
  });
});

console.log("The program keeps running");`,
  quiz: [
    ask("What is a callback?", ["A function that calls itself", "A function passed to another function to be called by it", "A kind of loop"], 1, "The receiving function decides when to run it."),
    ask("In an error-first callback, what is the first argument on success?", ["`null`", "`true`", "The result"], 0, "No error happened, so it is `null`."),
    ask("What is callback hell?", ["An error that stops the browser", "A callback that never runs", "Many callbacks nested inside each other"], 2, "The nesting makes code hard to follow."),
    ask("Which of these runs its callback later?", ["`map`", "`setTimeout`", "`filter`"], 1, "`map` and `filter` run their callbacks right away."),
  ],
};

export default lesson;
