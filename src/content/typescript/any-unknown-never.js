import { ask } from "@/content/ask";

const lesson = {
  id: "any-unknown-never",
  title: "any, unknown, never and void",
  minutes: 8,
  body: [
    { definition: "These are four special types. `any` turns checking off. `unknown` means \"I do not know the type yet\". `void` is for a function that returns nothing. `never` is for something that cannot happen." },
    "You will not write them as often as `string` or `number`. You will see them in error messages and in other people's code, so you need to know what each one says.",
    {
      compare: [
        { title: "any", tone: "bad", lines: ["Accepts every value.", "Lets you do anything with it.", "Nothing is checked, so mistakes get through."] },
        { title: "unknown", tone: "good", lines: ["Accepts every value.", "You must check the type before you use it.", "Mistakes are still caught."] },
      ],
      caption: "Both hold any value. Only `unknown` keeps you safe.",
    },

    { heading: "any" },
    "A value of type `any` is not checked at all. TypeScript accepts this code, and then it fails when it runs, because a number has no `toUpperCase`.",
    {
      code: `let value: any = "hello";
value = 42;

console.log(value.toUpperCase());`,
      output: "TypeError: value.toUpperCase is not a function",
    },
    "`any` can also appear without you writing it. A parameter with no type would be `any`. With the usual strict settings TypeScript reports that, so it does not happen by accident.",
    {
      code: `function double(n) {
  // Error: Parameter 'n' implicitly has an 'any' type.
  return n * 2;
}`,
    },

    { heading: "unknown" },
    "`unknown` also accepts every value. The difference is that you cannot use the value until you have checked what it is. Use it for data that comes from outside your code: text a user typed, a file, a reply from a server.",
    {
      code: `let value: unknown = "hello";

value.toUpperCase();
// Error: 'value' is of type 'unknown'.`,
    },
    "A check with `typeof` tells TypeScript the type inside the `if`. This is called narrowing, and a later lesson covers it fully.",
    {
      code: `function size(input: unknown): number {
  if (typeof input === "string") {
    return input.length;
  }
  if (Array.isArray(input)) {
    return input.length;
  }
  return 0;
}

console.log(size("Lahore"), size([1, 2, 3]), size(99));`,
      output: "6 3 0",
    },

    { heading: "void" },
    "`void` is the return type of a function that does its work and gives nothing back. When the code runs, such a function returns `undefined`.",
    {
      code: `function logFee(fee: number): void {
  console.log("Fee:", fee);
}

const result = logFee(1500);
console.log(result);`,
      output: "Fee: 1500\nundefined",
    },

    { heading: "never" },
    "`never` is the return type of a function that does not finish in the normal way. The usual case is a function that always throws an error.",
    {
      code: `function fail(message: string): never {
  throw new Error(message);
}

try {
  fail("Fee is missing");
} catch (error) {
  if (error instanceof Error) {
    console.log("Stopped:", error.message);
  }
}`,
      output: "Stopped: Fee is missing",
    },
    "In this example `error` has the type `unknown`. Anything can be thrown in JavaScript, so with strict settings TypeScript makes you check `error` before you read `error.message`.",

    { heading: "Side by side" },
    {
      table: [
        ["Type", "What it says", "Use it for"],
        ["`any`", "Do not check this value", "Almost never. Old JavaScript code that is being moved to TypeScript"],
        ["`unknown`", "Could be anything, check first", "Data from outside your code"],
        ["`void`", "The function returns nothing", "Functions that only do something, like printing"],
        ["`never`", "This cannot happen", "Functions that always throw"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `any` to make an error go away. The error is gone, and so is the check that found it.",
        "Mixing up `void` and `never`. A `void` function finishes and returns nothing. A `never` function does not finish.",
        "Giving up on an `unknown` value because every use is an error. Check it with `typeof` first, then use it.",
      ],
    },
    { note: "`any` spreads. A value you read from an `any` value is `any` too, so one `any` can switch off the checks in many lines." },
  ],
  code: `// unknown makes you check before you use a value.
// Try: call show(true), then add a check for "boolean".
function describe(input: unknown): string {
  if (typeof input === "string") {
    return "text of length " + input.length;
  }
  if (typeof input === "number") {
    return "number " + input.toFixed(1);
  }
  return "something else";
}

function show(input: unknown): void {
  console.log(describe(input));
}

show("Karachi");
show(42);
show([1, 2]);`,
  quiz: [
    ask("Which type turns type checking off for a value?", ["`unknown`", "`never`", "`any`"], 2, "`any` accepts everything and checks nothing."),
    ask("What must you do before calling a method on an `unknown` value?", ["Check its type, for example with `typeof`", "Nothing", "Change it to `void`"], 0, "TypeScript allows the use only after a check."),
    ask("What is the return type of a function that only prints a line?", ["`never`", "`void`", "`unknown`"], 1, "`void` means the function gives nothing back."),
    ask("Which function should have the return type `never`?", ["One that returns `undefined`", "One that always throws an error", "One that returns `null`"], 1, "It never finishes in the normal way, so no value ever comes back."),
  ],
};

export default lesson;
