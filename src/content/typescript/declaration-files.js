import { ask } from "@/content/ask";

const lesson = {
  id: "declaration-files",
  title: "Types for libraries",
  minutes: 8,
  body: [
    { definition: "A declaration file is a file ending in `.d.ts` that describes the types of some JavaScript code. It holds only types. It has no code that runs." },
    "Most libraries you install with npm reach you as plain JavaScript. TypeScript cannot read types out of JavaScript. So the types travel next to the code, in a `.d.ts` file. With it, your editor knows every function of the library and what it accepts.",
    {
      flow: [["price-tools.js", "the code that runs"], ["price-tools.d.ts", "the types only"], ["your file.ts", "checked with them"]],
      caption: "The `.js` file is for the computer. The `.d.ts` file is for TypeScript.",
    },

    { heading: "What a .d.ts file looks like" },
    "It lists what exists, with types, and stops there. Function bodies are missing. This one describes a small library with one type and one function.",
    {
      code: `// price-tools.d.ts
export type Money = {
  amount: number;
  currency: string;
};

export declare function format(money: Money): string;`,
    },
    "The word `declare` means: this exists somewhere else, here is only its type.",

    { heading: "Three cases when you install a library" },
    {
      compare: [
        { title: "Types included", lines: ["The package has its own `.d.ts` files", "Install it and import it", "Nothing more to do"] },
        { title: "Types in @types", lines: ["The types are a second package", "Its name is `@types/` plus the library name", "Install both"] },
        { title: "No types at all", lines: ["Usually a small or old library", "Write a short `.d.ts` file yourself", "Or declare the module with no details"] },
      ],
      caption: "You find out which case you have by importing the library. TypeScript tells you when types are missing.",
    },
    "When the types are missing, the import shows an error that starts like this. The rest of the message suggests the fix.",
    {
      code: `Could not find a declaration file for module 'old-lib'.`,
      language: "text",
    },

    { heading: "@types packages" },
    "Volunteers write types for thousands of JavaScript libraries and publish them under the name `@types/...`. The library `lodash`, for example, has its types in `@types/lodash`. Types are needed only while you write code, so install them with `-D`. You never import from `@types/lodash` yourself. TypeScript finds it by the name.",
    {
      code: `npm install lodash
npm install -D @types/lodash`,
      language: "terminal",
    },
    "Some `@types` packages do not belong to an import. They describe names that exist everywhere, such as `process` in Node.js, which is described by `@types/node`. List those in `tsconfig.json`:",
    {
      code: `{
  "compilerOptions": {
    "types": ["node"]
  }
}`,
      language: "js",
    },

    { heading: "Writing your own with declare" },
    "For a library with no types, make a `.d.ts` file in your `src` folder and describe the parts you use. The file name can be anything.",
    {
      code: `// src/old-lib.d.ts
declare module "old-lib" {
  export function shout(text: string): string;
}`,
    },
    "A page sometimes gets a global variable from a script tag. TypeScript cannot see that script. `declare` tells it the variable exists.",
    {
      code: `// Pretend another script made this global variable.
Object.assign(globalThis, { APP_VERSION: "2.4.1" });

// This line makes no variable. It only gives the type.
declare const APP_VERSION: string;

console.log(APP_VERSION.split("."));`,
      output: "[\"2\",\"4\",\"1\"]",
    },
    {
      table: [
        ["Code", "What it describes"],
        ["`declare const NAME: string;`", "A global variable that exists somewhere else"],
        ["`declare function track(eventName: string): void;`", "A global function that exists somewhere else"],
        ["`declare module \"old-lib\" { ... }`", "The exports of a library with no types"],
        ["`declare module \"old-lib\";`", "The short form. Everything from the library is `any`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Putting real code in a `.d.ts` file. Nothing in it runs, and it makes no JavaScript. Code belongs in a `.ts` file.",
        "Installing `@types/...` for a library that already has its own types. It is not needed.",
        "Using `declare const` for a variable that does not exist. TypeScript believes you, and the program stops when it runs.",
        "Using the short `declare module \"old-lib\";` and leaving it. It removes the error and all the checking. Describe at least the functions you call.",
      ],
    },
    { note: "TypeScript can write `.d.ts` files for your own code. Set `\"declaration\": true` in `tsconfig.json`. You need this only when you publish a library for others." },
  ],
  code: `// A .d.ts file holds shapes like this one, and no code.
interface PriceTools {
  format(amount: number, currency: string): string;
  addTax(amount: number, percent: number): number;
}

// Pretend this object comes from a JavaScript library.
// The interface is all TypeScript knows about it.
const priceTools: PriceTools = {
  format(amount, currency) {
    return currency + " " + amount.toFixed(2);
  },
  addTax(amount, percent) {
    return amount + (amount * percent) / 100;
  },
};

// Try: add a method named half to the interface and to the object.
const total = priceTools.addTax(1500, 10);
console.log(priceTools.format(total, "Rs"));`,
  quiz: [
    ask("What does `declare const API_URL: string;` do?", ["It creates the variable with an empty string", "It imports the variable", "It tells TypeScript the variable exists somewhere else"], 2, "`declare` gives only the type. No JavaScript is made from that line."),
    ask("A library has no types of its own. What do you try first?", ["Install `@types/` plus the library name", "Turn `strict` off", "Rename the library file to `.ts`"], 0, "Types for many libraries are published as separate `@types` packages."),
    ask("What is in a `.d.ts` file?", ["JavaScript code with comments", "Only type descriptions, no code that runs", "The settings of the compiler"], 1, "A declaration file describes shapes. The real code is in a `.js` file."),
  ],
};

export default lesson;
