import { ask } from "@/content/ask";

const lesson = {
  id: "iterators-symbols",
  title: "Iterators and symbols",
  minutes: 9,
  body: [
    { definition: "An iterable is an object that `for...of` can loop over. It has a method named `Symbol.iterator`, and a symbol is a unique value that you can use as a hidden key." },
    "Arrays, strings, `Map` and `Set` all work in a `for...of` loop. They follow one rule, called the iteration protocol. When you follow the same rule, your own objects can work in a loop too.",
    "The rule is small. The object has a method named `Symbol.iterator`. That method returns an iterator: an object with a `next()` method that gives `{ value, done }`.",

    {
      sequence: {
        actors: ["for...of", "Your object"],
        steps: [
          ["for...of", "Your object", "[Symbol.iterator]()"],
          ["Your object", "for...of", "an iterator", "reply"],
          ["for...of", "Your object", "next()"],
          ["Your object", "for...of", "{ value: 3, done: false }", "reply"],
          ["for...of", "Your object", "next()"],
          ["Your object", "for...of", "{ done: true }", "reply"],
        ],
      },
      caption: "A loop asks for an iterator once, then calls `next()` until `done` is true",
    },

    "Watch `for...of` ask an iterator for each value.",
    {
      steps: {
        lanes: ["Loop variable", "next() gives"],
        frames: [
          { lanes: [[], []], note: "`for (const x of [10, 20])` first asks the array for an iterator. Then it calls `next()` again and again." },
          { lanes: [[], ["value 10"]], mark: ["value 10"], note: "The first `next()` gives `{ value: 10, done: false }`." },
          { lanes: [["x = 10"], ["value 10"]], mark: ["x = 10"], note: "The loop puts 10 in `x` and runs its body." },
          { lanes: [["x = 10"], ["value 20"]], mark: ["value 20"], note: "The second `next()` gives `{ value: 20, done: false }`." },
          { lanes: [["x = 20"], ["value 20"]], mark: ["x = 20"], note: "The loop puts 20 in `x` and runs its body." },
          { lanes: [[], ["done: true"]], mark: ["done: true"], note: "The third `next()` gives `{ value: undefined, done: true }`. The loop ends." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const iterable = {\n  [Symbol.iterator]() {\n    return {\n      next() {\n        return { value: something, done: false };\n      },\n    };\n  },\n};\n\nfor (const item of iterable) { }" },
    {
      table: [
        ["Part", "What it means"],
        ["`Symbol.iterator`", "A built-in symbol. Its name tells JavaScript how to loop over the object"],
        ["`[ ... ]() { }`", "A method whose name comes from a symbol, so it is written in square brackets"],
        ["`next()`", "Gives the next step as `{ value, done }`"],
        ["`done: true`", "Tells the loop to stop"],
      ],
    },

    { heading: "What is a symbol?" },
    "A symbol is a value that is always unique. Two symbols are never equal, even with the same description. Symbols are used as property keys that do not clash with other keys.",
    {
      list: [
        "`Symbol(\"id\")` makes a new symbol. The text is only a label for debugging.",
        "A property with a symbol key does not show in `Object.keys` or `for...in`.",
        "Built-in symbols, such as `Symbol.iterator`, let you change how the language treats your object.",
      ],
    },

    { heading: "When to use it" },
    {
      list: [
        "To let `for...of`, spread and `Array.from` work with your own object.",
        "To add a hidden property that cannot clash with other code.",
        "To change how an object turns into text or a number with `Symbol.toPrimitive`.",
        "Most days, a plain array or a generator is simpler. Use your own iterator when you need full control.",
      ],
    },

    { heading: "Examples" },
    "This object counts down. The loop, the spread and `Array.from` all use the same `next()` method.",
    {
      code: `const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let n = this.from;
    return {
      next() {
        if (n > 0) return { value: n--, done: false };
        return { value: undefined, done: true };
      },
    };
  },
};

for (const n of countdown) console.log(n);
console.log([...countdown]);`,
      output: "3\n2\n1\n[3,2,1]",
    },
    "A generator is a shorter way to write the same thing. Its object is already an iterator.",
    {
      code: `const countdown = {
  from: 3,
  *[Symbol.iterator]() {
    for (let n = this.from; n > 0; n--) yield n;
  },
};

console.log(Array.from(countdown));`,
      output: "[3,2,1]",
    },
    "Symbols are unique, and a symbol key stays out of the usual lists.",
    {
      code: `const id = Symbol("id");
const user = { name: "Sara", [id]: 101 };

console.log(user[id]);
console.log(Object.keys(user));
console.log(Symbol("a") === Symbol("a"));
console.log(id.description);`,
      output: "101\n[\"name\"]\nfalse\nid",
    },
    "`Symbol.toPrimitive` decides what an object becomes when it is used as text or as a number.",
    {
      code: `const money = {
  amount: 5,
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? "$" + this.amount : this.amount;
  },
};

console.log(String(money));
console.log(money * 2);`,
      output: "$5\n10",
    },

    { heading: "Iterator reference" },
    {
      table: [
        ["Word", "Meaning"],
        ["Iterable", "An object with a `Symbol.iterator` method"],
        ["Iterator", "An object with a `next()` method"],
        ["`Symbol()`", "Makes a new, unique symbol"],
        ["`Symbol.for(key)`", "Shares one symbol by name across your program"],
        ["`description`", "The label you gave the symbol"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `done: true`. The loop then never stops.",
        "Returning the same iterator object each time when the loop should start fresh.",
        "Comparing two symbols made from the same text. They are never equal.",
        "Expecting a symbol key to show in `JSON.stringify` or `Object.keys`. It does not.",
      ],
    },
    { note: "Iterable means \"can give me an iterator\". Iterator means \"can give me the next item\"." },
  ],
  code: `const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let n = this.from;
    return {
      next() {
        if (n > 0) return { value: n--, done: false };
        return { value: undefined, done: true };
      },
    };
  },
};

for (const n of countdown) console.log(n);
console.log([...countdown]);`,
  quiz: [
    ask("What makes an object iterable?", ["A `length` property", "A `Symbol.iterator` method", "A `loop()` method"], 1, "That method returns the iterator."),
    ask("What does `next()` return?", ["The next item only", "`{ value, done }`", "A promise"], 1, "`done: true` ends the loop."),
    ask("What is `Symbol(\"a\") === Symbol(\"a\")`?", ["`true`", "`false`", "An error"], 1, "Every symbol is unique."),
    ask("Does `Object.keys` list a symbol key?", ["Yes", "No", "Only in a loop"], 1, "Symbol keys are kept out of the usual lists."),
    ask("What is an easy way to write an iterator?", ["A generator", "A `while` loop", "A template string"], 0, "A generator object is already an iterator."),
  ],
};

export default lesson;
