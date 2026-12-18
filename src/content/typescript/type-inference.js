import { ask } from "@/content/ask";

const lesson = {
  id: "type-inference",
  title: "Type inference",
  minutes: 7,
  body: [
    { definition: "Type inference means TypeScript works out a type by itself, from the value you give. You do not have to write the type." },
    "`let city = \"Lahore\"` is already typed. TypeScript sees a string, so `city` is a `string` from then on. An inferred type is as strict as one you write yourself.",
    {
      flow: [["let age = 20", "you write no type"], ["TypeScript looks", "20 is a number"], ["age: number", "from now on"]],
      caption: "The type comes from the first value.",
    },
    {
      code: `let city = "Lahore"; // string
let age = 20;        // number

city = "Karachi";
console.log(city, age);`,
      output: "Karachi 20",
    },
    {
      code: `let age = 20;
age = "twenty";
// Error: Type 'string' is not assignable to type 'number'.`,
    },

    { heading: "What TypeScript can infer" },
    {
      table: [
        ["You write", "TypeScript infers"],
        ["`let price = 499.5`", "`number`"],
        ["`let paid = false`", "`boolean`"],
        ["`let marks = [70, 85]`", "An array of numbers"],
        ["`let user = { name: \"Sara\", age: 20 }`", "An object with a `string` and a `number`"],
        ["`function double(n: number) { return n * 2; }`", "The function returns a `number`"],
      ],
    },
    "The return type is inferred from the `return` lines. The result of a call is typed too.",
    {
      code: `function double(n: number) {
  return n * 2;
}

const result = double(21);
console.log(result.toFixed(1));`,
      output: "42.0",
    },
    "Inference also works for a function you pass to another function. Here `item` has no annotation. TypeScript knows that `cities` holds strings, so `item` is a `string`.",
    {
      code: `const cities = ["Lahore", "Karachi"];
const lengths = cities.map((item) => item.length);

console.log(lengths);`,
      output: "[6,7]",
    },

    { heading: "const and let" },
    "A `let` variable can change later, so TypeScript infers the wide type `string`. A `const` can never change, so TypeScript infers the exact value as its type. A type that is one exact value is called a literal type. A later lesson uses them.",
    {
      compare: [
        { title: "let city = \"Lahore\"", lines: ["Type: `string`", "It may become any other text later."] },
        { title: "const city = \"Lahore\"", lines: ["Type: `\"Lahore\"`", "It can never change, so the type is the exact value."] },
      ],
      caption: "Hold the mouse over each name in VS Code to see the difference.",
    },

    { heading: "When to write the type yourself" },
    {
      table: [
        ["Situation", "Write the type?"],
        ["A variable that gets a simple value at once", "No. Inference is enough"],
        ["A function parameter", "Yes, always. There is no value to look at"],
        ["A variable with no first value, like `let score: number;`", "Yes"],
        ["The return type of a function", "Your choice. Writing it makes TypeScript check the function body against it"],
      ],
    },
    {
      code: `let score: number;
score = 90;
console.log(score);`,
      output: "90",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking that no annotation means no type. `let age = 20` is a `number` for the rest of the program.",
        "Writing `let score;` with no value and no type. TypeScript has nothing to look at, so `score` accepts a number on one line and text on the next. Write `let score: number;`.",
        "Repeating what is plain to see, like `const age: number = 20`. It is not wrong, but it adds noise. Let inference do the work for simple values.",
      ],
    },
    { note: "Not sure what was inferred? Hold the mouse over the name in VS Code. It shows the type TypeScript worked out." },
  ],
  code: `// No annotations on the variables: TypeScript infers every type.
// Try: change the monthly fee, or add a third student to the array.
function yearlyFee(monthly: number) {
  return monthly * 12;
}

const students = ["Sara Khan", "Omar Ali"];
const fee = yearlyFee(1500);
let paid = false;

console.log(students.length, "students");
console.log("Fee for a year:", fee);
console.log("Paid:", paid);`,
  quiz: [
    ask("What is the type of `city` after `let city = \"Lahore\";`?", ["It has no type", "`string`", "`\"Lahore\"`"], 1, "TypeScript infers `string` from the value. With `let` the type is the wide one."),
    ask("What is the type of `city` after `const city = \"Lahore\";`?", ["`\"Lahore\"`", "`string`", "`object`"], 0, "A `const` never changes, so its type is the exact value."),
    ask("Where must you always write the type yourself?", ["On a variable that gets a value at once", "On every `const`", "On function parameters"], 2, "A parameter has no value to infer from."),
    ask("`let age = 20;` Then `age = \"twenty\";`. What happens?", ["It is allowed, because no type was written", "A type error: `age` was inferred as `number`", "`age` becomes `NaN`"], 1, "An inferred type is checked like a written one."),
  ],
};

export default lesson;
