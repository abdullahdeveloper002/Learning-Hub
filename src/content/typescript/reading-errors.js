import { ask } from "@/content/ask";

const lesson = {
  id: "reading-errors",
  title: "Reading TypeScript errors",
  minutes: 9,
  body: [
    { definition: "A TypeScript error is a message from the compiler. It says where your code breaks a type rule, and which two types do not fit together." },
    "The messages look long and strange at first. But there are only about ten that you meet every day, and they all follow the same pattern. When you can read them, an error becomes a direction to the fix.",
    {
      flow: [["src/index.ts:5:19", "file, line, column"], ["TS2345", "the error code"], ["Argument of...", "the message"]],
      caption: "Every error has the same three parts.",
    },

    { heading: "The parts of an error" },
    "This code passes a string where a number is expected.",
    {
      code: `function total(price: number, count: number): number {
  return price * count;
}

console.log(total("50", 2));`,
    },
    "This is what `npx tsc` prints:",
    {
      code: `src/index.ts:5:19 - error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

5 console.log(total("50", 2));
                    ~~~~

Found 1 error in src/index.ts:5`,
      language: "text",
    },
    {
      table: [
        ["Part", "What it tells you"],
        ["`src/index.ts:5:19`", "The file, then the line, then the column. Some tools write it as `src/index.ts(5,19)`"],
        ["`TS2345`", "The code of this kind of error. Useful when you search for help"],
        ["The message", "What you gave, and what was expected"],
        ["`~~~~`", "The exact piece of code that is wrong"],
      ],
    },
    "\"Not assignable\" means \"does not fit\". Read the message as: you gave a `string`, but this place takes a `number`.",

    { heading: "Long errors: read the last line" },
    "With objects, the message has several lines. Each line goes one step deeper. The first line says what failed. The last line says why.",
    {
      code: `type User = { fullName: string; age: number };

function greet(person: User): string {
  return "Hello " + person.fullName;
}

console.log(greet({ fullName: "Omar Ali" }));`,
    },
    {
      code: `src/index.ts:7:19 - error TS2345: Argument of type '{ fullName: string; }' is not assignable to parameter of type 'User'.
  Property 'age' is missing in type '{ fullName: string; }' but required in type 'User'.`,
      language: "text",
    },
    "The last line is the real answer: the object has no `age`.",

    { heading: "The most common messages" },
    {
      table: [
        ["Message", "What it means", "Usual fix"],
        ["`Type 'string' is not assignable to type 'number'.`", "A value does not fit the type of the variable or property", "Change the value, or change the type if the type was wrong"],
        ["`Argument of type 'string' is not assignable to parameter of type 'number'.`", "The same, for a value passed to a function", "Pass the right type. Convert first, for example with `Number(text)`"],
        ["`Property 'email' does not exist on type 'User'.`", "You read a property the type does not have", "Fix the spelling, or add the property to the type"],
        ["`Property 'age' is missing in type '...' but required in type 'User'.`", "An object lacks a required property", "Add the property, or make it optional with `?` in the type"],
        ["`Object literal may only specify known properties, and 'city' does not exist in type 'User'.`", "An object has a property the type does not know", "Remove it, fix its spelling, or add it to the type"],
        ["`'found' is possibly 'undefined'.`", "The value can be missing and you use it without a check", "Add a guard, or use `?.` and `??`"],
        ["`Parameter 'amount' implicitly has an 'any' type.`", "A parameter has no type", "Write the type: `amount: number`"],
        ["`Expected 2 arguments, but got 1.`", "The call has too few or too many arguments", "Pass them all, or make the parameter optional"],
        ["`Cannot find name 'totl'.`", "No variable or function has this name here", "Fix the spelling, or import or declare it"],
        ["`'data' is of type 'unknown'.`", "You use an `unknown` value before checking it", "Narrow it first with `typeof` or a guard function"],
        ["`Cannot find module './helpers.js' or its corresponding type declarations.`", "The import path is wrong, or a library has no types", "Check the path, or install the `@types` package"],
      ],
    },

    { heading: "Did you mean" },
    "When a name is close to a real one, TypeScript suggests it. Read to the end of the message.",
    {
      code: `type User = { fullName: string; age: number };
const sara: User = { fullName: "Sara Khan", age: 21 };

console.log(sara.fullname);
// Error: Property 'fullname' does not exist on type 'User'. Did you mean 'fullName'?`,
    },

    { heading: "A way to work" },
    {
      list: [
        "Fix the first error first. Later errors often come from the same cause and go away with it.",
        "Go to the line and column the error names. In VS Code the place has a red line under it, and the message shows when you put the mouse over it.",
        "Find the two types in the message. One is what you gave. The other is what was expected.",
        "For a long message, read the last line.",
        "Decide which side is wrong: the value or the type. Then fix that side.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Adding `as` or `any` until the red line goes away. The message is gone and the bug stays.",
        "Reading only the first words of a message. The type names at the end are the useful part.",
        "Changing a type to fit one wrong value. Check first that the type was the wrong side.",
      ],
    },
    { note: "The editor on this page does not report type errors. To see these messages yourself, copy the code into VS Code or run `npx tsc` in your own project." },
  ],
  code: `// Each part of this program once had a common error.
// The comment says which one, and the code shows the fix.
type User = { fullName: string; age: number; email?: string };

// "Property 'age' is missing": every required property is given.
const users: User[] = [
  { fullName: "Sara Khan", age: 21, email: "sara@example.com" },
  { fullName: "Omar Ali", age: 19 },
];

// "Parameter implicitly has an 'any' type": the parameters have types.
function total(price: number, count: number): number {
  return price * count;
}

// "Argument of type 'string' is not assignable": convert the text first.
const typed = "50";
console.log(total(Number(typed), 2));

// "'found' is possibly 'undefined'": a guard before use.
// Try: search for someone older than 30.
const found = users.find((user) => user.age > 20);
if (found) {
  console.log(found.fullName, found.email ?? "no email");
} else {
  console.log("Nobody found");
}`,
  quiz: [
    ask("What does `Property 'email' does not exist on type 'User'` mean?", ["The value of `email` is empty", "`User` is not a type", "The type `User` has no property called `email`"], 2, "Fix the spelling or add the property to the type."),
    ask("An error starts with `src/index.ts:5:19`. What is `5`?", ["The number of errors", "The line number", "The error code"], 1, "The order is file, line, then column."),
    ask("What is a good fix for `'found' is possibly 'undefined'`?", ["Change its type to `any`", "Check `if (found)` before using it", "Delete the line"], 1, "A guard narrows the type, and it handles the case where nothing was found."),
    ask("An error has four lines, each one deeper than the one before. Which line usually names the real cause?", ["The last line", "The first line", "The second line"], 0, "The first line says what failed. The last line says why."),
  ],
};

export default lesson;
