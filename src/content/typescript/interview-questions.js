import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "TypeScript interview questions",
  minutes: 10,
  body: [
    "These are questions that junior developers are often asked about TypeScript. Cover the answer, say your own answer out loud, then compare. Your words do not need to match. The idea must be right, and you should be able to give a small example.",

    { heading: "Basics" },
    {
      qa: [
        ["What is TypeScript?", "A language built on top of JavaScript that adds types. A compiler checks the types and then removes them. What runs in the end is plain JavaScript."],
        ["Why use TypeScript and not plain JavaScript?", "It finds many mistakes while you write, before the code runs. The editor can complete names and show what a function expects. The types also explain the code to the next person."],
        ["Can a browser run TypeScript?", "No. Browsers run JavaScript. `tsc` or a build tool turns the TypeScript into JavaScript first."],
        ["What is the difference between a type annotation and type inference?", "An annotation is a type you write, such as `let age: number`. Inference is TypeScript working the type out from the value, such as `let age = 20`."],
        ["What is `tsconfig.json`, and what does `strict` do?", "It is the settings file of a TypeScript project. `strict` turns on a group of checks, such as `noImplicitAny` and `strictNullChecks`."],
      ],
    },

    { heading: "Types" },
    {
      qa: [
        ["What is the difference between `any` and `unknown`?", "Both accept every value. With `any`, TypeScript stops checking, so you can do anything with the value. With `unknown`, you must check the type before you use it."],
      ],
    },
    {
      code: `const a: any = "hello";
const b: unknown = "hello";

console.log(a.length); // allowed, not checked

if (typeof b === "string") {
  console.log(b.length); // allowed only after the check
}`,
      output: "5\n5",
    },
    {
      qa: [
        ["What are `void` and `never`?", "`void` is the return type of a function that returns nothing. `never` is for something that cannot happen: a function that always throws, or a branch that no value can reach."],
        ["What is a union type? What is a literal type?", "A union, such as `string | number`, allows any of its members. A literal type is one exact value, such as `\"small\"`. Together they give a fixed set of choices: `\"small\" | \"large\"`."],
        ["What is the difference between an interface and a type alias?", "Both can name an object shape. A type alias can also name unions, tuples and simple types. An interface can be declared twice and the two parts are joined. Many teams use interfaces for objects and type aliases for the rest."],
        ["What is a tuple?", "An array type with a fixed number of items, where each position has its own type, such as `[string, number]`."],
        ["What is an enum, and what can you use in its place?", "An enum is a set of named values, such as `enum Role { Admin, Editor }`. A union of string literals, such as `\"admin\" | \"editor\"`, often does the same job and leaves no extra code in the JavaScript."],
      ],
    },

    { heading: "Narrowing and safety" },
    {
      qa: [
        ["What is narrowing?", "TypeScript giving a value a more exact type after a check. Common checks are `typeof`, `in`, `instanceof`, a comparison with `===`, and `Array.isArray`."],
        ["What does `strictNullChecks` do?", "It makes `null` and `undefined` types of their own. A `string` can then never be `null`. If a value can be missing, the type says so, and you must handle it."],
        ["What is the difference between `??` and `||`?", "`a ?? b` gives `b` only when `a` is `null` or `undefined`. `a || b` also gives `b` for `0`, `\"\"` and `false`. Use `??` when those are real values."],
        ["What is a type assertion, and why is it a risk?", "`value as Type` tells TypeScript to treat a value as that type. Nothing is checked or converted. If you are wrong, the mistake shows up only when the program runs."],
        ["What is a type guard?", "A check that narrows a type. You can write your own as a function that returns `value is Type`. When it returns `true`, TypeScript treats the value as that type."],
        ["What is a discriminated union?", "A union of object types that share one property with a different literal value in each, such as `kind`. Checking that property tells TypeScript which object it has."],
      ],
    },
    {
      code: `type Shape =
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "square":
      return shape.side * shape.side;
    case "rectangle":
      return shape.width * shape.height;
    default: {
      const missed: never = shape; // an error here if a case is missing
      return missed;
    }
  }
}

console.log(area({ kind: "rectangle", width: 3, height: 5 }));`,
      output: "15",
    },

    { heading: "Generics and type tools" },
    {
      qa: [
        ["What are generics, and why not use `any`?", "A generic has a type parameter, such as `T`, that is filled in with a real type on each use. The type passes through, so the result is still checked. With `any` the type is lost."],
        ["What is a generic constraint?", "A rule for a type parameter, written with `extends`. `<T extends { id: number }>` accepts only types that have a number `id`, and lets the function use `id`."],
      ],
    },
    {
      code: `function byId<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

const cities = [{ id: 1, title: "Lahore" }, { id: 2, title: "Karachi" }];
console.log(byId(cities, 2)?.title);`,
      output: "Karachi",
    },
    {
      qa: [
        ["What does `keyof` do?", "It gives a union of the key names of an object type. For `{ id: number; email: string }` it gives `\"id\" | \"email\"`."],
        ["What does `typeof` do in a type?", "It gives the type of an existing value: `type Settings = typeof defaults`. In normal code, `typeof` is the JavaScript operator that gives a string such as `\"number\"`."],
        ["Name some utility types and say what they do.", "`Partial<T>` makes every property optional. `Readonly<T>` makes every property read-only. `Record<K, V>` is an object with keys `K` and values `V`. `ReturnType<F>` is the type a function returns."],
        ["What is the difference between `Pick` and `Omit`?", "`Pick<T, K>` keeps only the named properties. `Omit<T, K>` keeps everything except the named properties."],
      ],
    },

    { heading: "Classes and projects" },
    {
      qa: [
        ["What do `public`, `private` and `protected` mean?", "`public` members can be used by any code, and it is the default. `private` members can be used only inside the class. `protected` members can be used inside the class and its child classes."],
        ["What is the difference between `private balance` and `#balance`?", "`private` is checked by TypeScript only and is removed from the JavaScript. `#balance` is a JavaScript private field, so it is also closed when the program runs."],
        ["What is the difference between an interface and an abstract class?", "An interface only describes a shape and leaves nothing in the JavaScript. An abstract class is a real class that can hold finished methods, but you cannot create it with `new`. A class can implement many interfaces and extend one class."],
        ["What is a `.d.ts` file, and what is `@types`?", "A `.d.ts` file describes the types of JavaScript code and has no code that runs. `@types/...` packages on npm hold such files for libraries that do not include their own types."],
        ["Does TypeScript check types while the program runs?", "No. The types are removed when the code is compiled. So data from outside, such as JSON from a server, must be checked by your own code, for example with a guard function."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Start with one clear sentence. Then give a small example.",
        "Say why something exists, not only what it is. \"`unknown` exists so that I must check before I use the value\" is a strong answer.",
        "If you do not know, say so, and say how you would find out.",
        "When you write code, say your thinking out loud. Name the types before you write the function body.",
        "Do not reach for `any` or `as` in a coding task. If you must use one, say why.",
      ],
    },
  ],
  code: `// Task: write groupBy.
// It takes a list, and a function that gives a key for each item.
// It returns an object: each key holds the items that have that key.
function groupBy<T>(items: T[], keyOf: (item: T) => string): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const key = keyOf(item);
    const group = groups[key] ?? [];
    group.push(item);
    groups[key] = group;
  }
  return groups;
}

type Student = { fullName: string; city: string };

const students: Student[] = [
  { fullName: "Sara Khan", city: "Karachi" },
  { fullName: "Omar Ali", city: "Lahore" },
  { fullName: "Ayesha Malik", city: "Karachi" },
];

// Try: group by the first letter of fullName.
const byCity = groupBy(students, (student) => student.city);
console.log(Object.keys(byCity));
console.log(byCity);`,
  quiz: [
    ask("What is the main difference between `any` and `unknown`?", ["`unknown` accepts only objects", "`unknown` must be checked before use, `any` is not checked at all", "There is no difference"], 1, "Both accept every value. Only `unknown` keeps you safe."),
    ask("Which answer describes a generic constraint?", ["A type with a fixed number of items", "A property that cannot be changed", "A rule for a type parameter, written with `extends`"], 2, "`<T extends { id: number }>` limits what `T` can be."),
    ask("Are TypeScript types checked while the program runs?", ["No, they are removed when the code is compiled", "Yes, on every function call", "Only in strict mode"], 0, "Types exist only while you write and compile. Outside data needs its own check."),
  ],
};

export default lesson;
