import { ask } from "@/content/ask";

const lesson = {
  id: "generic-constraints",
  title: "Generic constraints",
  minutes: 8,
  body: [
    { definition: "A constraint is a rule for a type parameter. It says what the type must have at least. You write it with `extends`." },
    "A plain `T` can be any type at all. So inside the function, TypeScript lets you do nothing special with it. If your function needs `.length`, you must say that `T` always has a `length`.",
    {
      code: `function longer<T>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
  // Error: Property 'length' does not exist on type 'T'.
}`,
    },
    {
      layers: ["Every type", "Has a length", "string, arrays"],
      caption: "A constraint makes the group of allowed types smaller. In return, you may use what they all have.",
    },

    { heading: "Syntax" },
    { syntax: "function name<T extends Rule>(value: T) { ... }\nfunction name<T, K extends keyof T>(object: T, key: K) { ... }\ntype Name<T = Default> = { ... };" },
    {
      table: [
        ["Part", "What it means"],
        ["`T extends Rule`", "`T` must fit the type `Rule`"],
        ["`K extends keyof T`", "`K` must be one of the key names of `T`"],
        ["`T = Default`", "The type to use when none is given"],
      ],
    },

    { heading: "extends" },
    "Here `T` must be something with a `length` that is a number. Strings and arrays fit. Inside the function, `.length` is now allowed.",
    {
      code: `function longer<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log(longer("Lahore", "Karachi"));
console.log(longer([1, 2, 3], [4, 5]));`,
      output: "Karachi\n[1,2,3]",
    },
    "A type that breaks the rule is refused when you call the function.",
    {
      code: `function longer<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

longer(10, 20);
// Error: Argument of type 'number' is not assignable to parameter of type '{ length: number; }'.`,
    },
    "The rule can be any type, such as an interface. Every object with an `id` is allowed here, and the result keeps its full type.",
    {
      code: `interface HasId {
  id: number;
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

const students = [
  { id: 1, fullName: "Sara Khan" },
  { id: 2, fullName: "Omar Ali" },
];

const student = findById(students, 2);
console.log(student?.fullName);`,
      output: "Omar Ali",
    },

    { heading: "K extends keyof T" },
    "`keyof T` means the key names of `T`. For `{ title: string; price: number }` it is `\"title\" | \"price\"`. The next lesson looks at `keyof` closely. As a constraint, it makes sure a key really belongs to the object.",
    {
      code: `function read<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key];
}

const book = { title: "World Atlas", price: 1500 };

console.log(read(book, "title"));
console.log(read(book, "price"));`,
      output: "World Atlas\n1500",
    },
    "The result type `T[K]` means the type of that property. So `read(book, \"price\")` is a `number`. A key that does not exist is an error.",
    {
      code: `function read<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key];
}

const book = { title: "World Atlas", price: 1500 };

read(book, "pages");
// Error: Argument of type '"pages"' is not assignable to parameter of type '"title" | "price"'.`,
    },

    { heading: "Default type parameters" },
    "A type parameter can have a default, like a function parameter can. Then you may leave it out.",
    {
      code: `type ApiResult<T = string> = {
  ok: boolean;
  data: T;
};

const message: ApiResult = { ok: true, data: "Saved" };
const count: ApiResult<number> = { ok: true, data: 3 };

console.log(message.data);
console.log(count.data);`,
      output: "Saved\n3",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Reading `extends` as \"is a child of\", as with classes and interfaces. In a constraint it means \"must fit this type\".",
        "Using a property of `T` without a constraint, and then switching to `any` to remove the error. Add `extends` in its place.",
        "Typing a key as `string`. Then any text is accepted. `K extends keyof T` accepts only real keys.",
      ],
    },
  ],
  code: `interface HasPrice {
  price: number;
}

// Works for every object that has a price.
function cheapest<T extends HasPrice>(items: T[]): T | undefined {
  let best: T | undefined;
  for (const item of items) {
    if (best === undefined || item.price < best.price) {
      best = item;
    }
  }
  return best;
}

// Try: add an item that costs less than 50.
const menu = [
  { title: "Tea", price: 50 },
  { title: "Coffee", price: 120 },
  { title: "Juice", price: 90 },
];

console.log(cheapest(menu));`,
  quiz: [
    ask("`user` is `{ fullName: string; age: number }`. With `K extends keyof T`, which key is allowed?", ["`\"age\"`", "`\"email\"`", "Any string"], 0, "Only the real key names, `\"fullName\"` and `\"age\"`, fit `keyof T`."),
    ask("What does `type ApiResult<T = string>` do?", ["It makes `T` always a string", "It sets `data` to an empty string", "It uses `string` when no type is given"], 2, "A default is used only when you leave the type argument out."),
    ask("What does `<T extends { length: number }>` mean?", ["`T` is always a string", "`T` must have a `length` property that is a number", "`T` is a class that has a parent class"], 1, "The constraint says what `T` must have at least."),
  ],
};

export default lesson;
