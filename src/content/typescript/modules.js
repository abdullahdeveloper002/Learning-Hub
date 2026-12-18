import { ask } from "@/content/ask";

const lesson = {
  id: "modules",
  title: "Modules",
  minutes: 8,
  body: [
    { definition: "A module is a file that shares some of its code with other files. `export` marks what a file shares. `import` brings it into another file." },
    "A real project is too big for one file. You put each idea in its own file: the user code in one, the price code in another. A file then says clearly what it needs from the others. In TypeScript, types and interfaces can be exported and imported like functions.",
    {
      tree: ["main.ts", "user.ts", "price.ts"],
      caption: "`main.ts` imports from two other files. Each file holds one idea.",
    },

    { syntax: "export function name() { ... }\nexport type Name = { ... };\n\nimport { name } from \"./file.js\";\nimport type { Name } from \"./file.js\";" },
    {
      table: [
        ["Part", "What it means"],
        ["`export`", "Lets other files use this function, variable, class or type"],
        ["`import { name }`", "Brings in something that was exported with that name"],
        ["`import type { Name }`", "Brings in a type only"],
        ["`\"./file.js\"`", "The path to the other file. `./` means the same folder"],
      ],
    },
    "The examples in this lesson need several files, so they cannot run in the editor on this page. The editor at the bottom shows the same code in one file.",

    { heading: "Exporting" },
    "This is the file `user.ts`. It shares one type and one function. The constant `MIN_AGE` has no `export`, so it stays private to this file.",
    {
      code: `// user.ts
const MIN_AGE = 13;

export type User = {
  fullName: string;
  age: number;
};

export function canJoin(user: User): boolean {
  return user.age >= MIN_AGE;
}`,
    },

    { heading: "Importing" },
    "This is the file `main.ts` in the same folder. It names what it wants in curly braces. The names must match the exported names.",
    {
      code: `// main.ts
import { canJoin } from "./user.js";
import type { User } from "./user.js";

const sara: User = { fullName: "Sara Khan", age: 21 };
console.log(canJoin(sara));`,
    },

    { heading: "import type" },
    "A type does not exist when the program runs. `import type` says that this import is only for checking. It is removed completely from the JavaScript. Many projects turn on a setting called `verbatimModuleSyntax`, and then a type must be imported this way.",
    {
      compare: [
        { title: "import", lines: ["For functions, variables, classes", "Stays in the JavaScript", "The other file is loaded"] },
        { title: "import type", lines: ["For types and interfaces", "Removed from the JavaScript", "Nothing is loaded"] },
      ],
      caption: "Use `import type` for anything that is only a type.",
    },

    { heading: "The file ending in the path" },
    "Look at the path: `\"./user.js\"`, but the file is `user.ts`. This is not a mistake. The path names the file that will exist after `tsc` has turned your code into JavaScript. Node.js needs the full name with `.js`.",
    {
      table: [
        ["Project", "How to write the path"],
        ["Node.js, with `\"module\": \"nodenext\"`", "`\"./user.js\"`"],
        ["A tool that bundles files, such as Vite or Next.js", "`\"./user\"`, with no ending"],
      ],
    },
    "A Node.js project also needs `\"type\": \"module\"` in its `package.json`. It tells Node.js that the files use `import` and `export`.",

    { heading: "Other forms" },
    {
      table: [
        ["Code", "What it does"],
        ["`import { canJoin, type User } from \"./user.js\";`", "Imports a value and a type in one line"],
        ["`export default function start() {}`", "The one main thing of a file. A file can have only one default"],
        ["`import start from \"./start.js\";`", "Imports the default. No braces, and you choose the name"],
        ["`import { canJoin as isAllowed } from \"./user.js\";`", "Imports under another name"],
        ["`import * as user from \"./user.js\";`", "Imports everything as one object: `user.canJoin(...)`"],
        ["`export { canJoin, MIN_AGE };`", "Exports several names in one line, at the end of a file"],
      ],
    },

    { heading: "One file per idea" },
    {
      list: [
        "Name a file after what it holds: `user.ts`, `price.ts`, `date-format.ts`.",
        "Keep a type next to the functions that use it. Put a type in its own file, such as `types.ts`, only when many files share it.",
        "Export only what other files need. Everything else can change freely later.",
        "When a file grows past what you can read in one go, split it by idea.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `export`. The import then fails, because the other file does not share that name.",
        "Forgetting the braces for a named export, or adding them for a default export.",
        "Writing the path without `./`. Then `\"user\"` is read as the name of an installed package.",
        "Two files that import each other. Move the shared part into a third file.",
      ],
    },
  ],
  code: `// In a real project these would be three files.
// Here they are in one file, so the editor can run them.

// --- user.ts
type User = { fullName: string; age: number };
const MIN_AGE = 13;

function canJoin(user: User): boolean {
  return user.age >= MIN_AGE;
}

// --- price.ts
function withTax(price: number): number {
  return Math.round(price * 1.1);
}

// --- main.ts
// Try: add a user who is 10 years old.
const users: User[] = [
  { fullName: "Sara Khan", age: 21 },
  { fullName: "Omar Ali", age: 12 },
];

for (const user of users) {
  console.log(user.fullName, canJoin(user) ? "can join" : "is too young");
}
console.log("Course price with tax:", withTax(2000));`,
  quiz: [
    ask("How do you import a named export called `canJoin`?", ["`import canJoin from \"./user.js\"`", "`import \"canJoin\" from \"./user.js\"`", "`import { canJoin } from \"./user.js\"`"], 2, "Named exports are imported in curly braces. No braces is for a default export."),
    ask("A function in `price.ts` has no `export`. Can `main.ts` import it?", ["Yes, always", "No, it is private to its file", "Only with `import type`"], 1, "Only exported names can be imported by other files."),
    ask("What happens to `import type { User } from \"./user.js\"` in the JavaScript?", ["It is removed completely", "It becomes a normal import", "It becomes a comment"], 0, "Types do not exist when the program runs, so nothing of the import is left."),
    ask("In a Node.js project, the file is `user.ts`. Why does the import say `\"./user.js\"`?", ["It is a typing mistake", "The path names the JavaScript file that `tsc` makes", "TypeScript renames the file when you save"], 1, "Node.js runs the JavaScript, so the path must name that file."),
  ],
};

export default lesson;
