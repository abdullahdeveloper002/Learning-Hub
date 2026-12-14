import { ask } from "@/content/ask";

const lesson = {
  id: "data-types",
  title: "Data types",
  minutes: 8,
  body: [
    { definition: "A data type is the kind of a value, such as text or a number. The type decides what you can do with the value." },
    "The main types are `string`, `number`, `boolean`, `undefined`, `null` and `object` (arrays are objects too). Two more, `bigint` and `symbol`, are less common. `typeof` tells you the type.",
    "All types except `object` are called primitives. A primitive is a single simple value.",

    { tree: ["value", ["primitive", "\"hi\"", "42"], ["object", "[1, 2]", "{ }"]], caption: "Every value is either a primitive or an object" },
    "There are seven primitive types: `string`, `number`, `boolean`, `undefined`, `null`, `bigint` and `symbol`.",

    "Watch `typeof` answer for six values.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["42", "'hi'", "true", "null", "[]", "{}"], labels: { typeof: 0 }, mark: ["42"], note: "`typeof 42` is \"number\"." },
          { cells: ["42", "'hi'", "true", "null", "[]", "{}"], labels: { typeof: 1 }, mark: ["'hi'"], done: ["42"], note: "`typeof 'hi'` is \"string\"." },
          { cells: ["42", "'hi'", "true", "null", "[]", "{}"], labels: { typeof: 2 }, mark: ["true"], done: ["42", "'hi'"], note: "`typeof true` is \"boolean\"." },
          { cells: ["42", "'hi'", "true", "null", "[]", "{}"], labels: { typeof: 3 }, mark: ["null"], done: ["42", "'hi'", "true"], note: "`typeof null` is \"object\". This is an old mistake in the language. `null` is not really an object." },
          { cells: ["42", "'hi'", "true", "null", "[]", "{}"], labels: { typeof: 4 }, mark: ["[]"], done: ["42", "'hi'", "true", "null"], note: "`typeof []` is \"object\". Arrays are objects. Use `Array.isArray` to tell them apart." },
          { cells: ["42", "'hi'", "true", "null", "[]", "{}"], labels: { typeof: 5 }, mark: ["{}"], done: ["42", "'hi'", "true", "null", "[]"], note: "`typeof {}` is \"object\"." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "typeof value\n\nNumber(value)\nString(value)\nBoolean(value)" },
    {
      table: [
        ["Part", "What it means"],
        ["`typeof`", "Gives the type of a value as a string, such as `\"number\"`"],
        ["`Number(value)`", "Turns a value into a number"],
        ["`String(value)`", "Turns a value into text"],
        ["`Boolean(value)`", "Turns a value into `true` or `false`"],
      ],
    },

    { heading: "When to check or convert a type" },
    {
      list: [
        "Text typed into a form is always a string. Convert it before doing maths.",
        "A function may need to check that it received the right kind of value.",
        "When a result looks strange, `typeof` helps you find the cause.",
      ],
    },

    { heading: "Examples" },
    "A variable has no fixed type. The type belongs to the value.",
    {
      code: `let value = "hello";
console.log(typeof value);
value = 42;
console.log(typeof value);`,
      output: "string\nnumber",
    },
    "`+` joins strings, so convert text into numbers before you add it.",
    {
      code: `const first = "2";
const second = "3";
console.log(first + second);
console.log(Number(first) + Number(second));`,
      output: "23\n5",
    },
    "`undefined` means no value was given. `null` means you chose to leave it empty.",
    {
      code: `let city;
const winner = null;
console.log(city);
console.log(winner);`,
      output: "undefined\nnull",
    },

    "An object holds several values under names called keys. A primitive is copied as a value, but a variable for an object only points to it, so two names can share one object.",
    {
      code: `let a = 5;
let b = a;
b = 9;
console.log(a, b);

const student = { name: "Muhammad Abdullah", marks: 82 };
const same = student;
same.marks = 90;
console.log(student.marks);`,
      output: "5 9\n90",
    },

    { heading: "Types and typeof results" },
    {
      table: [
        ["Example value", "Type", "What typeof gives"],
        ["`\"hi\"`", "string", "`\"string\"`"],
        ["`3.5`", "number", "`\"number\"`"],
        ["`10n`", "bigint (very large whole number)", "`\"bigint\"`"],
        ["`true`", "boolean", "`\"boolean\"`"],
        ["`undefined`", "undefined", "`\"undefined\"`"],
        ["`null`", "null", "`\"object\"` (an old bug in the language)"],
        ["`Symbol()`", "symbol", "`\"symbol\"`"],
        ["`{ a: 1 }`", "object", "`\"object\"`"],
        ["`[1, 2]`", "object (array)", "`\"object\"`"],
        ["`() => {}`", "object (function)", "`\"function\"`"],
      ],
    },

    { heading: "True and false values" },
    "In a condition, every value counts as true or false. Only a few count as false: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined` and `NaN`. Everything else counts as true, even `\"0\"` and an empty array.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using `typeof` to find arrays. It says `\"object\"`, so use `Array.isArray(value)`.",
        "Adding a number to text by accident: `\"5\" + 1` gives `\"51\"`.",
        "Checking for `null` with `typeof`. Write `value === null` instead.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make a text variable and add a number to it. What do you get?",
        "Use `typeof` on that result.",
        "Make a `const` object. Can you later give the same name a number?",
        "Add a new key to that object. Does it work?",
        "Make a small dictionary: an object with five words and their meanings.",
        "Store the name, phone number and marks of a student in an object.",
      ],
    },
    { note: "Use `===` to compare. It checks the value and the type, while `==` converts types and can surprise you." },
  ],
  code: `console.log(typeof "hello");
console.log(typeof 42);
console.log(typeof true);
console.log(typeof undefined);

console.log(5 === "5"); // false: number vs string
console.log(5 == "5");  // true: converted first
console.log("5" + 1);   // "51"
console.log("5" - 1);   // 4`,
  quiz: [
    ask("What is `typeof \"42\"`?", ["`number`", "`string`", "`text`"], 1, "Quotes make it a string."),
    ask("Which comparison is safer?", ["`==`", "`=`", "`===`"], 2, "`===` does not convert types."),
    ask("What does `Array.isArray([1, 2])` give?", ["`\"array\"`", "`false`", "`true`"], 2, "It is the reliable way to check for an array."),
    ask("Which of these values counts as false?", ["`\"\"`", "`\"false\"`", "`[]`"], 0, "An empty string is false. Any text with characters in it is true."),
  ],
};

export default lesson;
