import { ask } from "@/content/ask";

const lesson = {
  id: "narrowing",
  title: "Narrowing",
  minutes: 8,
  body: [
    { definition: "Narrowing is when TypeScript works out a more exact type for a value, because of a check you wrote in your code." },
    "A value of type `string | number` could be either one. So TypeScript only lets you do what works for both. After a check such as `typeof id === \"string\"`, TypeScript knows which one it is inside that block.",
    {
      flow: [["string | number", "before the check"], ["typeof id", "the check"], ["string", "inside the if"]],
      caption: "A check makes a wide type smaller. This is narrowing.",
    },
    "Without a check, TypeScript stops you.",
    {
      code: `function show(id: string | number) {
  return id.toUpperCase();
  // Error: Property 'toUpperCase' does not exist on type 'string | number'.
}`,
    },

    { heading: "typeof" },
    "`typeof` is the check for simple values: `\"string\"`, `\"number\"`, `\"boolean\"`. After the `if` returns, only the other type is left, so TypeScript narrows the rest of the function too.",
    {
      code: `function show(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase(); // id is a string here
  }
  return id.toFixed(2); // id is a number here
}

console.log(show("ab12"));
console.log(show(7));`,
      output: "AB12\n7.00",
    },

    { heading: "Truthiness" },
    "`if (value)` is true for every value except `false`, `0`, `\"\"`, `null`, `undefined` and `NaN`. So it removes `null` and `undefined` from the type.",
    {
      code: `function greet(nickname?: string): string {
  if (nickname) {
    return "Hi " + nickname.toUpperCase();
  }
  return "Hi friend";
}

console.log(greet("sara"));
console.log(greet());`,
      output: "Hi SARA\nHi friend",
    },

    { heading: "in" },
    "For objects, `\"key\" in object` asks if the object has that property. TypeScript keeps only the types that have it.",
    {
      code: `type Student = { fullName: string; marks: number };
type Teacher = { fullName: string; subject: string };

function describe(person: Student | Teacher): string {
  if ("marks" in person) {
    return person.fullName + " has " + person.marks + " marks";
  }
  return person.fullName + " teaches " + person.subject;
}

console.log(describe({ fullName: "Omar Ali", marks: 82 }));
console.log(describe({ fullName: "Ayesha Malik", subject: "Math" }));`,
      output: "Omar Ali has 82 marks\nAyesha Malik teaches Math",
    },

    { heading: "instanceof" },
    "`instanceof` asks if a value was made with `new` from a class, such as `Date` or `Error`.",
    {
      code: `function yearOf(value: Date | string): number {
  if (value instanceof Date) {
    return value.getFullYear();
  }
  return Number(value.slice(0, 4));
}

console.log(yearOf(new Date(2026, 0, 15)));
console.log(yearOf("2025-06-01"));`,
      output: "2026\n2025",
    },

    { heading: "Equality" },
    "Comparing with `===` or `!==` narrows too. This is the usual way to remove `null`.",
    {
      code: `function size(text: string | null): number {
  if (text === null) {
    return 0;
  }
  return text.length; // text is a string here
}

console.log(size("Lahore"));
console.log(size(null));`,
      output: "6\n0",
    },

    { heading: "Which check to use" },
    {
      table: [
        ["Check", "Use it for"],
        ["`typeof x === \"string\"`", "Strings, numbers, booleans"],
        ["`if (x)`", "Removing `null` and `undefined`"],
        ["`\"key\" in x`", "Objects with different properties"],
        ["`x instanceof Date`", "Values made from a class"],
        ["`x === null`", "One exact value"],
        ["`Array.isArray(x)`", "Arrays"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `if (count)` for a number. `0` is falsy, so a real zero is treated as missing. Write `count !== undefined`.",
        "Using `typeof x === \"object\"` to find an object. `typeof null` is also `\"object\"`, and so is an array.",
        "Using `typeof` to tell two object types apart. Both give `\"object\"`. Use `in` or `instanceof`.",
      ],
    },
    { note: "In VS Code, hold the mouse over a variable. It shows the narrowed type at that line." },
  ],
  code: `// One function, three kinds of input.
// Try: call format with true. Then add a check for booleans.
function format(value: string | number | Date): string {
  if (typeof value === "string") {
    return value.trim().toUpperCase();
  }
  if (value instanceof Date) {
    return "Year " + value.getFullYear();
  }
  return value.toFixed(1);
}

console.log(format("  lahore "));
console.log(format(3.14159));
console.log(format(new Date(2026, 5, 1)));`,
  quiz: [
    ask("What does narrowing do?", ["It changes the value when the program runs", "It gives a value a more exact type after a check", "It makes a union type longer"], 1, "The value stays the same. TypeScript only learns more about its type."),
    ask("Which check tells a `Student` object from a `Teacher` object?", ["`\"marks\" in person`", "`typeof person === \"Student\"`", "`person === Student`"], 0, "`typeof` gives `\"object\"` for both, so check for a property with `in`."),
    ask("`count` is `number | undefined`. Why is `if (count)` risky?", ["It does not remove `undefined`", "It is a type error", "It also skips the number `0`"], 2, "`0` is falsy, so a real zero would be treated like a missing value."),
    ask("Inside `if (typeof id === \"string\")`, what is the type of `id`?", ["`string | number`", "`string`", "`any`"], 1, "The check removed `number` from the union for that block."),
  ],
};

export default lesson;
