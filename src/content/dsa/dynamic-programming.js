import { ask } from "@/content/ask";

const lesson = {
  id: "dynamic-programming",
  title: "Dynamic programming",
  minutes: 9,
  body: [
    { definition: "Dynamic programming is a method that breaks a problem into smaller overlapping problems, solves each one once and reuses the saved answers." },
    "Dynamic programming solves a big problem by saving the answers to smaller ones, so each is worked out once.",
    "Use it when the same smaller problem comes up again and again, and the big answer can be built from the small answers.",
    "There are two styles. Memoization starts from the big problem, uses recursion and remembers results. Tabulation starts from the smallest problem and fills a table upwards.",

    { tree: ["fib(4)", ["fib(3)", ["fib(2)", "fib(1)", "fib(0)"], "fib(1)"], ["fib(2)", "fib(1)", "fib(0)"]], mark: ["fib(2)"], caption: "Plain recursion for `fib(4)`. `fib(2)` is worked out twice, and the repeats grow fast for bigger numbers. Saving each answer removes them." },
    { cells: [0, 1, 2, 1, 1, 2, 2], mark: [3, 6], labels: { 3: "best[3]", 6: "best[6]" }, under: [0, 1, 2, 3, 4, 5, 6], caption: "The fewest coins for each amount from 0 to 6 with coins 1, 3 and 4. Each cell is built from a smaller one, for example `best[6] = best[3] + 1 = 2`." },

    { heading: "How to solve a problem" },
    {
      list: [
        "Say in words what one small answer means, such as the number of ways to reach step `i`.",
        "Find how it depends on smaller answers.",
        "Write down the base cases.",
        "Save each answer in a `Map` or an array.",
        "Check the saved answers before calculating again, or fill the table from small to large.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: ["0:0", "1:?", "2:?", "3:?", "4:?", "5:?", "6:?"], mark: ["0:0"], note: "The fewest coins for each amount, with coins 1, 3 and 4. Each box is amount:answer. 0 needs 0 coins." },
          { cells: ["0:0", "1:1", "2:?", "3:?", "4:?", "5:?", "6:?"], mark: ["1:1", "0:0"], note: "Amount 1: coin 1: 0 + 1 = 1. The best is 1." },
          { cells: ["0:0", "1:1", "2:2", "3:?", "4:?", "5:?", "6:?"], mark: ["2:2", "1:1"], note: "Amount 2: coin 1: 1 + 1 = 2. The best is 2." },
          { cells: ["0:0", "1:1", "2:2", "3:1", "4:?", "5:?", "6:?"], mark: ["3:1", "0:0"], note: "Amount 3: coin 1: 2 + 1 = 3; coin 3: 0 + 1 = 1. The best is 1." },
          { cells: ["0:0", "1:1", "2:2", "3:1", "4:1", "5:?", "6:?"], mark: ["4:1", "0:0"], note: "Amount 4: coin 1: 1 + 1 = 2; coin 3: 1 + 1 = 2; coin 4: 0 + 1 = 1. The best is 1." },
          { cells: ["0:0", "1:1", "2:2", "3:1", "4:1", "5:2", "6:?"], mark: ["5:2", "4:1"], note: "Amount 5: coin 1: 1 + 1 = 2; coin 3: 2 + 1 = 3; coin 4: 1 + 1 = 2. The best is 2." },
          { cells: ["0:0", "1:1", "2:2", "3:1", "4:1", "5:2", "6:2"], mark: ["6:2", "3:1"], note: "Amount 6: coin 1: 2 + 1 = 3; coin 3: 1 + 1 = 2; coin 4: 2 + 1 = 3. The best is 2." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `// Memoization (top-down)
function solve(n, memo = new Map()) {
  if (n <= 1) return 1;
  if (memo.has(n)) return memo.get(n);
  const answer = solve(n - 1, memo) + solve(n - 2, memo);
  memo.set(n, answer);
  return answer;
}

// Tabulation (bottom-up)
const table = [1, 1];
for (let i = 2; i <= n; i++) table[i] = table[i - 1] + table[i - 2];` },
    {
      table: [
        ["Part", "What it means"],
        ["`memo`", "Saved answers, looked up by the input"],
        ["`n <= 1`", "The base case"],
        ["`table[i]`", "The answer for size `i`"],
        ["`table[i - 1] + table[i - 2]`", "How an answer is built from smaller ones"],
      ],
    },

    { heading: "When to use dynamic programming" },
    {
      list: [
        "Counting the ways to do something.",
        "Finding the smallest, largest or longest result over many choices.",
        "A plain recursive solution calls itself with the same input again and again.",
      ],
    },

    { heading: "Examples" },
    "Fibonacci numbers need only the last two answers, so no whole table is kept.",
    {
      code: `function fib(n) {
  let previous = 0;
  let current = 1;
  for (let i = 0; i < n; i++) {
    [previous, current] = [current, previous + current];
  }
  return previous;
}

console.log(fib(10));
console.log(fib(50));`,
      output: "55\n12586269025",
    },
    "For the fewest coins, the answer for an amount builds on the answers for smaller amounts.",
    {
      code: `function fewestCoins(amount, coins) {
  const best = [0];
  for (let a = 1; a <= amount; a++) {
    best[a] = Infinity;
    for (const coin of coins) {
      if (coin <= a) best[a] = Math.min(best[a], best[a - coin] + 1);
    }
  }
  return best[amount] === Infinity ? -1 : best[amount];
}

console.log(fewestCoins(6, [1, 3, 4]));
console.log(fewestCoins(10, [1, 3, 4]));`,
      output: "2\n3",
    },
    "Counting the calls shows how much work a memo saves.",
    {
      code: `let calls = 0;
function slow(n) {
  calls++;
  return n <= 1 ? n : slow(n - 1) + slow(n - 2);
}
slow(20);
const slowCalls = calls;

calls = 0;
const memo = new Map();
function fast(n) {
  calls++;
  if (n <= 1) return n;
  if (!memo.has(n)) memo.set(n, fast(n - 1) + fast(n - 2));
  return memo.get(n);
}
fast(20);

console.log(slowCalls, calls);`,
      output: "21891 39",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Solution", "Time", "Extra space"],
        ["Climbing stairs, plain recursion", "`O(2^n)`", "`O(n)`"],
        ["Climbing stairs, with a memo", "`O(n)`", "`O(n)`"],
        ["Bottom-up, keeping two values", "`O(n)`", "`O(1)`"],
        ["Fewest coins, `c` coin types", "`O(amount × c)`", "`O(amount)`"],
      ],
    },
    "As a rule, the time is the number of different small problems multiplied by the work for each one. These figures treat adding two numbers as one step.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using a memo key that leaves out something the answer depends on.",
        "Calculating an answer but forgetting to save it.",
        "Filling a table in an order where the needed answers are not ready yet.",
        "Reusing a saved memo after the other inputs, such as the coins, have changed.",
      ],
    },
    { note: "First write the plain recursive solution. When it works, add a memo." },
  ],
  code: `const memo = new Map();

function climb(steps) {
  if (steps <= 1) return 1;
  if (memo.has(steps)) return memo.get(steps);
  const ways = climb(steps - 1) + climb(steps - 2);
  memo.set(steps, ways);
  return ways;
}

console.log("ways to climb 5 steps:", climb(5));
console.log("ways to climb 40 steps:", climb(40));`,
  quiz: [
    ask("What is saving results called here?", ["Memoization", "Sorting"], 0, "The memo holds past answers."),
    ask("When does it help most?", ["Smaller problems repeat", "Every input is different"], 0, "Without repeats there is nothing to reuse."),
    ask("Which style fills a table from the smallest problem upwards?", ["Memoization", "Tabulation (bottom-up)", "Backtracking"], 1, "Each entry uses entries that are already filled."),
    ask("What does memoization trade?", ["It uses more memory to save time", "It uses more time to save memory", "It gives up accuracy for speed"], 0, "Saved answers take space but avoid repeated work."),
  ],
};

export default lesson;
