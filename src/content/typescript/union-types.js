import { ask } from "@/content/ask";

const lesson = {
  id: "union-types",
  title: "Union types",
  minutes: 7,
  body: [
    { definition: "A union type says a value may be one of several types. `string | number` means a string or a number." },
    "Real data is often like this. An id is a number in one place and text in another. A search finds a student, or finds nothing. A union lets you say so, and TypeScript keeps both cases in mind.",
    {
      tree: ["string | number", "string", "number"],
      caption: "The value is on one of the branches. TypeScript does not know which one until you check.",
    },

    { heading: "Syntax" },
    { syntax: "typeA | typeB | typeC" },
    "Read the `|` as \"or\". You can use a union anywhere a type goes: on a variable, a parameter or a return value.",
    {
      code: `let id: string | number = 101;
console.log(id);

id = "A-17";
console.log(id);`,
      output: "101\nA-17",
    },
    {
      code: `let id: string | number = 101;
id = true;
// Error: Type 'boolean' is not assignable to type 'string | number'.`,
    },

    { heading: "You may only use what every member has" },
    "Inside the function below, `id` could be a string or a number. So TypeScript allows only what works for both. `toString()` exists on both. `toUpperCase()` exists only on a string, so it is an error.",
    {
      code: `function show(id: string | number) {
  console.log("Id: " + id.toString());
}

show(101);
show("A-17");`,
      output: "Id: 101\nId: A-17",
    },
    {
      code: `function show(id: string | number) {
  console.log(id.toUpperCase());
  // Error: Property 'toUpperCase' does not exist on type 'string | number'.
}`,
    },

    { heading: "Check first, then use" },
    "Ask which type it is with `typeof`. Inside the `if`, TypeScript knows `id` is a string. In the `else`, only `number` is left.",
    {
      flow: [["string | number", "before the check"], ["typeof id", "the check"], ["string", "inside the if"]],
      caption: "A check makes the union smaller. This is called narrowing. A later lesson covers it fully.",
    },
    {
      code: `function show(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id + 1);
  }
}

show("a-17");
show(101);`,
      output: "A-17\n102",
    },

    { heading: "A value that may be missing" },
    "A very common union is a type together with `null` or `undefined`. It says: there may be no value here. TypeScript also follows what you assign. After the line `winner = \"Ayesha Malik\"` it knows `winner` holds a string, so `length` is allowed.",
    {
      code: `let winner: string | null = null;
console.log(winner);

winner = "Ayesha Malik";
console.log(winner, winner.length);`,
      output: "null\nAyesha Malik 12",
    },

    { heading: "Unions and arrays" },
    {
      table: [
        ["Type", "What it means"],
        ["`string | number`", "One value: a string or a number"],
        ["`(string | number)[]`", "An array. Each item is a string or a number"],
        ["`string[] | number[]`", "An array of only strings, or an array of only numbers"],
        ["`string | null`", "A string, or nothing on purpose"],
      ],
    },
    {
      code: `const row: (string | number)[] = ["Sara Khan", 20, "Lahore"];

for (const cell of row) {
  console.log(typeof cell, cell);
}`,
      output: "string Sara Khan\nnumber 20\nstring Lahore",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using a method that only one member of the union has, without a check.",
        "Forgetting the brackets. `string | number[]` means a string, or an array of numbers. For a mixed array write `(string | number)[]`.",
        "Thinking the value is both types at once. It is one of them at any moment.",
        "Making a union very wide to stop the errors. `string | number | boolean | null` on everything tells TypeScript almost nothing.",
      ],
    },
  ],
  code: `// A fee is a number, or the text "free".
// Try: call feeText with "on request", or change 1500.
function feeText(fee: number | string): string {
  if (typeof fee === "number") {
    return "Rs " + fee.toFixed(0);
  }
  return fee.toUpperCase();
}

console.log(feeText(1500));
console.log(feeText("free"));

let coupon: string | null = null;
console.log("Coupon:", coupon);

coupon = "EID10";
console.log("Coupon:", coupon, coupon.length);`,
  quiz: [
    ask("What does `string | number` mean?", ["A string and a number together", "A string or a number", "An array of strings and numbers"], 1, "`|` means or. The value is one of the listed types."),
    ask("`id` is `string | number`. Why is `id.toUpperCase()` an error?", ["Numbers have no `toUpperCase`, and `id` might be a number", "Unions have no methods", "`toUpperCase` needs an argument"], 0, "Without a check you may only use what every member has."),
    ask("How do you make `id.toUpperCase()` allowed?", ["Write `id: any`", "Add more types to the union", "Check `typeof id === \"string\"` first"], 2, "Inside the check TypeScript knows that `id` is a string."),
    ask("Which type is an array where each item is a string or a number?", ["`string | number[]`", "`(string | number)[]`", "`string[] | number[]`"], 1, "The brackets group the union before `[]` is added."),
  ],
};

export default lesson;
