import { ask } from "@/content/ask";

const lesson = {
  id: "async-await",
  title: "async and await",
  minutes: 9,
  body: [
    { definition: "`async` and `await` are keywords for working with promises. `await` pauses the code until a promise is done and gives you its value, so asynchronous code reads from top to bottom." },
    "The promise chain in the last lesson worked, but it needed `.then` callbacks and a variable outside them. With `await` the same job reads like ordinary code. While your function is paused, Node.js is free to run other work, so nothing is blocked.",
    {
      flow: ["await readFile()", "Function pauses", "Other code runs", "Value arrives", "Function goes on"],
      mark: [1],
      caption: "`await` pauses only the function it is in. The thread stays free.",
    },

    { heading: "Syntax" },
    { syntax: `async function name() {
  const value = await promise;
  return value;
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`async`", "Marks a function that may use `await`. The function always returns a promise, so its caller must `await` it too"],
        ["`await`", "Waits for a promise and gives its value. If the promise rejects, `await` throws the error"],
        ["`return value`", "Becomes the value of the promise that the function returns"],
      ],
    },
    "The files `name.txt` and `city.txt` hold `Sara Khan` and `Lahore`, as in the last lesson.",
    {
      code: `import { readFile, writeFile } from "node:fs/promises";

async function saveCard() {
  const name = await readFile("name.txt", "utf8");
  const city = await readFile("city.txt", "utf8");

  await writeFile("card.txt", \`\${name}, \${city}\`);
  return \`\${name}, \${city}\`;
}

const card = await saveCard();
console.log("Card saved:", card);`,
      output: "Card saved: Sara Khan, Lahore",
    },

    { heading: "Top-level await" },
    "The last two lines of that example use `await` outside any function. This is called top-level await, and it works in ES modules. You have used it since the lesson on files. In a CommonJS file it is a `SyntaxError`, which is one more reason this course uses ES modules.",

    { heading: "Errors: try and catch" },
    "When an awaited promise rejects, `await` throws. You catch the error with the same `try` and `catch` you use for other errors.",
    {
      code: `import { readFile } from "node:fs/promises";

async function readSettings() {
  try {
    const text = await readFile("settings.json", "utf8");
    return JSON.parse(text);
  } catch (error) {
    console.log("No settings file, using defaults:", error.code);
    return { theme: "light" };
  }
}

const settings = await readSettings();
console.log(settings.theme);`,
      output: "No settings file, using defaults: ENOENT\nlight",
    },

    { heading: "Waiting on purpose" },
    "`node:timers/promises` has a `setTimeout` that returns a promise. Imported under the name `sleep`, it pauses your code for a number of milliseconds.",
    {
      code: `import { setTimeout as sleep } from "node:timers/promises";

console.log("Ready");
await sleep(1000);
console.log("One second later");`,
      output: "Ready\nOne second later",
    },

    { heading: "Several jobs at once: Promise.all" },
    "These two functions stand for slow jobs, such as two questions to a database. Each takes 300 milliseconds. Awaited one after the other, they take 600.",
    {
      code: `import { setTimeout as sleep } from "node:timers/promises";

async function loadUser() {
  await sleep(300);
  return "Ayesha Malik";
}

async function loadOrders() {
  await sleep(300);
  return ["tea", "samosa"];
}

const user = await loadUser();
const orders = await loadOrders();

console.log(user, orders);`,
      output: "Ayesha Malik [ 'tea', 'samosa' ]",
    },
    "The two jobs do not need each other. `Promise.all` starts both at once and waits until both are done. Replace the two `await` lines with this one, and the output is the same in half the time.",
    { code: "const [user, orders] = await Promise.all([loadUser(), loadOrders()]);" },
    {
      bars: [["One by one", 600], ["Promise.all", 300]],
      unit: "ms",
      caption: "The time the two versions took, rounded.",
    },
    {
      table: [
        ["Write this", "Use it when"],
        ["`await a(); await b();`", "The second job needs the result of the first"],
        ["`await Promise.all([a(), b()])`", "The jobs are independent and you need all of them. One failure rejects the whole thing"],
        ["`await Promise.allSettled([a(), b()])`", "You want the outcome of every job, even when some fail"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `await`. You get a promise, such as `Promise { <pending> }`, in place of the value.",
        "Using `await` inside `forEach`. `forEach` does not wait for it, so the code after the loop runs first. Use `for...of`.",
        "Awaiting independent jobs one by one. Use `Promise.all` and save the time.",
        "Leaving out `try` and `catch` around an `await` that can fail. The error stops the program.",
      ],
    },
  ],
  quiz: [
    ask("What does `await` do?", ["It starts a new thread", "It waits for a promise and gives its value", "It makes a function run two times"], 1, "The code after it continues when the promise is done."),
    ask("How do you handle an error from an awaited promise?", ["With `try` and `catch`", "With an `if` statement before the `await`", "It cannot be handled"], 0, "A rejected promise makes `await` throw, and `catch` receives the error."),
    ask("Two independent jobs take 300 ms each. How long does `await Promise.all([a(), b()])` take?", ["About 600 ms", "About 150 ms", "About 300 ms"], 2, "Both jobs run during the same 300 ms."),
    ask("Where does top-level `await` work?", ["In ES modules", "In CommonJS files", "Only inside `forEach`"], 0, "In a CommonJS file, `await` outside an `async` function is a `SyntaxError`."),
  ],
};

export default lesson;
