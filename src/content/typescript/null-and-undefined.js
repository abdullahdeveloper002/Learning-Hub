import { ask } from "@/content/ask";

const lesson = {
  id: "null-and-undefined",
  title: "null and undefined safely",
  minutes: 8,
  body: [
    { definition: "`null` and `undefined` both mean that there is no value. With strict null checks, TypeScript treats them as types of their own, and you must handle them before you use the value." },
    "Reading a property of a missing value is the most common crash in JavaScript. TypeScript finds these places while you write. A type such as `string` then really means a string, never \"a string or nothing\". If a value can be missing, its type says so.",
    {
      table: [
        ["Value", "Where it comes from"],
        ["`undefined`", "Nothing was set: a missing property, a parameter that was left out, `find` with no match"],
        ["`null`", "Someone set \"nothing\" on purpose: an empty field from a server, `getElementById` with no match"],
      ],
    },

    { heading: "The type says it can be missing" },
    "You add `null` or `undefined` to a type with a union. An optional property or parameter, written with `?`, has `undefined` added for you.",
    {
      code: `function shout(city: string | null): string {
  return city.toUpperCase();
  // Error: 'city' is possibly 'null'.
}`,
    },

    { heading: "Guards" },
    "A guard is a check that deals with the missing value first. After it, TypeScript narrows the type and the error is gone. Returning early keeps the rest of the function simple.",
    {
      code: `function shout(city: string | null): string {
  if (city === null) {
    return "NO CITY";
  }
  return city.toUpperCase(); // city is a string here
}

console.log(shout("Lahore"));
console.log(shout(null));`,
      output: "LAHORE\nNO CITY",
    },

    { heading: "Optional chaining ?." },
    "`?.` reads a property only if the value before it exists. If that value is `null` or `undefined`, the whole expression stops and gives `undefined`. There is no crash.",
    {
      code: `type Student = {
  fullName: string;
  address?: { city: string };
};

const sara: Student = { fullName: "Sara Khan", address: { city: "Karachi" } };
const omar: Student = { fullName: "Omar Ali" };

console.log(sara.address?.city);
console.log(omar.address?.city);`,
      output: "Karachi\nundefined",
    },
    "The type of `omar.address?.city` is `string | undefined`. So the value can still be missing, and TypeScript remembers that.",

    { heading: "Nullish coalescing ??" },
    "`a ?? b` gives `a`, unless `a` is `null` or `undefined`. Then it gives `b`. Use it for a fallback value. The result has no `undefined` left in its type.",
    {
      code: `type Student = {
  fullName: string;
  address?: { city: string };
};

function cityOf(student: Student): string {
  return student.address?.city ?? "Unknown";
}

console.log(cityOf({ fullName: "Sara Khan", address: { city: "Karachi" } }));
console.log(cityOf({ fullName: "Omar Ali" }));`,
      output: "Karachi\nUnknown",
    },
    {
      flow: [["student.address", "may be missing"], ["?.city", "string | undefined"], ["?? \"Unknown\"", "always a string"]],
      caption: "`?.` reads safely. `??` fills the gap.",
    },
    "`||` looks similar, but it also replaces `0`, `\"\"` and `false`. For a number that may really be zero, this gives a wrong result.",
    {
      code: `function showMarks(marks?: number): void {
  console.log(marks || "not marked", "/", marks ?? "not marked");
}

showMarks(75);
showMarks(0);
showMarks();`,
      output: "75 / 75\nnot marked / 0\nnot marked / not marked",
    },

    { heading: "Reference" },
    {
      table: [
        ["Code", "What it does"],
        ["`a === null`", "A guard for `null`"],
        ["`a === undefined`", "A guard for `undefined`"],
        ["`a == null`", "With two equals signs: true for both `null` and `undefined`"],
        ["`a?.b`", "Reads `b`, or gives `undefined` when `a` is missing"],
        ["`a?.[0]`", "The same, for an index"],
        ["`a?.()`", "Calls `a` only if it exists"],
        ["`a ?? b`", "`a`, or `b` when `a` is `null` or `undefined`"],
        ["`a ??= b`", "Sets `a` to `b` only when `a` is `null` or `undefined`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `||` for a fallback when `0`, `\"\"` or `false` are real values. Use `??`.",
        "Putting `?.` everywhere. If a value should always exist, a `?.` hides the bug and passes `undefined` along. Use it only where the type says the value can be missing.",
        "Removing the error with `!`. It checks nothing. A guard or `??` handles the missing value for real.",
        "Mixing the two without a reason. Pick one for your own data. Many teams use `undefined` and keep `null` for data that arrives as `null`.",
      ],
    },
  ],
  code: `type Order = {
  id: number;
  customer?: { fullName: string; phone?: string };
  discount?: number;
};

function summary(order: Order): string {
  const who = order.customer?.fullName ?? "Guest";
  const phone = order.customer?.phone ?? "no phone";
  const discount = order.discount ?? 0;
  return "#" + order.id + " " + who + " (" + phone + "), discount " + discount + "%";
}

// Try: add an order with a customer who has no phone.
const orders: Order[] = [
  { id: 1, customer: { fullName: "Ayesha Malik", phone: "0300-5550101" }, discount: 10 },
  { id: 2 },
];

for (const order of orders) {
  console.log(summary(order));
}`,
  quiz: [
    ask("What does `0 ?? 10` give?", ["`0`", "`10`", "`undefined`"], 0, "`??` replaces only `null` and `undefined`. Zero is a real value."),
    ask("What is the type of the optional property `phone?: string` when you read it?", ["`string`", "`string | undefined`", "`string | null`"], 1, "The `?` adds `undefined` to the type."),
    ask("`user` is `undefined`. What does `user?.email` give?", ["An error", "`undefined`", "`null`"], 1, "`?.` stops and gives `undefined` when the value before it is missing."),
    ask("`city` has the type `string | null`. How do you call `city.toUpperCase()` safely?", ["Write `city.toUpperCase?.()`", "Turn `strict` off", "Check `city !== null` first"], 2, "After the guard, TypeScript narrows `city` to `string`."),
  ],
};

export default lesson;
