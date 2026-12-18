import { ask } from "@/content/ask";

const lesson = {
  id: "function-types",
  title: "Function types and callbacks",
  minutes: 8,
  body: [
    { definition: "A function type describes a function: the types of its parameters and the type it returns. It is written with an arrow, like `(a: number, b: number) => number`." },
    "In JavaScript a function is a value. You can keep it in a variable and pass it to another function. A function that you pass to another function is called a callback. A function type lets TypeScript check these too.",
    {
      sequence: {
        actors: ["Your code", "applyToAll", "callback"],
        steps: [
          ["Your code", "applyToAll", "numbers + callback"],
          ["applyToAll", "callback", "one number"],
          ["callback", "applyToAll", "the new number", "reply"],
          ["applyToAll", "Your code", "the new array", "reply"],
        ],
      },
      caption: "You hand over a callback. The other function calls it when it needs it.",
    },

    { heading: "Syntax" },
    { syntax: "(parameter: type, parameter: type) => returnType" },
    {
      table: [
        ["Part", "What it means"],
        ["`(a: number, b: number)`", "The parameters. The names are only labels and need not match the real function"],
        ["`=>`", "Separates the parameters from the return type"],
        ["`number`", "What the function returns. `void` if it returns nothing"],
      ],
    },

    { heading: "A variable that holds a function" },
    "The variable below accepts any function that takes two numbers and returns a number. `a` and `b` need no annotations in the arrow functions. TypeScript takes their types from the function type.",
    {
      code: `let operation: (a: number, b: number) => number;

operation = (a, b) => a + b;
console.log(operation(4, 5));

operation = (a, b) => a * b;
console.log(operation(4, 5));`,
      output: "9\n20",
    },
    {
      code: `let operation: (a: number, b: number) => number;

operation = (a, b) => a + " and " + b;
// Error: Type 'string' is not assignable to type 'number'.`,
    },
    "A function type is long, so give it a name with a type alias. A function type can also be the type of a property in an object type or an interface, for example `onDone: (total: number) => void`.",
    {
      code: `type Operation = (a: number, b: number) => number;

const add: Operation = (a, b) => a + b;
const subtract: Operation = (a, b) => a - b;

console.log(add(10, 4), subtract(10, 4));`,
      output: "14 6",
    },

    { heading: "Callbacks" },
    "The second parameter of `applyToAll` is a function. Its type says: it gets one number and returns a number. TypeScript checks the callback you pass, and it knows that `n` is a number.",
    {
      code: `function applyToAll(values: number[], change: (value: number) => number): number[] {
  const result: number[] = [];
  for (const value of values) {
    result.push(change(value));
  }
  return result;
}

console.log(applyToAll([1, 2, 3], (n) => n * 10));
console.log(applyToAll([1, 2, 3], (n) => n + 0.5));`,
      output: "[10,20,30]\n[1.5,2.5,3.5]",
    },
    "A callback that returns nothing has the return type `void`. A callback may also use fewer parameters than the type lists. The second call below ignores `round`.",
    {
      code: `function repeat(times: number, action: (round: number) => void): void {
  for (let round = 1; round <= times; round++) {
    action(round);
  }
}

repeat(2, (round) => console.log("Round", round));
repeat(1, () => console.log("No parameter used"));`,
      output: "Round 1\nRound 2\nNo parameter used",
    },

    { heading: "Overloads" },
    "Sometimes the return type depends on the argument. An overload lists the allowed ways to call a function. You write the short lines first, and then one function body that handles every case.",
    {
      code: `function double(value: number): number;
function double(value: string): string;
function double(value: number | string): number | string {
  if (typeof value === "number") {
    return value * 2;
  }
  return value + value;
}

const price = double(21);
const word = double("ha");

console.log(price, word);
console.log(price.toFixed(1), word.toUpperCase());`,
      output: "42 haha\n42.0 HAHA",
    },
    "TypeScript picks the first line that fits the call. So it knows `price` is a `number` and `word` is a `string`. Without the two short lines, both would be `number | string`, and you would need a check before `toFixed` or `toUpperCase`. Overloads are not needed often. When a union does the job, use the union.",

    { heading: "Function types at a glance" },
    {
      table: [
        ["Type", "A function that"],
        ["`() => void`", "Takes nothing and returns nothing"],
        ["`(n: number) => number`", "Takes a number and returns a number"],
        ["`(a: string, b: string) => boolean`", "Takes two strings and returns true or false"],
        ["`(...values: number[]) => number`", "Takes any number of numbers and returns a number"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing a colon before the return type, as in a normal function. In a function type the return type comes after `=>`.",
        "Leaving out the parameter names: `(number) => number`. TypeScript reads `number` as the name of a parameter that has no type. Write `(n: number) => number`.",
        "Calling the function when you mean to pass it. `repeat(3, sayHello())` passes the result of `sayHello`. Write `repeat(3, sayHello)`.",
      ],
    },
  ],
  code: `// A callback decides which students are chosen.
// Try: change the rule to marks >= 80, or write a rule of your own.
type Student = { name: string; marks: number };
type Rule = (student: Student) => boolean;

function choose(students: Student[], rule: Rule): string[] {
  const names: string[] = [];
  for (const student of students) {
    if (rule(student)) {
      names.push(student.name);
    }
  }
  return names;
}

const students: Student[] = [
  { name: "Sara Khan", marks: 85 },
  { name: "Omar Ali", marks: 45 },
  { name: "Ayesha Malik", marks: 72 },
];

const passed: Rule = (student) => student.marks >= 50;

console.log(choose(students, passed));
console.log(choose(students, (student) => student.name.startsWith("S")));`,
  quiz: [
    ask("Which is the type of a function that takes a number and returns a string?", ["`(n: number): string`", "`(n: number) => string`", "`number => string()`"], 1, "A function type puts the return type after `=>`."),
    ask("What is a callback?", ["A function you pass to another function", "A function that calls itself", "A function with no parameters"], 0, "The other function calls it back when it needs it."),
    ask("`change` has the type `(value: number) => number`. Which callback is accepted?", ["`(n) => n.toUpperCase()`", "`(n) => \"x\" + n`", "`(n) => n * 2`"], 2, "It must return a number. `n` is a number, so it has no `toUpperCase`."),
    ask("What are overloads for?", ["Making a function run faster", "Listing several ways to call one function, each with its own return type", "Giving a function two bodies"], 1, "There are several call lines and one body that handles them all."),
  ],
};

export default lesson;
