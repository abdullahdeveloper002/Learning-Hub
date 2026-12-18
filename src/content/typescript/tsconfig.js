import { ask } from "@/content/ask";

const lesson = {
  id: "tsconfig",
  title: "tsconfig.json",
  minutes: 8,
  body: [
    { definition: "`tsconfig.json` is the settings file of a TypeScript project. It tells the compiler `tsc` which files to check, how strict to be, and what JavaScript to write." },
    "You made this file earlier with `npx tsc --init`. Without it you would type the same options on every run. With it, the whole team and every tool use the same rules. The file sits in the top folder of the project.",
    {
      flow: [["src/*.ts", "your code"], ["tsc", "uses tsconfig.json"], ["dist/*.js", "JavaScript to run"]],
      caption: "`include` chooses the input. `outDir` chooses where the output goes. The other options decide how the work is done.",
    },

    { heading: "A small tsconfig.json" },
    "The file has two main parts. `compilerOptions` holds the settings for the compiler. `include` lists what to compile.",
    {
      code: `{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "strict": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"]
}`,
      language: "js",
    },
    {
      table: [
        ["Option", "What it does"],
        ["`target`", "The JavaScript version to write, such as `es2022`. Newer syntax is rewritten for an older target"],
        ["`module`", "How `import` and `export` are written. `nodenext` is for Node.js. `esnext` is for a project built by a tool such as Vite"],
        ["`strict`", "Turns on the whole group of strict checks"],
        ["`rootDir`", "The folder that holds your TypeScript files"],
        ["`outDir`", "The folder for the JavaScript files"],
        ["`include`", "The files or folders to compile"],
      ],
    },

    { heading: "Running the compiler" },
    "In the project folder, run `tsc` with no file name. It finds `tsconfig.json` by itself. With the settings above, `src/index.ts` becomes `dist/index.js`.",
    {
      table: [
        ["Command", "What it does"],
        ["`npx tsc`", "Checks the project and writes the JavaScript"],
        ["`npx tsc --noEmit`", "Only checks. Writes no files"],
        ["`npx tsc --watch`", "Keeps running and checks again each time you save"],
      ],
    },

    { heading: "strict" },
    "`strict` is one switch for a group of checks. The two you will meet most are `noImplicitAny` and `strictNullChecks`. Keep `strict` on. Since TypeScript 6 it is on even when the file does not mention it.",
    {
      table: [
        ["Option", "What it checks"],
        ["`noImplicitAny`", "A parameter with no type and no way to work one out is an error, not a silent `any`"],
        ["`strictNullChecks`", "`null` and `undefined` are their own types. You must handle them before using a value"],
      ],
    },
    "With `noImplicitAny`, a forgotten type is reported:",
    {
      code: `function double(amount) {
  // Error: Parameter 'amount' implicitly has an 'any' type.
  return amount * 2;
}`,
    },
    "With `strictNullChecks`, `find` gives `string | undefined`, and you may not use the result as if it were always a string:",
    {
      code: `const cities = ["Lahore", "Karachi"];
const found = cities.find((city) => city.startsWith("M"));

console.log(found.length);
// Error: 'found' is possibly 'undefined'.`,
    },
    "Without these two checks, both programs compile. The first accepts `double(\"abc\")`. The second stops with an error when it runs. The next lesson shows how to handle `null` and `undefined`.",
    "You can turn one check of the group off by naming it after `strict`. Do this only for a short time, for example while moving an old JavaScript project to TypeScript.",
    {
      code: `{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": false
  }
}`,
      language: "js",
    },

    { heading: "include" },
    "`include` takes folders, files, or patterns with `*`, such as `[\"src\", \"tests/**/*.ts\"]`. If you leave it out, every `.ts` file in the project folder is compiled. The `node_modules` folder is skipped.",

    { heading: "Common mistakes" },
    {
      list: [
        "Running `npx tsc index.ts` in a project. With a file name, `tsc` does not use `tsconfig.json`, and TypeScript 6 stops with an error about it. Run `npx tsc` alone.",
        "Setting `outDir` without `rootDir` when your code is in `src`. TypeScript 6 then stops and asks you to set `rootDir`.",
        "Turning `strict` off to remove errors. The errors are the reason to use TypeScript.",
        "Thinking that a type error stops the output. By default `tsc` still writes the JavaScript files. Read the errors before you run the result.",
      ],
    },
    { note: "Unlike normal JSON files, `tsconfig.json` may contain comments. The file that `tsc --init` writes is full of them." },
  ],
  code: `// This program follows the strict rules.
// noImplicitAny: every parameter has a type.
function double(amount: number): number {
  return amount * 2;
}

// strictNullChecks: find may give undefined, so we check first.
// Try: search for "M" and see which branch runs.
const cities = ["Lahore", "Karachi"];
const found = cities.find((city) => city.startsWith("K"));

if (found !== undefined) {
  console.log(found, "has", found.length, "letters");
} else {
  console.log("No city found");
}

console.log(double(21));`,
  quiz: [
    ask("What does `\"outDir\": \"dist\"` do?", ["It deletes the `dist` folder", "It puts the JavaScript files in the `dist` folder", "It reads TypeScript files from `dist`"], 1, "`outDir` is where the output goes. `include` and `rootDir` are about the input."),
    ask("Which option reports a parameter that has no type?", ["`target`", "`strictNullChecks`", "`noImplicitAny`"], 2, "Without it, the parameter would become `any` without any message."),
    ask("What does `\"strict\": true` turn on?", ["A group of checks, such as `noImplicitAny` and `strictNullChecks`", "Faster compiling", "Automatic fixing of errors"], 0, "It is one switch for the whole family of strict checks."),
    ask("How do you compile a project that has a `tsconfig.json`?", ["`npx tsc index.ts`", "`npx tsc`", "`npx tsconfig`"], 1, "With no file name, `tsc` reads `tsconfig.json` and compiles what `include` lists."),
  ],
};

export default lesson;
