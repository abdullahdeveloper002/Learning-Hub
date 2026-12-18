import { ask } from "@/content/ask";

const lesson = {
  id: "keyof-and-typeof",
  title: "keyof and typeof",
  minutes: 8,
  body: [
    { definition: "`keyof` takes an object type and gives a union of its key names. `typeof`, used where a type is expected, gives the type of an existing value." },
    "Both let you build a type from something you already have. Then you do not write the same list twice. When the object changes, the types change with it.",
    {
      flow: [["prices", "a value"], ["typeof prices", "its type"], ["keyof typeof", "its key names"]],
      caption: "`typeof` goes from a value to a type. `keyof` goes from a type to its keys.",
    },

    { heading: "Syntax" },
    { syntax: "keyof Type\ntypeof value\nType[\"key\"]" },
    {
      table: [
        ["Part", "What it gives"],
        ["`keyof Type`", "A union of the key names, such as `\"id\" | \"email\"`"],
        ["`typeof value`", "The type TypeScript worked out for that value"],
        ["`Type[\"key\"]`", "The type of one property. This is called an indexed access type"],
      ],
    },

    { heading: "keyof" },
    "`keyof User` is the union `\"id\" | \"email\" | \"age\"`. A parameter of that type accepts only real key names.",
    {
      code: `type User = { id: number; email: string; age: number };
type UserKey = keyof User; // "id" | "email" | "age"

function show(user: User, key: UserKey): string {
  return key + ": " + user[key];
}

const sara: User = { id: 1, email: "sara@example.com", age: 21 };
console.log(show(sara, "email"));
console.log(show(sara, "age"));`,
      output: "email: sara@example.com\nage: 21",
    },

    { heading: "typeof" },
    "You already know `typeof` in normal code, where it gives a string such as `\"number\"`. In a type position, after `type X =` or after a colon, it does something else. It copies the type of a value.",
    {
      code: `const defaults = { theme: "dark", fontSize: 16 };

type Settings = typeof defaults; // { theme: string; fontSize: number }

const mine: Settings = { theme: "light", fontSize: 18 };
console.log(mine);`,
      output: "{\"theme\":\"light\",\"fontSize\":18}",
    },

    { heading: "keyof typeof" },
    "Use both to get the key names of an object value. Here the list of drinks is written once, in `prices`. The type `Drink` follows it.",
    {
      code: `const prices = { tea: 50, coffee: 120, juice: 90 };

type Drink = keyof typeof prices; // "tea" | "coffee" | "juice"

function priceOf(drink: Drink): number {
  return prices[drink];
}

console.log(priceOf("coffee"));`,
      output: "120",
    },
    {
      code: `const prices = { tea: 50, coffee: 120, juice: 90 };
type Drink = keyof typeof prices;

function priceOf(drink: Drink): number {
  return prices[drink];
}

priceOf("milk");
// Error: Argument of type '"milk"' is not assignable to parameter of type '"tea" | "coffee" | "juice"'.`,
    },

    { heading: "Indexed access types" },
    "Square brackets on a type read the type of a property, the way square brackets on an object read its value.",
    {
      code: `type Order = {
  id: number;
  customer: { fullName: string; city: string };
  items: string[];
};

type Customer = Order["customer"]; // { fullName: string; city: string }
type Item = Order["items"][number]; // string

const buyer: Customer = { fullName: "Ayesha Malik", city: "Karachi" };
const firstItem: Item = "Notebook";

console.log(buyer.city, firstItem);`,
      output: "Karachi Notebook",
    },
    "`[number]` on an array type means \"the type of one item\". With `as const` this turns a list of values into a union.",
    {
      code: `const sizes = ["small", "medium", "large"] as const;

type Size = (typeof sizes)[number]; // "small" | "medium" | "large"

const chosen: Size = "medium";
console.log(sizes.indexOf(chosen));`,
      output: "1",
    },

    { heading: "Reference" },
    {
      table: [
        ["Write this", "You get"],
        ["`keyof User`", "The key names of the type `User`"],
        ["`typeof prices`", "The type of the value `prices`"],
        ["`keyof typeof prices`", "The key names of the value `prices`"],
        ["`User[\"email\"]`", "The type of the `email` property"],
        ["`User[keyof User]`", "A union of all the property types"],
        ["`(typeof sizes)[number]`", "The type of one item of the array `sizes`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `keyof prices` when `prices` is a value. `keyof` needs a type, so write `keyof typeof prices`.",
        "Expecting `typeof` in a type position to give a string like `\"object\"`. That is the JavaScript `typeof`, which runs in normal code.",
        "Writing `Order.customer` for a type. Types use brackets: `Order[\"customer\"]`.",
      ],
    },
  ],
  code: `// The list of roles is written once. The type follows it.
// Try: add a role "guest" with level 0, then ask for its level.
const levels = { admin: 3, editor: 2, reader: 1 };

type Role = keyof typeof levels;

function canEdit(role: Role): boolean {
  return levels[role] >= 2;
}

console.log(canEdit("editor"));
console.log(canEdit("reader"));

type Level = (typeof levels)[Role]; // number
const highest: Level = Math.max(...Object.values(levels));
console.log(highest);`,
  quiz: [
    ask("`type Point = { x: number; y: number }`. What is `keyof Point`?", ["`number`", "`\"x\" | \"y\"`", "`[\"x\", \"y\"]`"], 1, "`keyof` gives a union of the key names, as literal types."),
    ask("`const user = { age: 20 }`. What is `typeof user` in a type position?", ["`{ age: number }`", "`\"object\"`", "`20`"], 0, "In a type position `typeof` copies the type of the value."),
    ask("`prices` is an object value. Which gives its key names as a type?", ["`keyof prices`", "`keyof typeof prices`", "`typeof keyof prices`"], 1, "First `typeof` turns the value into a type, then `keyof` reads its keys."),
    ask("What is `User[\"email\"]` when `email` is a string property?", ["The value of the email", "An error", "`string`"], 2, "An indexed access type reads the type of a property."),
  ],
};

export default lesson;
