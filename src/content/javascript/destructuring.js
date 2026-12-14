import { ask } from "@/content/ask";

const lesson = {
  id: "destructuring",
  title: "Destructuring and spread",
  minutes: 9,
  body: [
    { definition: "Destructuring is a short way to take values out of an array or object and put them into variables. The `...` syntax can copy values out of one array or object into another, or collect the rest of them." },
    "Destructuring takes values out of arrays and objects into variables.",
    "The spread operator `...` copies items into a new array or object. On the left side of `=`, the same dots mean rest: they collect what is left over.",

    "Watch values move out of an array into variables.",
    {
      steps: {
        lanes: ["Array", "Variables"],
        frames: [
          { lanes: [[10, 20, 30, 40], []], note: "`const [first, second, ...rest] = [10, 20, 30, 40]`. The array has four values." },
          { lanes: [[10, 20, 30, 40], ["first: 10"]], mark: [10, "first: 10"], note: "`first` takes the first value, 10." },
          { lanes: [[10, 20, 30, 40], ["first: 10", "second: 20"]], mark: [20, "second: 20"], note: "`second` takes the next value, 20." },
          { lanes: [[10, 20, 30, 40], ["first: 10", "second: 20", "rest: 30, 40"]], mark: [30, 40, "rest: 30, 40"], note: "`...rest` collects everything that is left into a new array: 30 and 40." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const [first, second] = array;\nconst { key1, key2 } = object;\nconst { key: newName = fallback } = object;\n\nconst [head, ...others] = array;\nconst copy = [...array];\nconst merged = { ...object1, ...object2 };" },
    {
      table: [
        ["Part", "What it means"],
        ["`[ ]` on the left", "Takes array items by position"],
        ["`{ }` on the left", "Takes object properties by key name"],
        ["`key: newName`", "Takes `key` and stores it as `newName`"],
        ["`= fallback`", "Used when the value is `undefined`"],
        ["`...others`", "Collects the remaining values. It must come last"],
        ["`...array` on the right", "Spreads the items into the new array"],
      ],
    },

    { cells: [10, 80, 7, 11], under: ["skip", "x", "rest", "rest"], mark: [1], caption: "const [, x, ...rest] = [10, 80, 7, 11]" },

    { heading: "When to use destructuring and spread" },
    {
      list: [
        "To take a few values from a large object.",
        "To make a function take an object and name the parts it needs.",
        "To copy or combine arrays and objects without changing the originals.",
        "To swap two variables.",
      ],
    },

    { heading: "Examples" },
    "You can rename a value and give a fallback for a missing one.",
    {
      code: `const book = { title: "Dune" };
const { title: name, pages = 100 } = book;
console.log(name, pages);`,
      output: "Dune 100",
    },
    "A function can destructure the object it receives.",
    {
      code: `function show({ name, city }) {
  console.log(name + " lives in " + city);
}

show({ name: "Lia", city: "Lima", age: 30 });`,
      output: "Lia lives in Lima",
    },
    "When keys repeat in a spread, the last one wins. Array destructuring can also swap values.",
    {
      code: `const defaults = { theme: "light", size: 14 };
const mine = { size: 18 };
console.log({ ...defaults, ...mine });

let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);`,
      output: `{"theme":"light","size":18}\n2 1`,
    },

    "Spread can also fill the arguments of a call, copy an array into an object (the indexes become keys) and split a string into letters. When a variable and a key have the same name, `{ a, b }` is enough.",
    {
      code: `const sum = (x, y, z) => x + y + z;
const numbers = [1, 2, 7];
console.log(sum(...numbers));

console.log({ ...[1, 7, 11] });
console.log([..."hi"]);

const a = "yes";
const b = "no";
console.log({ a, b });`,
      output: `10
{"0":1,"1":7,"2":11}
["h","i"]
{"a":"yes","b":"no"}`,
    },

    { heading: "Pattern reference" },
    {
      table: [
        ["Pattern", "What you get"],
        ["`const [a, b] = list`", "The first two items"],
        ["`const [, b] = list`", "Only the second item"],
        ["`const { x } = obj`", "The property `x`"],
        ["`const { x: y } = obj`", "The property `x`, named `y`"],
        ["`const { x = 0 } = obj`", "`x`, or `0` if it is `undefined`"],
        ["`const [a, ...rest] = list`", "First item, and an array of the others"],
        ["`const { a, ...rest } = obj`", "`a`, and an object of the others"],
        ["`[...a, ...b]`", "One array with the items of both"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using names that are not keys. `const { username } = { name: \"Al\" }` gives `undefined`.",
        "Destructuring `null` or `undefined`. This throws a `TypeError`.",
        "Thinking spread makes a deep copy. Objects inside the copy are still shared with the original.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Find the average of the numbers in an array. Pass them to a function with spread syntax.",
        "Destructure a list so that you skip the first item, name the second and collect the rest.",
      ],
    },
    { note: "A fallback is used only for `undefined`. If the value is `null`, you get `null`." },
  ],
  code: `const user = { name: "Muhammad Abdullah", role: "admin", age: 36 };
const { name, ...rest } = user;
console.log(name, rest);

const [first, second] = ["red", "green"];
console.log(first, second);

const older = { ...user, age: 37 };
console.log(older.age, user.age);
console.log([...[1, 2], 3]);`,
  quiz: [
    ask("What does `{ ...user }` make?", ["A copy of the object", "The same object"], 0, "Changing the copy leaves the original."),
    ask("In `const [a, b] = [1, 2]`, what is `b`?", ["`1`", "`2`"], 1, "Array destructuring goes by position."),
    ask("In `const { name: label } = { name: \"Pen\" }`, which variable is created?", ["`label`", "`name`", "Both of them"], 0, "`name` is the key to read, `label` is the variable."),
    ask("What is `{ ...{ a: 1 }, a: 2 }`?", ["`{ a: 1 }`", "An error", "`{ a: 2 }`"], 2, "The later value replaces the earlier one."),
  ],
};

export default lesson;
