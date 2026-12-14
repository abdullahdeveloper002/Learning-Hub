import { ask } from "@/content/ask";

const lesson = {
  id: "recursion",
  title: "Recursion",
  minutes: 8,
  body: [
    { definition: "Recursion is when a function calls itself to solve a smaller version of the same problem." },
    "A recursive function calls itself on a smaller problem. It needs a base case that stops it.",
    "Without a base case it calls itself until the program runs out of stack space.",
    "The part that calls the function again is the recursive case. Each call has its own variables and waits on the call stack until the calls inside it return.",

    { heading: "How it works" },
    "For `factorial(3)`, which means `3 × 2 × 1`:",
    {
      list: [
        "`factorial(3)` needs `factorial(2)`, so it waits.",
        "`factorial(2)` needs `factorial(1)`, so it waits too.",
        "`factorial(1)` is the base case. It returns 1.",
        "`factorial(2)` now returns `2 × 1`, which is 2.",
        "`factorial(3)` returns `3 × 2`, which is 6.",
      ],
    },

    { cells: ["f(1)", "f(2)", "f(3)"], vertical: true, under: ["runs", "waits", "waits"], labels: { 0: "top" }, mark: [0], caption: "The call stack at the deepest point of `factorial(3)`." },

    {
      steps: {
        lanes: ["Call stack"],
        stack: true,
        frames: [
          { cells: ["f(3)"], mark: ["f(3)"], note: "factorial(3) starts. It needs factorial(2), so it waits." },
          { cells: ["f(3)", "f(2)"], mark: ["f(2)"], note: "factorial(2) starts. It needs factorial(1), so it waits too." },
          { cells: ["f(3)", "f(2)", "f(1)"], mark: ["f(1)"], note: "factorial(1) is the base case. It does not call itself. It can return 1 right away." },
          { cells: ["f(3)", "f(2)"], mark: ["f(2)"], note: "f(1) returns 1 and leaves the stack." },
          { cells: ["f(3)"], mark: ["f(3)"], note: "f(2) returns 2 × 1 = 2 and leaves the stack." },
          { cells: [], note: "f(3) returns 3 × 2 = 6. The stack is empty and the answer is 6." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `function solve(problem) {
  if (isSmall(problem)) {
    return simpleAnswer;                     // base case
  }
  const part = solve(smaller(problem));      // recursive case
  return combine(problem, part);
}` },
    {
      table: [
        ["Part", "What it means"],
        ["The base case", "An input small enough to answer directly"],
        ["The recursive call", "Asks the same question about a smaller input"],
        ["The combine step", "Builds the full answer from the smaller one"],
      ],
    },

    { heading: "When to use recursion" },
    {
      list: [
        "Data that contains itself, such as folders, trees and nested arrays.",
        "Divide and conquer, such as merge sort.",
        "Trying choices one after another, as in backtracking.",
        "For simple counting, a loop is usually clearer.",
      ],
    },

    { heading: "Examples" },
    "The base case ends the countdown.",
    {
      code: `function countdown(n) {
  if (n === 0) {
    console.log("Go!");
    return;
  }
  console.log(n);
  countdown(n - 1);
}

countdown(3);`,
      output: "3\n2\n1\nGo!",
    },
    "Reversing text: reverse everything after the first letter, then add the first letter at the end.",
    {
      code: `function reverse(text) {
  if (text.length <= 1) return text;
  return reverse(text.slice(1)) + text[0];
}

console.log(reverse("code"));`,
      output: "edoc",
    },
    "Code after the recursive call runs on the way back, in reverse order.",
    {
      code: `function walk(n) {
  if (n === 0) return;
  console.log("down", n);
  walk(n - 1);
  console.log("back", n);
}

walk(2);`,
      output: "down 2\ndown 1\nback 1\nback 2",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Function", "Time", "Call stack space"],
        ["`factorial(n)`", "`O(n)`", "`O(n)`"],
        ["`deepSum` with `n` items and `d` levels of nesting", "`O(n)`", "`O(d)`"],
        ["Halving the input in each call", "`O(log n)`", "`O(log n)`"],
        ["Simple Fibonacci, two calls each time", "`O(2^n)`", "`O(n)`"],
      ],
    },
    "The halving row assumes constant work in each call. The `O(2^n)` for Fibonacci is an upper limit.",

    { heading: "Common mistakes" },
    {
      list: [
        "Having no base case, or one that is never reached.",
        "Calling the function with the same input again, so the problem does not shrink.",
        "Forgetting `return` before the recursive call, so the result is `undefined`.",
        "Recursing tens of thousands of levels deep. JavaScript can run out of stack, so use a loop.",
      ],
    },
    { note: "Trust the recursive call: assume it solves the smaller problem, then ask what is left to do." },
  ],
  code: `function factorial(n) {
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1);
}

// Add up every number, however deeply nested
function deepSum(items) {
  return items.reduce(
    (total, item) => total + (Array.isArray(item) ? deepSum(item) : item),
    0
  );
}

console.log(factorial(5));
console.log(deepSum([1, [2, [3, 4]], 5]));`,
  quiz: [
    ask("What stops recursion?", ["A base case", "A loop", "A comment"], 0, "It returns without calling again."),
    ask("What is `factorial(3)`?", ["`3`", "`6`", "`9`"], 1, "3 × 2 × 1."),
    ask("In Chrome and Node.js, which error appears when recursion goes too deep?", ["`TypeError`", "`SyntaxError`", "`RangeError`"], 2, "The message says the maximum call stack size was exceeded."),
    ask("In `factorial`, which line is the recursive case?", ["`return n * factorial(n - 1);`", "`if (n <= 1) return 1;`", "`console.log(factorial(5));`"], 0, "It calls the function again with a smaller number."),
  ],
};

export default lesson;
