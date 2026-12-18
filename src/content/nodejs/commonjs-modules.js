import { ask } from "@/content/ask";

const lesson = {
  id: "commonjs-modules",
  title: "CommonJS modules",
  minutes: 8,
  body: [
    { definition: "A module is a file of code with its own private scope. CommonJS is the original module system of Node.js: a file shares values with `module.exports`, and another file loads them with `require`." },
    "A program in one long file is hard to read and hard to fix. With modules you split it into small files that each do one job. Each file chooses what it shares. Everything else stays hidden inside it.",
    {
      flow: [["math.js", "shares add"], ["app.js", "uses add"]],
      via: ["require"],
      caption: "`math.js` puts `add` in `module.exports`. `app.js` gets it with `require`.",
    },

    { heading: "Syntax" },
    { syntax: `// in the file that shares
module.exports = { name1, name2 };

// in the file that uses them
const { name1, name2 } = require("./file");` },
    {
      table: [
        ["Part", "What it means"],
        ["`module.exports`", "The value this file gives to other files. Often an object with several names in it"],
        ["`require(\"./file\")`", "Runs the file and returns its `module.exports`"],
        ["`./`", "A file in the same folder. `../` means one folder up"],
        ["`{ name1, name2 }`", "Destructuring: takes those names out of the object"],
      ],
    },

    { heading: "Sharing several things" },
    "Put these two files in the same folder. The first one is `math.js`.",
    {
      code: `function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = { add, multiply };`,
    },
    "The second one is `app.js`. Run it with `node app.js`.",
    {
      code: `const { add, multiply } = require("./math");

console.log(add(2, 3));
console.log(multiply(4, 5));`,
      output: "5\n20",
    },

    { heading: "Sharing one thing" },
    "`module.exports` does not have to be an object. A file with one job can export one function. This is `greet.js`, and after it the file that loads it. The loading file chooses the variable name.",
    {
      code: `function greet(name) {
  return \`Hello, \${name}\`;
}

module.exports = greet;`,
    },
    {
      code: `const greet = require("./greet");

console.log(greet("Ayesha Malik"));`,
      output: "Hello, Ayesha Malik",
    },

    { heading: "Three things you can require" },
    {
      table: [
        ["You write", "Node.js loads"],
        ["`require(\"./math\")`", "Your own file. The path starts with `./` or `../`. The `.js` ending is optional"],
        ["`require(\"node:path\")`", "A module that is built into Node.js, so there is nothing to install. The `node:` prefix says it is built in"],
        ["`require(\"ms\")`", "A package installed with npm. A later lesson covers packages"],
      ],
    },

    { heading: "What you do not export stays private" },
    "In this `counter.js`, the variable `count` is not in `module.exports`.",
    {
      code: `let count = 0;

function increment() {
  count += 1;
  return count;
}

module.exports = { increment };`,
    },
    {
      code: `const counter = require("./counter");

console.log(counter.increment());
console.log(counter.increment());
console.log(counter.count);`,
      output: "1\n2\nundefined",
    },
    "Other files can change `count` only through `increment`. Node.js runs a module once, the first time it is required. Every later `require` of the same file gets the same saved value, so the count is shared by the whole program.",

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out `./`. `require(\"math\")` looks for a package named `math` and fails with `Cannot find module 'math'`.",
        "Writing `module.export` without the `s`. Nothing is shared, and calling the function fails with `TypeError: add is not a function`.",
        "Adding a new function to the file and forgetting to add it to `module.exports`. It is `undefined` in the other file.",
        "Writing `exports = { add }` without `module.` in front. Nothing is shared. Write `module.exports = { add }`.",
      ],
    },
    { note: "You will find CommonJS in older projects, in tutorials and in many packages, so you must be able to read it. New projects mostly use ES modules. That is the next lesson." },
  ],
  quiz: [
    ask("Which line shares a function named `add` from a CommonJS file?", ["`export add;`", "`require(add);`", "`module.exports = { add };`"], 2, "`module.exports` holds what the file gives to others."),
    ask("What does `require(\"./math\")` return?", ["The `module.exports` of `math.js`", "The text of the file", "Always `undefined`"], 0, "Node.js runs the file and hands you what it exported."),
    ask("Why does `require(\"math\")` fail when `math.js` is in the same folder?", ["The `.js` ending is missing", "Without `./` Node.js looks for a package named `math`", "`require` works only for built-in modules"], 1, "A path to your own file must start with `./` or `../`."),
    ask("A variable in a module is not exported. Can another file read it?", ["Yes, always", "Yes, with `require`", "No, it stays private to its file"], 2, "Each module has its own scope. Only exported values are visible outside."),
  ],
};

export default lesson;
