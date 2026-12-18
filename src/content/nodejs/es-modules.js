import { ask } from "@/content/ask";

const lesson = {
  id: "es-modules",
  title: "ES modules",
  minutes: 8,
  body: [
    { definition: "ES modules are the standard module system of JavaScript. A file shares values with `export`, and another file loads them with `import`. The same syntax works in browsers and in Node.js." },
    "You met `import` and `export` in the JavaScript course. Node.js supports them too. But CommonJS came first, so you must tell Node.js that your files are ES modules.",
    {
      compare: [
        { title: "CommonJS", lines: ["`const { add } = require(\"./math\");`", "`module.exports = { add };`"] },
        { title: "ES modules", tone: "good", lines: ["`import { add } from \"./math.js\";`", "`export { add };`"] },
      ],
      caption: "The same two jobs, loading and sharing, in both systems.",
    },

    { heading: "Tell Node.js to use ES modules" },
    "Create a file named `package.json` next to your code, with this content. It makes every `.js` file in the project an ES module. The next lesson explains the rest of this file.",
    { code: `{
  "type": "module"
}`, language: "js" },

    { heading: "Syntax" },
    { syntax: `// share by name
export function name() {}
export const name = value;

// share one main thing
export default value;

// load
import { name } from "./file.js";
import anyName from "./file.js";` },
    {
      table: [
        ["Part", "What it means"],
        ["`export`", "Shares one name. A file can have many of these"],
        ["`export default`", "Shares the main value of the file. A file can have one"],
        ["`import { name }`", "Loads a named export. The name must match"],
        ["`import anyName`", "Loads the default export. You choose the name"],
        ["`\"./file.js\"`", "The path, with the file ending. The ending is required"],
      ],
    },

    { heading: "Named exports" },
    "This is `math.js`. It shares three names. After it comes `app.js`, in the same folder.",
    {
      code: `export const TAX_RATE = 0.1;

export function add(a, b) {
  return a + b;
}

export function addTax(price) {
  return price + price * TAX_RATE;
}`,
    },
    {
      code: `import { add, addTax, TAX_RATE } from "./math.js";

console.log(add(2, 3));
console.log(addTax(200));
console.log(TAX_RATE);`,
      output: "5\n220\n0.1",
    },

    { heading: "A default export" },
    "This `greet.js` has one default export and one named export. In the file that loads them, the default export is imported without braces. The named one keeps its braces.",
    {
      code: `export default function greet(name) {
  return \`Hello, \${name}\`;
}

export const language = "English";`,
    },
    {
      code: `import greet, { language } from "./greet.js";

console.log(greet("Omar Ali"));
console.log(language);`,
      output: "Hello, Omar Ali\nEnglish",
    },

    { heading: "Built-in modules and the node: prefix" },
    "Built-in modules are imported by name, with `node:` in front. The prefix tells every reader that this module is part of Node.js and not a package from npm. In the example, the first line imports the whole module as one object, and the second line imports one function from it. `extname` gives the ending of a file name, and `basename` gives the last part of a path.",
    {
      code: `import path from "node:path";
import { basename } from "node:path";

console.log(path.extname("photo.png"));
console.log(basename("/home/omar/photo.png"));`,
      output: ".png\nphoto.png",
    },

    { heading: "CommonJS and ES modules compared" },
    {
      table: [
        ["Job", "CommonJS", "ES modules"],
        ["Load", "`require(\"./math\")`", "`import ... from \"./math.js\"`"],
        ["Share", "`module.exports`", "`export`"],
        ["File ending in the path", "Optional", "Required"],
        ["Rename while loading", "`const { add: sum } = require(...)`", "`import { add as sum } from ...`"],
        ["Everything as one object", "`const math = require(...)`", "`import * as math from ...`"],
        ["File ending that forces it", "`.cjs`", "`.mjs`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the file ending. `import { add } from \"./math\"` fails with `ERR_MODULE_NOT_FOUND`. Write `\"./math.js\"`.",
        "Using `require` in an ES module. Node.js answers `ReferenceError: require is not defined in ES module scope`.",
        "Using braces for a default export. `import { greet } from \"./greet.js\"` fails, because the module `does not provide an export named 'greet'`.",
        "Leaving out `\"type\": \"module\"` because the program ran without it. Recent versions of Node.js can recognise an ES module by its `import` and `export` lines, but other tools may not. Set the type.",
      ],
    },
    "From here on, every example in this course uses ES modules and the `node:` prefix. Keep a `package.json` with `\"type\": \"module\"` in your practice folder.",
  ],
  quiz: [
    ask("How do you tell Node.js that all `.js` files in a project are ES modules?", ["Add `\"type\": \"module\"` to `package.json`", "Name every file `module.js`", "Run them with `node --import`"], 0, "The `type` field in `package.json` decides how `.js` files are read."),
    ask("Which import is correct in a Node.js ES module?", ["`import { add } from \"./math\";`", "`import { add } from \"./math.js\";`", "`import { add } = require(\"./math.js\");`"], 1, "ES modules need the file ending in the path."),
    ask("What does the `node:` prefix in `import fs from \"node:fs\"` say?", ["The module must be downloaded first", "The module is in the current folder", "The module is built into Node.js"], 2, "`node:` marks a built-in module, so nobody mistakes it for an npm package."),
    ask("How many default exports can one file have?", ["One", "Two", "As many as you like"], 0, "A file can have many named exports and one default export."),
  ],
};

export default lesson;
