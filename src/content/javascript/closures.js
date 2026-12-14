import { ask } from "@/content/ask";

const lesson = {
  id: "closures",
  title: "Closures",
  minutes: 6,
  body: [
    { definition: "A closure is a function together with the variables that were around it when it was created. The function can still use them later." },
    "A closure is a function that remembers the variables around it, even after the outer function has finished.",
    "It is a simple way to keep data private.",

    {
      layers: ["makeCounter() scope: count = 0", "returned function: can still read count"],
      caption: "The inner function keeps its outer scope alive, even after `makeCounter()` has finished.",
    },
    "Follow this program. The important moment is when `makeCounter()` ends but `count` stays.",
    {
      code: `function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}

const next = makeCounter();
console.log(next());
console.log(next());`,
      output: "1\n2",
    },
    {
      steps: {
        lanes: ["Call stack", "Memory"],
        stack: true,
        frames: [
          { lanes: [["makeCounter()"], []], mark: ["makeCounter()"], note: "`makeCounter()` is called. It goes on the call stack." },
          { lanes: [["makeCounter()"], ["count = 0"]], mark: ["count = 0"], note: "It makes a variable, `count`, and sets it to 0." },
          { lanes: [["makeCounter()"], ["count = 0", "inner function"]], mark: ["inner function"], note: "It creates the inner function. The inner function can see `count`." },
          { lanes: [[], ["count = 0", "inner function"]], mark: ["count = 0"], note: "`makeCounter()` returns the inner function and leaves the stack. `count` is not thrown away, because the inner function still needs it. This is a closure." },
          { lanes: [["next()"], ["count = 0", "inner function"]], mark: ["next()"], note: "`next()` runs the inner function. It goes on the call stack and finds `count` in memory." },
          { lanes: [["next()"], ["count = 1", "inner function"]], mark: ["count = 1"], note: "It adds 1, so `count` is now 1, and returns it." },
          { lanes: [[], ["count = 1", "inner function"]], note: "`next()` is finished and leaves the stack. `count` stays at 1." },
          { lanes: [["next()"], ["count = 2", "inner function"]], mark: ["count = 2"], note: "The second `next()` starts from 1, not from 0, because `makeCounter()` did not run again. `count` becomes 2." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "function outer() {\n  let remembered = value;\n\n  return function inner() {\n    // can read and change remembered\n  };\n}\n\nconst fn = outer();\nfn();" },
    {
      table: [
        ["Part", "What it means"],
        ["`outer`", "A function that creates the variable"],
        ["`remembered`", "A variable that stays alive for `inner`"],
        ["`inner`", "The function that uses it. This is the closure"],
        ["`const fn = outer()`", "Runs `outer` once and keeps `inner`"],
        ["`fn()`", "Runs `inner`, which still sees the variable"],
      ],
    },

    { heading: "When to use closures" },
    {
      list: [
        "To keep a value, such as a counter, that other code cannot change directly.",
        "To make several similar functions with different settings.",
        "In event handlers and timers that need data from earlier.",
      ],
    },

    { heading: "Examples" },
    "One function can build many others. Each one remembers its own value.",
    {
      code: `function multiplyBy(factor) {
  return (n) => n * factor;
}

const double = multiplyBy(2);
const triple = multiplyBy(3);
console.log(double(5), triple(5));`,
      output: "10 15",
    },
    "The variable stays private. Only the returned methods can reach it.",
    {
      code: `function createWallet() {
  let money = 0;
  return {
    add(amount) {
      money += amount;
    },
    check() {
      return money;
    },
  };
}

const wallet = createWallet();
wallet.add(20);
console.log(wallet.check());
console.log(wallet.money);`,
      output: "20\nundefined",
    },
    "A closure keeps the variable itself, not a copy of its value, so it sees later changes.",
    {
      code: `let word = "old";
const read = () => word;
word = "new";
console.log(read());`,
      output: "new",
    },

    { heading: "Where you meet closures" },
    {
      table: [
        ["Pattern", "What is remembered"],
        ["A function that returns a function", "The outer parameters and variables"],
        ["An object with methods made inside a function", "Private data shared by the methods"],
        ["`setTimeout(() => ..., 1000)`", "Variables needed when the timer fires"],
        ["`addEventListener(\"click\", () => ...)`", "Variables needed at each click"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting two closures to share data when each came from a separate call.",
        "Creating functions in a `for` loop with `var`. They all see the same, final value. Use `let`.",
        "Calling the outer function every time, which starts again with a new variable.",
      ],
    },
    { note: "You do not need special syntax. Every function that uses a variable from outside itself is a closure." },
  ],
  code: `function createCounter() {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
}

const a = createCounter();
const b = createCounter();
console.log(a(), a(), a());
console.log(b());`,
  quiz: [
    ask("Why does `a()` keep counting?", ["It remembers its own `count`", "`count` is a global"], 0, "Each closure keeps its variables."),
    ask("Do `a` and `b` share `count`?", ["Yes", "No"], 1, "Each call of `createCounter` makes a new one."),
    ask("After `const double = multiplyBy(2)`, what is `double(4)`?", ["`2`", "`6`", "`8`"], 2, "`double` remembers that `factor` is `2`."),
    ask("Can outside code read a `let` variable kept by a closure?", ["Yes, with a dot", "Only through functions that expose it", "Yes, it is global"], 1, "The variable is not a property of anything you can reach."),
  ],
};

export default lesson;
