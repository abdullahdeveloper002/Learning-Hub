import { ask } from "@/content/ask";

const lesson = {
  id: "modules",
  title: "Modules",
  minutes: 6,
  body: [
    { definition: "A module is a JavaScript file with its own scope. It chooses which names to share with `export`, and other files use them with `import`." },
    "Real projects split code into files. Each file is a module: it exports what others may use and imports what it needs.",
    "Write `export function add() {}` in one file and `import { add } from \"./math.js\"` in another.",

    {
      graph: {
        nodes: { "main.js": [1, 0], "math.js": [0, 1], "format.js": [2, 1] },
        edges: [["main.js", "math.js"], ["main.js", "format.js"]],
        directed: true,
        mark: ["main.js"],
      },
      caption: "`main.js` imports from `math.js` and `format.js`. Each arrow points to the file that exports.",
    },

    "Watch what a module shares.",
    {
      steps: {
        lanes: ["math.js", "main.js"],
        frames: [
          { lanes: [["add", "secret"], []], note: "`math.js` has two functions: `add` and `secret`. Only the names it exports can be used by others." },
          { lanes: [["add", "secret"], []], mark: ["add"], note: "`export function add() {}` shares `add`. `secret` has no `export`, so it stays private." },
          { lanes: [["add", "secret"], ["add"]], mark: ["add"], note: "`import { add } from \"./math.js\"` gives `main.js` the name `add`." },
          { lanes: [["add", "secret"], ["add"]], mark: ["secret"], note: "`import { secret }` would fail. The module does not export `secret`, so the import is an error." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "// math.js\nexport const name = value;\nexport default mainThing;\n\n// main.js\nimport mainThing, { name } from \"./math.js\";" },
    {
      table: [
        ["Part", "What it means"],
        ["`export`", "Shares a name with other files"],
        ["`export default`", "The main export. A file can have only one"],
        ["`import { name }`", "Takes a named export. The name must match"],
        ["`import mainThing`", "Takes the default export. You choose the name"],
        ["`\"./math.js\"`", "The path to the file. `./` means the same folder"],
      ],
    },

    { heading: "When to use modules" },
    {
      list: [
        "When one file becomes long and hard to read.",
        "To use the same functions in several places.",
        "To keep helper variables hidden inside their file.",
        "To use code that other people have published as packages.",
      ],
    },

    { heading: "Examples" },
    "A file can have several named exports.",
    {
      code: `// shapes.js
export const PI = 3.14;
export function circleArea(r) {
  return PI * r * r;
}

// main.js
import { circleArea, PI } from "./shapes.js";
console.log(circleArea(2), PI);`,
    },
    "A default export is imported without braces. `as` gives an import another name.",
    {
      code: `// user.js
export default class User {}
export const limit = 10;

// main.js
import User, { limit as userLimit } from "./user.js";`,
    },
    "In a web page, add `type=\"module\"` to the script, or `import` will not work.",
    {
      code: `<script type="module" src="main.js"></script>`,
    },

    { heading: "Import and export forms" },
    {
      table: [
        ["Write this", "What it does"],
        ["`export const x = 1`", "Named export"],
        ["`export { a, b }`", "Exports several names at once"],
        ["`export default x`", "Default export"],
        ["`import { a } from \"./f.js\"`", "Imports a named export"],
        ["`import x from \"./f.js\"`", "Imports the default export"],
        ["`import * as tools from \"./f.js\"`", "Imports all exports as one object"],
        ["`import { a as b } from \"./f.js\"`", "Imports under a new name"],
        ["`await import(\"./f.js\")`", "Loads a module later, when needed"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using braces for a default export, or leaving them out for a named one.",
        "Leaving out `./` or `.js` in the path. Browsers need both for your own files, although some build tools let you skip `.js`.",
        "Opening the page directly from your computer. Browsers load modules through a server.",
        "Trying to change an imported name. Imports are read-only.",
      ],
    },
    { note: "The editor here runs one file, so the example below keeps the \"module\" in an object." },
  ],
  code: `// math.js would say: export const add = (a, b) => a + b;
const math = {
  add: (a, b) => a + b,
  half: (n) => n / 2,
};

// main.js would say: import { add, half } from "./math.js";
const { add, half } = math;

console.log(add(2, 3));
console.log(half(10));`,
  quiz: [
    ask("What makes a function usable by other files?", ["`export`", "`return`"], 0, "Only exported names can be imported."),
    ask("Why split code into modules?", ["Easier to manage and reuse", "It changes the language"], 0, "Small files are easier to read."),
    ask("How many default exports can one file have?", ["As many as you like", "None", "One"], 2, "A file has at most one default export."),
    ask("How do you import a named export `add`?", ["`import add from \"./math.js\"`", "`import { add } from \"./math.js\"`", "`include add`"], 1, "Named exports go inside braces."),
  ],
};

export default lesson;
