import { ask } from "@/content/ask";

const lesson = {
  id: "arrays-and-tuples",
  title: "Arrays and tuples",
  minutes: 8,
  body: [
    { definition: "An array type says what every item of a list is: `string[]` is a list of strings. A tuple is an array with a fixed number of items, where each position has its own type." },
    "With a typed array, TypeScript stops a wrong item from getting into the list. It also knows what comes out, so it can check what you do with each item.",
    {
      cells: ["\"Sara\"", "\"Omar\"", "\"Ayesha\""],
      under: ["string", "string", "string"],
      caption: "`string[]`: any number of items, and every one is a string.",
    },

    { heading: "Syntax" },
    { syntax: "type[]\nArray<type>\n[typeA, typeB]\nreadonly type[]" },
    {
      table: [
        ["Type", "What it means"],
        ["`string[]`", "An array of strings"],
        ["`Array<string>`", "The same thing, written another way"],
        ["`[string, number]`", "A tuple: exactly two items, a string and then a number"],
        ["`readonly string[]`", "An array of strings that may not be changed"],
      ],
    },

    { heading: "Arrays" },
    {
      code: `const names: string[] = ["Sara", "Omar"];
names.push("Ayesha");

console.log(names, names.length);`,
      output: "[\"Sara\",\"Omar\",\"Ayesha\"] 3",
    },
    {
      code: `const names: string[] = ["Sara", "Omar"];
names.push(42);
// Error: Argument of type 'number' is not assignable to parameter of type 'string'.`,
    },
    "TypeScript infers the type of an array from its items, so `[\"Sara\", \"Omar\"]` is a `string[]` without the annotation. An empty array has no items to look at. Write the type so TypeScript knows what belongs in it.",
    {
      code: `const marks: number[] = [];
marks.push(70);
marks.push(90);

let total = 0;
for (const mark of marks) {
  total += mark;
}
console.log(marks, total / marks.length);`,
      output: "[70,90] 80",
    },

    { heading: "Tuples" },
    "Use a tuple for a small group of values that belong together and always come in the same order. TypeScript checks the type at each position, and the number of items.",
    {
      cells: ["\"Sara Khan\"", "20"],
      under: ["string", "number"],
      caption: "`[string, number]`: two items, each with its own type.",
    },
    {
      code: `const student: [string, number] = ["Sara Khan", 20];
const [who, age] = student;

console.log(student[0], student[1]);
console.log(who.toUpperCase(), age + 1);`,
      output: "Sara Khan 20\nSARA KHAN 21",
    },
    {
      code: `let point: [number, number] = [10, 20];

point = ["10", 20];
// Error: Type 'string' is not assignable to type 'number'.
point = [10, 20, 30];
// Error: Type '[number, number, number]' is not assignable to type '[number, number]'.`,
    },
    "A tuple is a good return type for a function that gives back two values. The annotation matters here. Without it, TypeScript would infer `number[]`, an array of any length.",
    {
      code: `function lowAndHigh(values: number[]): [number, number] {
  return [Math.min(...values), Math.max(...values)];
}

const [low, high] = lowAndHigh([70, 95, 82]);
console.log(low, high);`,
      output: "70 95",
    },

    { heading: "readonly arrays" },
    "`const` only stops you from giving the variable a new array. Items can still be added and changed. `readonly` in the type stops that too.",
    {
      code: `const days: readonly string[] = ["Mon", "Tue"];

console.log(days[0], days.length);`,
      output: "Mon 2",
    },
    {
      code: `const days: readonly string[] = ["Mon", "Tue"];

days.push("Wed");
// Error: Property 'push' does not exist on type 'readonly string[]'.
days[0] = "Sun";
// Error: Index signature in type 'readonly string[]' only permits reading.`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `[string]` when you mean `string[]`. `[string]` is a tuple with exactly one string in it.",
        "Expecting `const point = [10, 20]` to be a tuple. It is inferred as `number[]`. Write `const point: [number, number] = [10, 20]`.",
        "Thinking `readonly` protects the array while the program runs. It is a check by TypeScript only. In the JavaScript that runs it is a normal array.",
        "Thinking an array type knows its length. `names[10]` on a short array still gives `undefined` when the code runs.",
      ],
    },
    { note: "The angle brackets in `Array<string>` are called a generic. A later lesson explains them. Most people write `string[]` because it is shorter." },
  ],
  code: `// A list of marks, and a tuple for each student.
// Try: push another mark, or add a third student row.
const marks: number[] = [70, 85, 90];
marks.push(95);

const rows: [string, number][] = [
  ["Sara Khan", 20],
  ["Omar Ali", 22],
];

for (const [who, age] of rows) {
  console.log(who, "is", age);
}
console.log("Marks:", marks, "Count:", marks.length);`,
  quiz: [
    ask("Which type is a list of numbers of any length?", ["`number[]`", "`[number]`", "`numbers`"], 0, "`[number]` is a tuple with exactly one number."),
    ask("What does `[string, number]` mean?", ["Any number of strings and numbers", "A string or a number", "Exactly two items: a string, then a number"], 2, "A tuple has a fixed length and a type for each position."),
    ask("`const days: readonly string[] = [\"Mon\"];` What does TypeScript say about `days.push(\"Tue\")`?", ["It is fine, because `push` adds a string", "A type error: a readonly array has no `push`", "It is fine, because `days` is a `const`"], 1, "`readonly` removes every method that changes the array."),
    ask("Why does an empty array need an annotation, as in `const marks: number[] = [];`?", ["Empty arrays are not allowed without one", "It makes the array faster", "There are no items to infer the type from"], 2, "TypeScript infers an array type from its items, and here there are none."),
  ],
};

export default lesson;
