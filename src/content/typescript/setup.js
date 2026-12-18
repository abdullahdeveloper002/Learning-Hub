import { ask } from "@/content/ask";

const lesson = {
  id: "setup",
  title: "Installing and running TypeScript",
  minutes: 8,
  body: [
    { definition: "The TypeScript compiler is a program named `tsc`. It checks a `.ts` file for type mistakes and writes a `.js` file that can run." },
    "You can read this whole course and use the editor on each page without installing anything. For your own projects you need TypeScript on your computer. It is installed with npm, the tool that comes with Node.js.",
    {
      flow: [["hello.ts", "you write this"], ["npx tsc", "checks and converts"], ["hello.js", "plain JavaScript"], ["node hello.js", "runs it"]],
      caption: "The path of a TypeScript file on your computer.",
    },

    { heading: "Install TypeScript" },
    "Open a terminal in an empty folder. The first command makes the folder an npm project. The second adds TypeScript to it. `-D` saves it as a development tool: it is needed while you write the code, not while the program runs.",
    {
      code: `npm init -y
npm install -D typescript`,
      language: "terminal",
    },

    { heading: "Compile and run a file" },
    {
      code: `const student: string = "Sara Khan";
let marks: number = 85;

console.log(student, "got", marks);`,
    },
    "Save the code above in a file named `hello.ts`. `npx` runs a tool that is installed in the project. `npx tsc hello.ts` checks the file and writes `hello.js` next to it. Then Node.js runs the `.js` file.",
    {
      code: `npx tsc hello.ts
node hello.js`,
      output: "Sara Khan got 85",
      language: "terminal",
    },

    { heading: "When there is a type mistake" },
    "Add the line `marks = \"eighty five\";` as line 3 and compile again. Now `tsc` prints an error.",
    {
      code: `npx tsc hello.ts`,
      output: "hello.ts(3,1): error TS2322: Type 'string' is not assignable to type 'number'.",
      language: "terminal",
    },
    "The message names the file, then the line and the column in brackets: `(3,1)` is line 3, column 1. `TS2322` is the number of this kind of error. The sentence at the end says what is wrong. By default `tsc` still writes `hello.js` when it reports an error, so read what it prints before you run anything.",

    { heading: "A project with tsconfig.json" },
    "A real project has many files and its own settings. `npx tsc --init` creates a file named `tsconfig.json` that holds the settings. After that, run `npx tsc` with no file name. It checks every `.ts` file in the project. A later lesson explains the settings.",
    {
      table: [
        ["Command", "What it does"],
        ["`npx tsc hello.ts`", "Checks one file and writes `hello.js`. For a folder that has no `tsconfig.json`"],
        ["`npx tsc --init`", "Creates `tsconfig.json`"],
        ["`npx tsc`", "Checks and compiles the whole project, using `tsconfig.json`"],
        ["`npx tsc --noEmit`", "Only checks. Writes no `.js` files"],
        ["`npx tsc --watch`", "Keeps running and checks again each time you save"],
      ],
    },

    { heading: "Running a .ts file directly" },
    "New versions of Node.js, such as Node.js 24, can run a TypeScript file without `tsc`: `node hello.ts`. Node removes the types and runs what is left. It does not check the types. So a type mistake is not reported, and the code runs anyway. Use `npx tsc --noEmit` when you want the check.",

    { heading: "VS Code and the editor on this site" },
    "VS Code understands TypeScript without any extension. It draws a red line under a type mistake while you type. Hold the mouse over the red line to read the message. Hold it over any variable to see its type.",
    {
      compare: [
        { title: "The editor on this site", lines: ["Removes the types.", "Runs the JavaScript that is left.", "Shows what `console.log` prints.", "Does not report type errors."] },
        { title: "VS Code or tsc", tone: "good", lines: ["Checks every type.", "Reports type errors before the code runs."] },
      ],
      caption: "The editor here is for trying code quickly. The type check happens in a real editor or with `tsc`.",
    },
    "So code with a wrong type still runs here. When a lesson shows a comment that starts with `// Error:`, that is the message a real editor or `tsc` gives for the line above it. To see these errors yourself, copy the code into VS Code.",

    { heading: "Common mistakes" },
    {
      list: [
        "Changing `hello.ts` and running `node hello.js` without compiling again. The `.js` file is still the old one.",
        "Editing the `.js` file by hand. The next `npx tsc` writes over it. Always edit the `.ts` file.",
        "Thinking the code is correct because `node hello.ts` ran it. Node does not check types.",
        "Typing `tsc` without `npx`. TypeScript is installed inside the project, so the terminal does not know the name `tsc` by itself.",
      ],
    },
  ],
  code: `// This editor removes the types and runs the JavaScript.
// Try: change 85 to "eighty five". It still runs here.
// A real editor or tsc would report a type error on that line.
const student: string = "Sara Khan";
let marks: number = 85;

console.log(student, "got", marks);`,
  quiz: [
    ask("Which command adds TypeScript to a project?", ["`npm install -D typescript`", "`node install tsc`", "`npx tsc --init`"], 0, "npm installs it, and `-D` saves it as a development tool."),
    ask("What does `npx tsc hello.ts` write when the file has no mistakes?", ["A `tsconfig.json` file", "A `hello.js` file", "Nothing"], 1, "It checks the file and writes the plain JavaScript next to it."),
    ask("What does the editor on this site do with a type mistake?", ["It stops and shows the type error", "It fixes the mistake", "It runs the code anyway, because it only removes the types"], 2, "It does not check types. A real editor or `tsc` does."),
    ask("You run `node hello.ts` on a new version of Node.js. Are the types checked?", ["Yes, like with `tsc`", "No, Node only removes them", "Only in files that have a `tsconfig.json`"], 1, "Node removes the types and runs the rest. Use `npx tsc --noEmit` to check."),
  ],
};

export default lesson;
