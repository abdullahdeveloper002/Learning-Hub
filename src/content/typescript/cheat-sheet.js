import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "TypeScript cheat sheet",
  minutes: 8,
  body: [
    { definition: "A cheat sheet is a short list of the code you will write again and again, grouped by what you want to do. Keep this page open while you practise." },

    { heading: "Commands" },
    {
      table: [
        ["Code", "What it does"],
        ["`npm install -D typescript`", "Adds TypeScript to a project"],
        ["`npx tsc --init`", "Creates `tsconfig.json`"],
        ["`npx tsc`", "Checks the project and writes the JavaScript"],
        ["`npx tsc --noEmit`", "Only checks. Writes no files"],
        ["`npx tsc --watch`", "Checks again each time you save"],
      ],
    },

    { heading: "Basic types" },
    {
      table: [
        ["Code", "What it does"],
        ["`let age: number = 20;`", "A type annotation: `age` holds only numbers"],
        ["`let city = \"Lahore\";`", "Type inference: TypeScript works out `string`"],
        ["`string`, `number`, `boolean`", "Text, numbers, `true` or `false`"],
        ["`any`", "Turns checking off. Avoid it"],
        ["`unknown`", "Any value, but you must check it before use"],
        ["`void`", "The return type of a function that returns nothing"],
        ["`never`", "The type with no values: a function that never returns, or a case that cannot happen"],
      ],
    },

    { heading: "Arrays, tuples and objects" },
    {
      table: [
        ["Code", "What it does"],
        ["`string[]` or `Array<string>`", "An array of strings"],
        ["`readonly string[]`", "An array that cannot be changed"],
        ["`[string, number]`", "A tuple: a fixed number of items, each with its own type"],
        ["`{ id: number; email: string }`", "An object type"],
        ["`{ phone?: string }`", "An optional property"],
        ["`{ readonly id: number }`", "A property that cannot be set again"],
        ["`{ [key: string]: number }`", "An index signature: any string key, number values"],
      ],
    },

    { heading: "Unions and literal types" },
    {
      table: [
        ["Code", "What it does"],
        ["`string | number`", "A union: either type"],
        ["`\"small\" | \"large\"`", "Literal types: only these exact values"],
        ["`string | null`", "A value that may be missing"],
        ["`{ size: \"small\" } as const`", "Keeps the exact values and makes them read-only"],
      ],
    },

    { heading: "Naming a type" },
    {
      table: [
        ["Code", "What it does"],
        ["`type Id = string | number;`", "A type alias: a name for any type"],
        ["`interface User { id: number }`", "An interface: a name for an object shape"],
        ["`interface Admin extends User { level: number }`", "An interface built on another one"],
        ["`type Admin = User & { level: number };`", "The same with a type alias"],
        ["`enum Role { Admin, Editor }`", "An enum: a set of named values"],
      ],
    },
    "Use an interface or a type alias for objects, as your team prefers. Use a type alias for unions and tuples.",

    { heading: "Functions" },
    {
      table: [
        ["Code", "What it does"],
        ["`function add(a: number, b: number): number`", "Typed parameters and a typed result"],
        ["`function greet(nickname?: string)`", "An optional parameter"],
        ["`function buy(count = 1)`", "A default value. The type is inferred"],
        ["`function log(text: string): void`", "Returns nothing"],
        ["`type Compare = (a: number, b: number) => number;`", "A function type, for callbacks"],
        ["`async function load(): Promise<User>`", "An async function gives a promise"],
      ],
    },

    { heading: "Narrowing" },
    {
      table: [
        ["Code", "What it does"],
        ["`typeof x === \"string\"`", "Narrows to a simple type"],
        ["`\"marks\" in person`", "Narrows to the objects that have the property"],
        ["`x instanceof Date`", "Narrows to a class"],
        ["`Array.isArray(x)`", "Narrows to an array"],
        ["`switch (shape.kind)`", "Narrows a discriminated union by its shared property"],
        ["`const missed: never = shape;`", "In `default`: an error when a case is not handled"],
        ["`function isUser(value: unknown): value is User`", "A guard function with a type predicate"],
      ],
    },

    { heading: "Missing values and assertions" },
    {
      table: [
        ["Code", "What it does"],
        ["`if (x === undefined) return;`", "A guard. After it, `x` is not `undefined`"],
        ["`user?.email`", "Reads the property, or gives `undefined` when `user` is missing"],
        ["`value ?? \"none\"`", "A fallback for `null` and `undefined` only"],
        ["`value as User`", "An assertion: TypeScript believes you. No check"],
        ["`value!`", "Says the value is not `null` or `undefined`. No check"],
        ["`value satisfies User`", "Checks the value and keeps its exact type"],
      ],
    },
    "Prefer a guard or `??` over `as` and `!`. They handle the missing value. Assertions only hide it.",

    { heading: "Generics" },
    {
      table: [
        ["Code", "What it does"],
        ["`function last<T>(items: T[]): T | undefined`", "A generic function. `T` is filled in on each call"],
        ["`type Box<T> = { value: T };`", "A generic type"],
        ["`Box<string>`", "Uses it with `T` as `string`"],
        ["`<T extends { id: number }>`", "A constraint: `T` must have an `id`"],
        ["`<T, K extends keyof T>`", "`K` must be a key of `T`"],
        ["`<T = string>`", "A default type"],
      ],
    },

    { heading: "Types made from other types" },
    {
      table: [
        ["Code", "What it does"],
        ["`keyof User`", "A union of the key names"],
        ["`typeof settings`", "The type of an existing value"],
        ["`keyof typeof settings`", "The key names of a value"],
        ["`User[\"email\"]`", "The type of one property"],
        ["`{ [K in Keys]: boolean }`", "A mapped type: one property for each key"],
        ["`T extends string ? A : B`", "A conditional type: picks `A` or `B`"],
      ],
    },

    { heading: "Utility types" },
    {
      table: [
        ["Code", "What it does"],
        ["`Partial<User>`", "Every property optional"],
        ["`Required<User>`", "Every property required"],
        ["`Readonly<User>`", "Every property read-only"],
        ["`Pick<User, \"id\" | \"email\">`", "Only these properties"],
        ["`Omit<User, \"id\">`", "Everything except these properties"],
        ["`Record<string, number>`", "An object with string keys and number values"],
        ["`ReturnType<typeof makeUser>`", "The type a function returns"],
      ],
    },

    { heading: "Classes and modules" },
    {
      table: [
        ["Code", "What it does"],
        ["`private balance: number = 0;`", "A field only the class itself can use"],
        ["`protected total: number = 0;`", "A field for the class and its child classes"],
        ["`readonly id: number;`", "A field that is set once and then only read"],
        ["`constructor(public title: string) {}`", "A parameter property: declares and sets the field"],
        ["`class Invoice implements Printable`", "Checks the class against an interface"],
        ["`abstract class Shape`", "A parent class that cannot be created with `new`"],
        ["`export function canJoin() {}`", "Shares a function with other files"],
        ["`import { canJoin } from \"./user.js\";`", "Uses it in another file"],
        ["`import type { User } from \"./user.js\";`", "Imports a type only"],
      ],
    },

    { heading: "tsconfig.json" },
    {
      table: [
        ["Code", "What it does"],
        ["`\"strict\": true`", "Turns on all strict checks, such as `noImplicitAny` and `strictNullChecks`"],
        ["`\"target\": \"es2022\"`", "The JavaScript version to write"],
        ["`\"module\": \"nodenext\"`", "How imports and exports are written"],
        ["`\"rootDir\": \"src\"`", "Where your TypeScript files are"],
        ["`\"outDir\": \"dist\"`", "Where the JavaScript files go"],
        ["`\"include\": [\"src\"]`", "What to compile"],
      ],
    },
    "An error from `tsc` has three parts: the place, a code such as `TS2322`, and the message. In a long message, the last line names the cause.",
  ],
  code: `// A small program that uses several rows of the sheet.
type Role = "student" | "teacher";

interface Person {
  id: number;
  fullName: string;
  role: Role;
  phone?: string;
}

// A generic function with a constraint.
function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

const people: Person[] = [
  { id: 1, fullName: "Sara Khan", role: "student", phone: "0300-5550102" },
  { id: 2, fullName: "Omar Ali", role: "teacher" },
];

// A utility type: only two of the properties.
type Card = Pick<Person, "fullName" | "role">;

// Try: look for id 3 and see what prints.
const found = findById(people, 2);

if (found) {
  const card: Card = { fullName: found.fullName, role: found.role };
  console.log(card);
  console.log(found.phone ?? "no phone");
} else {
  console.log("Nobody has that id");
}`,
  quiz: [
    ask("What does `value ?? \"none\"` give when `value` is `0`?", ["`0`", "`\"none\"`", "`undefined`"], 0, "`??` replaces only `null` and `undefined`."),
    ask("Which type is every property of `User`, made optional?", ["`Omit<User>`", "`Partial<User>`", "`Readonly<User>`"], 1, "`Partial` adds `?` to every property."),
    ask("Which line checks a value and keeps its exact type?", ["`value as User`", "`value!`", "`value satisfies User`"], 2, "`as` and `!` check nothing. `satisfies` reports a value that does not fit."),
  ],
};

export default lesson;
