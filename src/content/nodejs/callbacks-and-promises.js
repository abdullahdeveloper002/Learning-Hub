import { ask } from "@/content/ask";

const lesson = {
  id: "callbacks-and-promises",
  title: "Callbacks and promises",
  minutes: 9,
  body: [
    { definition: "A callback is a function you pass to another function, to be called when the work is done. A promise is an object that stands for a result that will arrive later." },
    "Both solve the same problem. Slow work must not block the thread, so its result cannot come back on the same line. Node.js used callbacks first and added promises later. You need to read both, because older code, tutorials and some packages still use callbacks.",
    {
      compare: [
        { title: "Callback style", lines: ["You pass a function as the last argument.", "It receives `(error, result)`.", "Example: `readFile` from `node:fs`."] },
        { title: "Promise style", tone: "good", lines: ["The function returns a promise.", "You use `.then` and `.catch`, or `await`.", "Example: `readFile` from `node:fs/promises`."] },
      ],
      caption: "Several Node.js modules offer the same function in both styles.",
    },

    { heading: "The error-first callback" },
    "Node.js follows one rule for callbacks: the first parameter is the error, and the result comes after it.",
    { syntax: `doWork(input, (error, result) => {
  if (error) {
    // handle the problem
    return;
  }
  // use the result
});` },
    {
      table: [
        ["Part", "What it means"],
        ["`error`", "`null` when all went well. An `Error` object when the work failed"],
        ["`result`", "The data, when there was no error"],
        ["`return`", "Stops the callback, so the code below does not run without a result"],
      ],
    },
    "The file `name.txt` holds the text `Sara Khan`. Note that `readFile` comes from `node:fs` here, not from `node:fs/promises`.",
    {
      code: `import { readFile } from "node:fs";

readFile("name.txt", "utf8", (error, text) => {
  if (error) {
    console.log("Could not read:", error.code);
    return;
  }
  console.log("Name:", text);
});

console.log("Reading...");`,
      output: "Reading...\nName: Sara Khan",
    },
    "`Reading...` prints first, because the callback runs later, when the disk has answered. With a file name that does not exist, the program prints `Could not read: ENOENT`.",

    { heading: "Callbacks inside callbacks" },
    "This program reads two files and writes a third. Each step needs the result of the step before, so each callback sits inside the last one. With five steps the code drifts far to the right, and every level repeats the error check. This shape has a name: callback hell.",
    {
      code: `import { readFile, writeFile } from "node:fs";

readFile("name.txt", "utf8", (error, name) => {
  if (error) return console.log(error.code);

  readFile("city.txt", "utf8", (error, city) => {
    if (error) return console.log(error.code);

    writeFile("card.txt", \`\${name}, \${city}\`, (error) => {
      if (error) return console.log(error.code);

      console.log("Card saved");
    });
  });
});`,
      output: "Card saved",
    },

    { heading: "The same job with promises" },
    "A promise is in one of three states. It starts as pending. It becomes fulfilled when the work succeeds, and `.then` receives the value. It becomes rejected when the work fails, and `.catch` receives the error.",
    {
      code: `import { readFile, writeFile } from "node:fs/promises";

let name;

readFile("name.txt", "utf8")
  .then((text) => {
    name = text;
    return readFile("city.txt", "utf8");
  })
  .then((city) => writeFile("card.txt", \`\${name}, \${city}\`))
  .then(() => console.log("Card saved"))
  .catch((error) => console.log("Failed:", error.code));`,
      output: "Card saved",
    },
    "The steps now stand under each other, and one `.catch` at the end handles an error from any step.",

    { heading: "Make your own promise" },
    "`new Promise` takes a function. Inside it you start the work and call `resolve` when it is done. A second parameter, `reject`, marks the promise as failed.",
    {
      code: `function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

console.log("Start");
wait(300).then(() => console.log("300 ms later"));`,
      output: "Start\n300 ms later",
    },

    { heading: "util.promisify" },
    "`promisify` from `node:util` takes a function that uses an error-first callback and returns a version that gives a promise. Use it for old callback functions that have no promise version.",
    {
      code: `import { promisify } from "node:util";

// An old-style function with an error-first callback.
function findUser(id, callback) {
  setTimeout(() => {
    if (id !== 1) {
      callback(new Error("No user with that id"));
      return;
    }
    callback(null, { id: 1, name: "Muhammad Abdullah" });
  }, 100);
}

const findUserAsync = promisify(findUser);

findUserAsync(1).then((user) => console.log(user.name));
findUserAsync(7).catch((error) => console.log(error.message));`,
      output: "Muhammad Abdullah\nNo user with that id",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using the result without checking `error` first. When the work failed, the result is `undefined`.",
        "Forgetting `return` after handling the error. The rest of the callback still runs.",
        "A promise chain with no `.catch`. When it rejects, Node.js prints the error and stops the program with exit code 1.",
        "Putting `try` and `catch` around a function that takes a callback. The callback runs later, after the `try` block has ended, so `catch` never sees its error.",
      ],
    },
  ],
  quiz: [
    ask("In an error-first callback, what is the first parameter when the work succeeded?", ["The result", "`null`", "`true`"], 1, "The first parameter is the error. With no error it is `null`."),
    ask("What is callback hell?", ["Callbacks nested inside callbacks, level after level", "A callback that is never called", "An error thrown by Node.js"], 0, "Each step sits inside the one before, so the code is hard to read."),
    ask("A promise has finished with success. Which state is it in?", ["pending", "rejected", "fulfilled"], 2, "It starts as pending and becomes fulfilled or rejected."),
    ask("What does `util.promisify` do?", ["It makes a function run faster", "It turns a function with an error-first callback into one that returns a promise", "It turns a promise into a callback"], 1, "You can then use `.then`, `.catch` or `await` with the old function."),
  ],
};

export default lesson;
