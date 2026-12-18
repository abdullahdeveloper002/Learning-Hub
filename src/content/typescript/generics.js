import { ask } from "@/content/ask";

const lesson = {
  id: "generics",
  title: "Generics",
  minutes: 9,
  body: [
    { definition: "A generic is a function or a type with a placeholder for a type. The placeholder is called a type parameter. It is filled in with a real type each time the function or type is used." },
    "Think of a function that returns the last item of an array. It should work for an array of strings and for an array of numbers. With `any` it works for both, but the result is `any` and TypeScript stops checking it. A generic keeps the type.",
    {
      compare: [
        { title: "With any", tone: "bad", lines: ["`last(items: any[]): any`", "The result is `any`", "Mistakes are not found"] },
        { title: "With a generic", tone: "good", lines: ["`last<T>(items: T[]): T`", "Strings in, a string out", "Mistakes are found"] },
      ],
      caption: "`T` stands for the type that is passed in. The same type comes out.",
    },

    { heading: "Syntax" },
    { syntax: "function name<T>(parameter: T): T {\n  ...\n}\n\ntype Name<T> = { ... };\ninterface Name<T> { ... }" },
    {
      table: [
        ["Part", "What it means"],
        ["`<T>`", "Declares a type parameter. `T` is the usual name, but any name works"],
        ["`parameter: T`", "The parameter has that type"],
        ["`: T`", "The result has the same type"],
        ["`Name<string>`", "Uses a generic type with `T` filled in as `string`"],
      ],
    },

    { heading: "A generic function" },
    "You do not fill in `T` yourself. TypeScript looks at the argument and works it out.",
    {
      code: `function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

const city = last(["Lahore", "Karachi"]); // string | undefined
const mark = last([70, 85, 91]); // number | undefined

console.log(city);
console.log(mark);`,
      output: "Karachi\n91",
    },
    {
      flow: [["last([70, 85, 91])", "the call"], ["T = number", "worked out"], ["number | undefined", "the result type"]],
      caption: "TypeScript reads the argument, fills in `T`, and then knows the result type.",
    },
    "Because the result is typed, a mistake is found:",
    {
      code: `function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

const mark = last([70, 85, 91]);
console.log(mark?.toUpperCase());
// Error: Property 'toUpperCase' does not exist on type 'number'.`,
    },

    { heading: "More than one type parameter" },
    "A function can have several type parameters. Separate them with commas.",
    {
      code: `function pair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}

const entry = pair("Sara Khan", 21); // [string, number]
console.log(entry);`,
      output: "[\"Sara Khan\",21]",
    },

    { heading: "Generic types and interfaces" },
    "A type alias or an interface can have a type parameter too. Here one type describes every answer from a server. Only the type of `data` changes.",
    {
      code: `type ApiResult<T> = {
  ok: boolean;
  data: T;
};

interface Box<T> {
  value: T;
}

const users: ApiResult<string[]> = { ok: true, data: ["Omar Ali", "Ayesha Malik"] };
const total: ApiResult<number> = { ok: true, data: 2 };
const box: Box<boolean> = { value: true };

console.log(users.data.length);
console.log(total.data + 1);
console.log(box);`,
      output: "2\n3\n{\"value\":true}",
    },
    "With a generic type you must fill in the placeholder yourself.",
    {
      code: `interface Box<T> {
  value: T;
}

const box: Box = { value: true };
// Error: Generic type 'Box<T>' requires 1 type argument(s).`,
    },

    { heading: "Generics you already use" },
    {
      table: [
        ["Type", "What it means"],
        ["`Array<string>`", "The same as `string[]`"],
        ["`Promise<number>`", "A promise that gives a number when it finishes"],
        ["`Map<string, number>`", "A map with string keys and number values"],
        ["`Set<string>`", "A set of strings"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `any` where a type parameter would keep the type.",
        "Using a generic type without its type argument: `Box` in place of `Box<string>`.",
        "Adding a type parameter that is used only once. `function show<T>(item: T): void` is no better than `item: unknown`. A type parameter is useful when it links two places, such as a parameter and the result.",
      ],
    },
    { note: "You can fill in the type yourself when TypeScript cannot work it out: `last<string>([])`." },
  ],
  code: `// One function for every kind of array.
function firstOr<T>(items: T[], fallback: T): T {
  const first = items[0];
  return first === undefined ? fallback : first;
}

console.log(firstOr(["Lahore", "Karachi"], "No city"));
console.log(firstOr([], 0));

// A generic type: a page of any kind of item.
// Try: make a Page<number> of marks.
type Page<T> = { items: T[]; pageNumber: number };

const names: Page<string> = { items: ["Sara Khan", "Omar Ali"], pageNumber: 1 };
console.log(names.items.length, "names on page", names.pageNumber);`,
  quiz: [
    ask("Why is a generic better than `any` here?", ["It runs faster", "It needs less memory", "The result keeps its real type, so mistakes are found"], 2, "`any` turns checking off. A generic passes the type through."),
    ask("Which line uses a generic type correctly?", ["`const b: Box = { value: 1 }`", "`const b: Box<number> = { value: 1 }`", "`const b: Box(number) = { value: 1 }`"], 1, "The type argument goes in angle brackets after the name."),
    ask("What is `T` in `function last<T>(items: T[])`?", ["A variable that holds a value", "A placeholder for a type", "A built-in type like `string`"], 1, "`T` is a type parameter. It is filled in with a real type on each call."),
    ask("What is the type of `x` in `const x = last([true, false])`?", ["`boolean | undefined`", "`any`", "`T`"], 0, "TypeScript fills in `T` as `boolean`, and the function returns `T | undefined`."),
  ],
};

export default lesson;
