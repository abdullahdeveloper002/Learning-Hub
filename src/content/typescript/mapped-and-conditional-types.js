import { ask } from "@/content/ask";

const lesson = {
  id: "mapped-and-conditional-types",
  title: "Mapped and conditional types",
  minutes: 8,
  body: [
    { definition: "A mapped type builds an object type by going through a list of keys, one by one. A conditional type picks one of two types, depending on a test." },
    "These are the tools that utility types such as `Partial` and `Pick` are made of. You will read them far more often than you write them. This lesson is a first look, so that they do not surprise you in real code.",
    {
      compare: [
        { title: "Mapped type", lines: ["A loop, for types", "`[K in Keys]: ...`", "Makes one property for each key"] },
        { title: "Conditional type", lines: ["An `if`, for types", "`T extends U ? A : B`", "Picks type `A` or type `B`"] },
      ],
      caption: "Both run inside TypeScript only. Nothing of them is left in the JavaScript.",
    },

    { syntax: "type Mapped = { [K in Keys]: ValueType };\ntype Conditional<T> = T extends Rule ? TypeIfYes : TypeIfNo;" },
    {
      table: [
        ["Part", "What it means"],
        ["`K in Keys`", "Take each member of the union `Keys`, and call it `K`"],
        ["`ValueType`", "The type of each property. It may use `K`"],
        ["`T extends Rule`", "The test: does `T` fit the type `Rule`?"],
        ["`? TypeIfYes : TypeIfNo`", "The result for yes, then the result for no"],
      ],
    },

    { heading: "A mapped type" },
    "`Channel` is a union of three names. The mapped type makes one `boolean` property for each name. Add a fourth name to `Channel`, and `Alerts` needs a fourth property. The two cannot go out of step.",
    {
      code: `type Channel = "email" | "sms" | "push";

type Alerts = { [K in Channel]: boolean };
// { email: boolean; sms: boolean; push: boolean }

const alerts: Alerts = { email: true, sms: false, push: true };
console.log(alerts);`,
      output: "{\"email\":true,\"sms\":false,\"push\":true}",
    },

    { heading: "Mapping over the keys of a type" },
    "With `keyof T` as the list, a mapped type copies the keys of another type and gives every property a new type. Here every property becomes a `string`, to hold an error message for a form.",
    {
      code: `type Errors<T> = { [K in keyof T]: string };

type LoginForm = { email: string; age: number };

const errors: Errors<LoginForm> = {
  email: "Email is not valid",
  age: "Age must be a number",
};
console.log(errors.age);`,
      output: "Age must be a number",
    },
    "A `?` or `readonly` in the mapped type is added to every property. `T[K]` is the type the property had in `T`, so the types stay as they were. This is how `Partial` works inside.",
    {
      code: `type MyPartial<T> = { [K in keyof T]?: T[K] };

type LoginForm = { email: string; age: number };

const draft: MyPartial<LoginForm> = { email: "sara@example.com" };
console.log(draft);`,
      output: "{\"email\":\"sara@example.com\"}",
    },

    { heading: "A conditional type" },
    "It reads like the `? :` operator in JavaScript, but it works on types. `extends` here means \"fits\".",
    {
      tree: ["T extends string", "yes: \"text\"", "no: \"other\""],
      caption: "`type Kind<T> = T extends string ? \"text\" : \"other\"`",
    },
    {
      code: `type Kind<T> = T extends string ? "text" : "other";

const a: Kind<string> = "text";
const b: Kind<number> = "other";

console.log(a, b);`,
      output: "text other",
    },
    "A useful one: if `T` is an array, give the type of one item. If not, give `T` back.",
    {
      code: `type ItemOf<T> = T extends unknown[] ? T[number] : T;

type A = ItemOf<string[]>; // string
type B = ItemOf<number>; // number

const city: A = "Lahore";
const year: B = 2026;
console.log(city, year);`,
      output: "Lahore 2026",
    },

    { heading: "Conditional types and unions" },
    "When `T` is a union, the test is done for each member, and the results are joined again. A result of `never` drops that member. This removes `null` from a union. TypeScript has it built in as `NonNullable<T>`, which removes both `null` and `undefined`.",
    {
      code: `type NotNull<T> = T extends null ? never : T;

type Answer = NotNull<string | null>; // string

const answer: Answer = "yes";
console.log(answer.toUpperCase());`,
      output: "YES",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing your own mapped type when a utility type already does the job. Look at `Partial`, `Pick`, `Omit` and `Record` first.",
        "Expecting a conditional type to run with real values. It chooses between types while TypeScript checks the code. For values, use a normal `if`.",
        "Building very clever types. A type that nobody on the team can read is a cost. Prefer a plain type that is a little longer.",
      ],
    },
    { note: "You may see the word `infer` inside conditional types in library code. It pulls a type out of another type. `ReturnType` is built with it. You do not need to write it yet." },
  ],
  code: `// One list of pages. The mapped type follows it.
// Try: add "contact" to Page. Then add its title below.
type Page = "home" | "courses" | "about";

type Titles = { [K in Page]: string };

const titles: Titles = {
  home: "Welcome",
  courses: "All courses",
  about: "About us",
};

// A conditional type: the item type of an array, or the type itself.
type ItemOf<T> = T extends unknown[] ? T[number] : T;

const pages: Page[] = ["home", "about"];
const first: ItemOf<Page[]> = "home";

for (const page of pages) {
  console.log(page, "->", titles[page]);
}
console.log("first:", first);`,
  quiz: [
    ask("What does `{ [K in \"a\" | \"b\"]: number }` make?", ["An array of two numbers", "`{ a: number; b: number }`", "The union `\"a\" | \"b\"`"], 1, "A mapped type makes one property for each member of the union."),
    ask("`type Kind<T> = T extends string ? \"text\" : \"other\"`. What is `Kind<boolean>`?", ["`\"other\"`", "`\"text\"`", "`boolean`"], 0, "`boolean` does not fit `string`, so the type after the colon is chosen."),
    ask("How is `Partial<T>` built?", ["With a conditional type", "With a class", "With a mapped type that adds `?` to every property"], 2, "It goes over `keyof T` and makes each property optional."),
  ],
};

export default lesson;
