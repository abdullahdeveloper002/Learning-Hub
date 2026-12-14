import { ask } from "@/content/ask";

const lesson = {
  id: "typescript-intro",
  title: "TypeScript: a first look",
  minutes: 10,
  body: [
    { definition: "TypeScript is JavaScript with types added. You write what kind of value each variable should hold, and a tool checks it before the code runs." },
    "JavaScript lets you call `total(\"5\", \"three\")` and only fails in a strange way later. TypeScript tells you about the mistake in your editor, while you type.",
    "Browsers cannot run TypeScript. A tool turns your `.ts` file into a normal `.js` file first, and the types are removed. So TypeScript is a checker, and JavaScript is still what runs.",

    {
      flow: [
        ["app.ts", "JavaScript plus types"],
        ["TypeScript", "checks, then removes types"],
        ["app.js", "plain JavaScript"],
        ["Browser or Node", "runs it"],
      ],
      via: ["compile", "creates", "runs in"],
      mark: [1],
      caption: "The types exist only while you write. The browser never sees them.",
    },

    {
      compare: [
        { title: "JavaScript", tone: "bad", lines: ["Runs the wrong call", "The bug appears for the user", "You search for the cause"] },
        { title: "TypeScript", tone: "good", lines: ["Marks the wrong call in the editor", "The bug appears while you type", "The message names the cause"] },
      ],
      caption: "The same mistake, found at a different time",
    },

    "Watch TypeScript turn into JavaScript.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["app.ts", "type check", "app.js", "browser"], mark: ["app.ts"], note: "You write `app.ts`: JavaScript with types, such as `price: number`." },
          { cells: ["app.ts", "type check", "app.js", "browser"], mark: ["type check"], done: ["app.ts"], note: "The TypeScript tool checks the types. If you pass the text \"5\" where a number is needed, it reports the mistake now, before anything runs." },
          { cells: ["app.ts", "type check", "app.js", "browser"], mark: ["app.js"], done: ["app.ts", "type check"], note: "When the check passes, the types are removed. What is left is a normal `app.js` file." },
          { cells: ["app.ts", "type check", "app.js", "browser"], mark: ["browser"], done: ["app.ts", "type check", "app.js"], note: "The browser only ever runs the JavaScript. It never sees the types." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "let name: string = \"Sara\";\nlet age: number = 20;\nlet done: boolean = false;\nlet scores: number[] = [1, 2, 3];\n\nfunction add(a: number, b: number): number {\n  return a + b;\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`: string`", "A type. After the colon you say what the value is"],
        ["`number`, `boolean`", "The basic types"],
        ["`number[]`", "A list of numbers"],
        ["`(a: number): number`", "The type of each argument, then the type of the result"],
        ["`.ts` file", "A file that holds TypeScript"],
      ],
    },
    "Often you can leave the type out. TypeScript works it out from the value, so `let age = 20` is already a `number`.",

    { heading: "Objects and choices" },
    "Use a `type` or an `interface` to describe the shape of an object. A union type, written with `|`, allows more than one kind of value.",
    {
      code: `type User = {
  name: string;
  age: number;
  email?: string;   // the question mark means optional
};

type Id = number | string;   // either one is allowed

function greet(user: User): string {
  return "Hello " + user.name;
}`,
    },
    {
      table: [
        ["Idea", "Example", "Meaning"],
        ["Optional", "`email?: string`", "May be missing"],
        ["Union", "`number | string`", "One of the two"],
        ["Literal", "`\"on\" | \"off\"`", "Only those exact values"],
        ["`any`", "`let x: any`", "Turns the check off. Avoid it"],
        ["Generic", "`Array<number>`", "A type that takes a type"],
      ],
    },

    { heading: "What TypeScript catches" },
    "These calls are not valid, and TypeScript shows an error before you run anything:",
    {
      code: `function add(a: number, b: number): number {
  return a + b;
}

add(2, "3");              // Error: "3" is a string, not a number
add(2);                   // Error: a second argument is needed

const user: User = { name: "Sara" };   // Error: age is missing
user.nmae;                             // Error: no property "nmae"`,
    },

    { heading: "When to use TypeScript" },
    {
      list: [
        "In bigger projects, where many people change the same code.",
        "When a function is used in many places and its input must stay correct.",
        "When you want better hints and auto-complete in your editor.",
        "For a small page or a quick test, plain JavaScript is fine.",
      ],
    },

    { heading: "Examples" },
    "The playground runs JavaScript, so here is the problem that TypeScript prevents. JavaScript accepts the wrong call and gives a strange answer.",
    {
      code: `function total(price, count) {
  return price * count;
}

console.log(total(5, 3));
console.log(total("5", "three"));`,
      output: "15\nNaN",
    },
    "A common way to get safety in plain JavaScript is a check at run time. TypeScript does a similar check, but earlier.",
    {
      code: `function total(price, count) {
  if (typeof price !== "number" || typeof count !== "number") {
    throw new TypeError("price and count must be numbers");
  }
  return price * count;
}

try {
  console.log(total("5", "three"));
} catch (error) {
  console.log(error.message);
}`,
      output: "price and count must be numbers",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `any` whenever a type is hard. This removes the safety you wanted.",
        "Thinking types exist at run time. They are removed, so they cannot check data from a server.",
        "Writing types for everything. Let TypeScript work out the easy ones.",
        "Ignoring the error messages. They usually name the exact line and the cause.",
      ],
    },
    { note: "TypeScript is JavaScript with a seat belt. Learn JavaScript first, then add types when your project grows." },
  ],
  code: `function total(price, count) {
  return price * count;
}

console.log(total(5, 3));
console.log(total("5", "three"));`,
  quiz: [
    ask("What does a browser run?", ["TypeScript directly", "The JavaScript made from it", "The types"], 1, "The types are removed when the file is compiled."),
    ask("What does `let age: number` mean?", ["`age` must hold a number", "`age` is a function", "`age` is optional"], 0, "The type follows the colon."),
    ask("When does TypeScript tell you about a wrong call?", ["While you write, before the code runs", "Only when a user finds it", "Never"], 0, "That is its main use."),
    ask("What does `string | number` allow?", ["Only text", "Text or a number", "Nothing"], 1, "The bar means \"or\"."),
    ask("Why avoid `any`?", ["It is slow", "It turns the type check off", "It is not allowed"], 1, "You lose the protection."),
  ],
};

export default lesson;
