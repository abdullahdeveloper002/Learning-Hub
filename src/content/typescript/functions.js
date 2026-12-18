import { ask } from "@/content/ask";

const lesson = {
  id: "functions",
  title: "Typing functions",
  minutes: 8,
  body: [
    { definition: "A typed function says what type each parameter must be, and what type the function gives back." },
    "The types work like an agreement. Whoever calls the function knows what to pass and what comes back. TypeScript checks both sides: the code inside the function, and every call.",
    {
      flow: [["price: number", "what goes in"], ["addTax()", "the function"], ["number", "what comes out"]],
      caption: "Parameter types describe what goes in. The return type describes what comes out.",
    },

    { heading: "Syntax" },
    { syntax: "function name(a: type, b?: type, c = value, ...rest: type[]): returnType {\n  return value;\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`a: type`", "A parameter that must be given"],
        ["`b?: type`", "An optional parameter. It may be left out"],
        ["`c = value`", "A parameter with a default value"],
        ["`...rest: type[]`", "A rest parameter. It collects all the arguments that are left into an array"],
        ["`: returnType`", "The type of the value that `return` gives back"],
      ],
    },

    { heading: "Parameters and the return type" },
    "The types are written in the same way on a normal function and on an arrow function. TypeScript can infer the return type. When you write it yourself, a wrong `return` is caught inside the function.",
    {
      code: `function total(price: number, quantity: number): number {
  return price * quantity;
}

const half = (amount: number): number => amount / 2;

console.log(total(250, 3));
console.log(half(1000));`,
      output: "750\n500",
    },
    {
      code: `function isAdult(age: number): boolean {
  if (age >= 18) {
    return "yes";
    // Error: Type 'string' is not assignable to type 'boolean'.
  }
  return false;
}`,
    },

    { heading: "Optional and default parameters" },
    "A `?` after the name makes a parameter optional. Inside the function its value may be `undefined`, so check it before you use it. A default value is used when the argument is left out. TypeScript infers the type from the default, so `monthly` below is a `number` without an annotation.",
    {
      code: `function greet(person: string, title?: string): string {
  if (title) {
    return "Hello " + title + " " + person;
  }
  return "Hello " + person;
}

console.log(greet("Sara Khan"));
console.log(greet("Ayesha Malik", "Dr."));`,
      output: "Hello Sara Khan\nHello Dr. Ayesha Malik",
    },
    {
      code: `function fee(months: number, monthly = 1500): number {
  return months * monthly;
}

console.log(fee(3));
console.log(fee(3, 2000));`,
      output: "4500\n6000",
    },

    { heading: "Rest parameters" },
    "A rest parameter takes any number of arguments. Its type is always an array.",
    {
      code: `function sum(...values: number[]): number {
  let result = 0;
  for (const value of values) {
    result += value;
  }
  return result;
}

console.log(sum(), sum(5), sum(1, 2, 3));`,
      output: "0 5 6",
    },

    { heading: "Functions that return nothing" },
    "A function that only does something, such as printing, has the return type `void`.",
    {
      code: `function logLine(text: string): void {
  console.log("> " + text);
}

logLine("Saved");`,
      output: "> Saved",
    },

    { heading: "An object as the parameter" },
    "Many functions take one object and unpack it in the parameter list. The type goes after the whole `{ }`, not inside it.",
    {
      code: `function card({ name, age }: { name: string; age: number }): string {
  return name + " (" + age + ")";
}

console.log(card({ name: "Omar Ali", age: 22 }));`,
      output: "Omar Ali (22)",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Putting an optional parameter before a required one. Optional parameters go last.",
        "Writing both `?` and a default value on one parameter. A default already makes the parameter optional.",
        "Writing the types inside the braces: `{ name: string, age: number }` as the parameter. In JavaScript that renames `name` to `string`. Put the type after the braces.",
        "Promising a return type and forgetting a `return` on one path, for example in an `if` without `else`. TypeScript reports that the function does not return a value on every path.",
      ],
    },
  ],
  code: `// A bill with rest, default and optional parameters.
// Try: pass a coupon as the third argument, or change the tax rate.
function subtotal(...prices: number[]): number {
  let result = 0;
  for (const price of prices) {
    result += price;
  }
  return result;
}

function bill(amount: number, taxRate = 0.1, coupon?: string): string {
  let total = amount + amount * taxRate;
  if (coupon) {
    total -= 100;
  }
  return "Total: " + total.toFixed(0);
}

const amount = subtotal(500, 300, 200);
console.log(amount);
console.log(bill(amount));
console.log(bill(amount, 0.15, "EID100"));`,
  quiz: [
    ask("How do you mark the parameter `title` as optional?", ["`title: optional string`", "`title?: string`", "`?title: string`"], 1, "The `?` goes after the name and before the colon."),
    ask("`function fee(months: number, monthly = 1500)` What is the type of `monthly`?", ["`number`, inferred from the default", "It has no type", "`string`"], 0, "A default value gives the parameter its type."),
    ask("What is the type of `values` in `function sum(...values: number[])`?", ["`number`", "A tuple of two numbers", "`number[]`"], 2, "A rest parameter collects the arguments into an array."),
    ask("What does the return type `void` say?", ["The function returns a number", "The function gives nothing back", "The function never finishes"], 1, "`void` is for functions that only do something."),
  ],
};

export default lesson;
