import { ask } from "@/content/ask";

const lesson = {
  id: "type-annotations",
  title: "Type annotations",
  minutes: 7,
  body: [
    { definition: "A type annotation is a colon and a type, written after a name. It tells TypeScript what kind of value that name may hold." },
    "Once a name has a type, TypeScript refuses every value of another type. The mistake is shown on the line where you wrote it, not later when the program runs.",
    {
      cells: ["let", "city", ":", "string", "=", "\"Lahore\""],
      under: ["keyword", "name", "", "type", "", "value"],
      mark: [2, 3],
      caption: "The marked part is the annotation. It comes after the name and before the `=`.",
    },

    { heading: "Syntax" },
    { syntax: "let name: type = value;\n\nfunction name(parameter: type): returnType {\n  return value;\n}" },
    {
      table: [
        ["Where", "What it says"],
        ["After a variable name", "The variable may only hold this type"],
        ["After a parameter name", "The function must be called with this type"],
        ["After the `)` of a function", "The function must return this type"],
      ],
    },

    { heading: "On variables" },
    "`string` is text, `number` is any number and `boolean` is `true` or `false`. The next lessons look at each type closely.",
    {
      code: `let city: string = "Lahore";
let age: number = 20;
let isStudent: boolean = true;

city = "Karachi";
console.log(city, age, isStudent);`,
      output: "Karachi 20 true",
    },
    "A new value of the same type is fine. A value of another type is an error. Read \"is not assignable to\" as \"cannot be put into\".",
    {
      code: `let age: number = 20;
age = "twenty";
// Error: Type 'string' is not assignable to type 'number'.`,
    },

    { heading: "On function parameters" },
    "Each parameter gets its own annotation. TypeScript then checks every call: the type of each argument, and how many there are.",
    {
      code: `function area(width: number, height: number) {
  return width * height;
}

console.log(area(4, 5));`,
      output: "20",
    },
    {
      code: `function area(width: number, height: number) {
  return width * height;
}

area("4", 5);
// Error: Argument of type 'string' is not assignable to parameter of type 'number'.
area(4);
// Error: Expected 2 arguments, but got 1.`,
    },
    "In JavaScript, `area(4)` would run with `height` as `undefined` and give `NaN`. TypeScript stops it before that.",

    { heading: "On the return value" },
    "The type after the `)` is the return type. TypeScript checks every `return` inside the function against it.",
    {
      code: `function fullName(first: string, last: string): string {
  return first + " " + last;
}

const double = (n: number): number => n * 2;

console.log(fullName("Ayesha", "Malik"));
console.log(double(21));`,
      output: "Ayesha Malik\n42",
    },
    {
      code: `function half(n: number): number {
  return "half of " + n;
  // Error: Type 'string' is not assignable to type 'number'.
}`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing the type before the name, as some other languages do: `string city`. In TypeScript the name comes first: `city: string`.",
        "Writing `String`, `Number` or `Boolean` with a capital letter. The type names are written in small letters: `string`, `number`, `boolean`.",
        "Leaving a parameter without a type. TypeScript cannot work out what a parameter will be, so with the usual strict settings it reports an error.",
        "Thinking the annotation changes the value. `let age: number = \"20\"` does not turn the text into a number. It is an error.",
      ],
    },
    { note: "You do not have to annotate everything. When a variable gets a value at once, TypeScript can work out the type by itself. The next lesson shows how." },
  ],
  code: `// Annotations on variables, parameters and the return value.
// Try: add a third parameter \`discount: number\` and subtract it.
function totalFee(fee: number, months: number): number {
  return fee * months;
}

let student: string = "Muhammad Abdullah";
let paid: boolean = false;
const total: number = totalFee(1500, 3);

console.log(student, "owes", total);
console.log("Paid:", paid);`,
  quiz: [
    ask("Which line is a correct annotation?", ["`let string city = \"Lahore\";`", "`let city: string = \"Lahore\";`", "`let city = string \"Lahore\";`"], 1, "The name comes first, then a colon, then the type."),
    ask("`let age: number = 20;` Then you write `age = \"old\";`. What happens?", ["TypeScript reports a type error", "`age` becomes `0`", "Nothing, the annotation only matters on the first line"], 0, "A `number` variable accepts only numbers, on every line."),
    ask("Where do you write the return type of a function?", ["Before the word `function`", "Inside the braces", "After the `)` of the parameter list"], 2, "For example `function half(n: number): number`."),
    ask("`area` has two `number` parameters. What does TypeScript say about `area(4)`?", ["Nothing, `height` becomes `undefined`", "Expected 2 arguments, but got 1", "It returns `0`"], 1, "TypeScript also counts the arguments."),
  ],
};

export default lesson;
