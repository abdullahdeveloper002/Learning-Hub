import { ask } from "@/content/ask";

const lesson = {
  id: "maps-sets",
  title: "Map and Set",
  minutes: 6,
  body: [
    { definition: "A `Set` is a collection of values where each value appears only once. A `Map` is a collection of key and value pairs where a key can be any type." },
    "A `Set` keeps unique values. A `Map` keeps pairs of key and value, and the key can be any type.",
    "Both remember the order in which items were added.",

    {
      compare: [
        { title: "Set: unique values", lines: ["`new Set([1, 2, 2, 3])`", "keeps `1, 2, 3`", "each value appears once"] },
        { title: "Map: key and value", lines: ["`new Map([[\"a\", 1]])`", "`get(\"a\")` gives `1`", "a key can be any type"] },
      ],
      caption: "A `Set` is a collection of values. A `Map` is a collection of pairs.",
    },

    "Watch a `Set` keep only different values.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: [1, 2, 3], note: "`const set = new Set([1, 2, 3])` holds three values." },
          { cells: [1, 2, 3, 4], mark: [4], note: "`set.add(4)` adds a new value." },
          { cells: [1, 2, 3, 4], mark: [2], note: "`set.add(2)` does nothing. 2 is already in the set, and a set never holds the same value twice." },
          { cells: [2, 3, 4], note: "`set.delete(1)` removes the value 1." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const set = new Set(array);\nset.add(value);\n\nconst map = new Map([[key, value]]);\nmap.set(key, value);\nmap.get(key);" },
    {
      table: [
        ["Part", "What it means"],
        ["`new Set(array)`", "Makes a set. The array is optional"],
        ["`add(value)`", "Puts a value in the set"],
        ["`new Map(pairs)`", "Makes a map. The pairs are optional"],
        ["`set(key, value)`", "Saves a value under a key"],
        ["`get(key)`", "Reads the value for a key"],
      ],
    },

    { heading: "When to use Map and Set" },
    {
      list: [
        "Use a `Set` to remove duplicates from a list.",
        "Use a `Set` to remember what you have already seen.",
        "Use a `Map` when keys are not strings, or when you add and remove pairs often.",
        "Use a plain object for one thing with fixed, known properties.",
      ],
    },

    { heading: "Examples" },
    "Spreading a set into `[ ]` turns it back into an array.",
    {
      code: `const votes = ["red", "blue", "red", "red"];
const colors = [...new Set(votes)];
console.log(colors);`,
      output: `["red","blue"]`,
    },
    "A `Map` is useful for counting.",
    {
      code: `const counts = new Map();
for (const letter of "banana") {
  counts.set(letter, (counts.get(letter) ?? 0) + 1);
}
console.log(counts.get("a"));
console.log(counts.size);`,
      output: "3\n3",
    },
    "Keys keep their type, and an object can be a key.",
    {
      code: `const ana = { name: "Ana" };
const points = new Map([[ana, 7], [1, "number key"]]);
console.log(points.get(ana));
console.log(points.get(1));
console.log(points.get("1"));`,
      output: "7\nnumber key\nundefined",
    },

    { heading: "Method reference" },
    {
      table: [
        ["Member", "Set", "Map"],
        ["Add", "`add(value)`", "`set(key, value)`"],
        ["Read", "Loop over it", "`get(key)`"],
        ["Check", "`has(value)`", "`has(key)`"],
        ["Remove one", "`delete(value)`", "`delete(key)`"],
        ["Remove all", "`clear()`", "`clear()`"],
        ["Count", "`size`", "`size`"],
        ["Loop", "`for (const value of set)`", "`for (const [key, value] of map)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `map[key] = value`. It adds a normal property that `get` and `size` ignore.",
        "Reading `length`. Maps and sets use `size`.",
        "Expecting two objects with the same contents to be one value. `new Set([{ a: 1 }, { a: 1 }])` has size 2.",
      ],
    },
    { note: "`JSON.stringify` turns a `Map` or `Set` into `{}`. Convert it to an array first with `[...map]` or `[...set]`." },
  ],
  code: `const tags = new Set(["js", "css", "js"]);
console.log(tags.size, [...tags]);
console.log(tags.has("css"));

const stock = new Map();
stock.set("apple", 4);
stock.set("pear", 0);
console.log(stock.get("apple"), stock.has("kiwi"));
for (const [fruit, count] of stock) console.log(fruit, count);`,
  quiz: [
    ask("What does a `Set` remove?", ["Duplicates", "Numbers"], 0, "Each value appears once."),
    ask("How do you read from a `Map`?", ["`map.get(key)`", "`map[key]`"], 0, "`Map` has its own methods."),
    ask("What is `new Set([1, 1, 2]).size`?", ["`3`", "`1`", "`2`"], 2, "The repeated `1` is stored once."),
    ask("Which can use an object as a key?", ["A plain object", "A `Map`", "A string"], 1, "A plain object turns keys into strings (or symbols)."),
  ],
};

export default lesson;
