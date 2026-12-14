import { ask } from "@/content/ask";

const lesson = {
  id: "array-methods",
  title: "Array methods",
  minutes: 10,
  body: [
    { definition: "A method is a function that belongs to a value. Array methods are built-in tools for working with the items of an array." },
    "Array methods take a function and run it for each item. A function that you give to another function is called a callback.",
    "They often replace a longer loop and say clearly what you want to do.",

    { heading: "Syntax" },
    { syntax: "array.method((item, index) => {\n  return result;\n});" },
    {
      table: [
        ["Part", "What it means"],
        ["`array`", "The list you work on"],
        ["`method`", "Such as `map`, `filter` or `find`"],
        ["`item`", "The current item"],
        ["`index`", "Its position. You can leave it out"],
        ["`result`", "What the method uses: a new value, or true or false"],
      ],
    },

    { flow: ["[1, 2, 3, 4]", "filter: even", "[2, 4]", "map: times 10", "[20, 40]"], caption: "Methods can be chained, one after another" },

    { heading: "When to use each method" },
    {
      list: [
        "Use `map` to change every item.",
        "Use `filter` to keep some items.",
        "Use `find` to get one item.",
        "Use `reduce` to get a total or another single value.",
        "Use `forEach` when you only want to do something, such as printing.",
      ],
    },

    { heading: "Examples" },
    "`map` and `filter` return new arrays, so you can chain them one after another.",
    {
      code: `const prices = [3, 10, 25];
const labels = prices
  .filter((p) => p >= 10)
  .map((p) => "$" + p);

console.log(labels);
console.log(prices);`,
      output: `["$10","$25"]\n[3,10,25]`,
    },
    "Here is that chain, step by step. `filter` makes a new array, and then `map` makes another one. The first array never changes.",
    {
      steps: {
        lanes: ["prices", "after filter", "after map"],
        frames: [
          { lanes: [[3, 10, 25], [], []], note: "`prices` holds 3, 10 and 25." },
          { lanes: [[3, 10, 25], [], []], mark: [3], note: "`filter` asks: is `3 >= 10`? No, so 3 is left out." },
          { lanes: [[3, 10, 25], [10], []], mark: [10], note: "Is `10 >= 10`? Yes, so 10 goes into the new array." },
          { lanes: [[3, 10, 25], [10, 25], []], mark: [25], note: "Is `25 >= 10`? Yes, so 25 is kept too." },
          { lanes: [[3, 10, 25], [10, 25], []], note: "`filter` is done. It made a new array, `[10, 25]`." },
          { lanes: [[3, 10, 25], [10, 25], ["$10"]], mark: ["$10"], note: "Now `map` changes each item. 10 becomes `\"$10\"`." },
          { lanes: [[3, 10, 25], [10, 25], ["$10", "$25"]], mark: ["$25"], note: "25 becomes `\"$25\"`." },
          { lanes: [[3, 10, 25], [10, 25], ["$10", "$25"]], done: ["$10", "$25"], note: "The result is `[\"$10\", \"$25\"]`. `prices` is still `[3, 10, 25]`." },
        ],
      },
    },
    "`some` asks if at least one item passes. `every` asks if all items pass.",
    {
      code: `const ages = [15, 22, 31];
console.log(ages.some((age) => age < 18));
console.log(ages.every((age) => age < 18));
console.log(ages.findIndex((age) => age === 22));`,
      output: "true\nfalse\n1",
    },
    "`sort` compares items as text unless you give it a function. Use `(a, b) => a - b` for numbers.",
    {
      code: `const scores = [10, 1, 5];
console.log([...scores].sort());
console.log([...scores].sort((a, b) => a - b));
console.log([...scores].sort((a, b) => b - a));`,
      output: "[1,10,5]\n[1,5,10]\n[10,5,1]",
    },

    { heading: "Looping through an array" },
    "`forEach` calls your function once for each item. The function receives the value, its index and the whole array. `map` and `filter` give the same three things.",
    {
      code: `const letters = ["a", "b", "c"];

letters.forEach((value, index, array) => {
  console.log(index, value, "of", array.length);
});`,
      output: "0 a of 3\n1 b of 3\n2 c of 3",
    },
    "`for...of` gives the values and `for...in` gives the keys, which are strings. `Array.from` builds a real array from something like a string or a Set.",
    {
      code: `const list = ["x", "y"];

for (const value of list) console.log(value);
for (const key in list) console.log(key, typeof key);

console.log(Array.from("Sana"));`,
      output: `x
y
0 string
1 string
["S","a","n","a"]`,
    },

    { heading: "Method reference" },
    {
      table: [
        ["Method", "Returns", "Changes the array"],
        ["`forEach`", "Nothing, just runs", "No"],
        ["`map`", "A new array of results", "No"],
        ["`filter`", "A new array of items that pass a test", "No"],
        ["`find`", "The first match, or `undefined`", "No"],
        ["`findIndex`", "The index of the first match, or `-1`", "No"],
        ["`some`", "`true` if any item passes", "No"],
        ["`every`", "`true` if all items pass", "No"],
        ["`reduce`", "One value built from all", "No"],
        ["`flat`", "A new array with inner arrays opened up", "No"],
        ["`sort`", "The same array, now in order", "Yes"],
        ["`toSorted`", "A sorted copy", "No"],
        ["`reverse`", "The same array, back to front", "Yes"],
        ["`Array.from`", "A new array from another value", "No"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `return` inside `{ }`. `map` then makes an array of `undefined`.",
        "Expecting `forEach` to give back a new array. Use `map` for that.",
        "Calling `reduce` on an empty array without a starting value. This throws a `TypeError`.",
        "Sorting the original by accident. Copy first with `[...list]`.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "From an array of numbers, keep only those that can be divided by 10.",
        "Make a new array with the square of every number.",
        "Use `reduce` to find the factorial of `n` from the array `[1, 2, ..., n]`.",
        "Hint: `Array.from({ length: n }, (_, i) => i + 1)` builds that array.",
      ],
    },
    { note: "In `reduce((total, item) => ..., 0)`, the `0` is the starting value of `total`. Whatever you return becomes `total` for the next item." },
  ],
  code: `const prices = [5, 12, 8, 20];

console.log(prices.map((p) => p * 2));
console.log(prices.filter((p) => p > 8));
console.log(prices.find((p) => p > 8));
console.log(prices.reduce((sum, p) => sum + p, 0));
console.log([...prices].sort((a, b) => a - b));`,
  quiz: [
    ask("Which method keeps only some items?", ["`filter`", "`map`"], 0, "`map` keeps the count the same."),
    ask("What does `reduce` produce?", ["Always an array", "A single accumulated value"], 1, "It can be a number, object or anything."),
    ask("What does `find` return when nothing matches?", ["`[]`", "`undefined`", "`-1`"], 1, "`findIndex` is the one that returns `-1`."),
    ask("Which method changes the original array?", ["`map`", "`filter`", "`sort`"], 2, "`sort` reorders the array itself."),
  ],
};

export default lesson;
