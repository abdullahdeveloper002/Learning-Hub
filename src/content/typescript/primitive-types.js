import { ask } from "@/content/ask";

const lesson = {
  id: "primitive-types",
  title: "string, number and boolean",
  minutes: 7,
  body: [
    { definition: "A primitive is one simple value. The three you use most are `string` for text, `number` for numbers and `boolean` for `true` or `false`." },
    "These are the same values you know from JavaScript. TypeScript gives each kind a type name, written in small letters. When TypeScript knows the type, it also knows which methods the value has.",
    {
      cells: ["\"Sara\"", "20", "true"],
      under: ["string", "number", "boolean"],
      caption: "Three values and the type of each.",
    },

    { heading: "string" },
    "Text in double quotes, single quotes or backticks is a `string`.",
    {
      code: `const first: string = "Sara";
const last: string = 'Khan';
const full: string = \`\${first} \${last}\`;

console.log(full, full.length);
console.log(full.toUpperCase());`,
      output: "Sara Khan 9\nSARA KHAN",
    },
    "TypeScript knows the methods of a string. A method that belongs to another type is an error.",
    {
      code: `const city: string = "Lahore";
city.push("Karachi");
// Error: Property 'push' does not exist on type 'string'.`,
    },

    { heading: "number" },
    "There is one type for all numbers: whole numbers, decimals and negative numbers. TypeScript has no separate `int` or `float`.",
    {
      code: `const age: number = 20;
const price: number = 499.5;
const change: number = -3;

console.log(age + price + change);
console.log(price.toFixed(2));`,
      output: "516.5\n499.50",
    },
    "Text that looks like a number is still a `string`. What a user types into a form always arrives as text. Convert it with `Number()` before you calculate.",
    {
      code: `const typed: string = "3";
const quantity: number = Number(typed);

console.log(quantity * 100);`,
      output: "300",
    },

    { heading: "boolean" },
    "A `boolean` is `true` or `false`. A comparison such as `age >= 18` gives a boolean.",
    {
      code: `const age: number = 20;
const isAdult: boolean = age >= 18;
const hasPaid: boolean = false;

console.log(isAdult, hasPaid, isAdult && hasPaid);`,
      output: "true false false",
    },
    {
      code: `const hasPaid: boolean = "false";
// Error: Type 'string' is not assignable to type 'boolean'.`,
    },

    { heading: "null, undefined and bigint" },
    {
      table: [
        ["Type", "Its values", "Used for"],
        ["`null`", "Only `null`", "Empty on purpose"],
        ["`undefined`", "Only `undefined`", "No value was given yet"],
        ["`bigint`", "Whole numbers written with `n`, like `10n`", "Whole numbers too large for `number`"],
      ],
    },
    "With the usual strict settings, `null` and `undefined` are types of their own. You cannot put them into a `string` or a `number`. A later lesson shows how to work with values that may be missing.",
    {
      code: `let city: string = "Lahore";
city = null;
// Error: Type 'null' is not assignable to type 'string'.`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `String`, `Number` or `Boolean` with a capital letter. Use the small-letter names.",
        "Looking for `int` or `float`. Every number is a `number`.",
        "Putting `\"20\"` where a number is needed. The quotes make it text. Convert it with `Number(\"20\")`.",
        "Putting `\"false\"` in a `boolean`. It is a string, and in an `if` a string that is not empty counts as true.",
      ],
    },
    { note: "The annotations in this lesson are written out so you can see them. In your own code, `const age = 20` is enough: TypeScript infers `number`." },
  ],
  code: `// The three everyday types.
// Try: change typedAge to "17" and run again.
const student: string = "Omar Ali";
const typedAge: string = "21";

const age: number = Number(typedAge);
const isAdult: boolean = age >= 18;

console.log(student.toUpperCase());
console.log(age + 1);
console.log("Adult:", isAdult);`,
  quiz: [
    ask("Which type holds the value `499.5`?", ["`float`", "`decimal`", "`number`"], 2, "TypeScript has one type for all numbers."),
    ask("Which annotation is correct for text?", ["`string`", "`String`", "`text`"], 0, "The primitive type names are written in small letters."),
    ask("What does TypeScript say about `const paid: boolean = \"false\";`?", ["Nothing, it becomes `false`", "A type error: `\"false\"` is a string", "Nothing, it becomes `true`"], 1, "Quotes make a string. A `boolean` is `true` or `false` without quotes."),
    ask("With strict settings, can you write `let city: string = null;`?", ["Yes, every type accepts `null`", "Only with `const`", "No, `null` is a type of its own"], 2, "`null` is not assignable to `string` in strict mode."),
  ],
};

export default lesson;
