import { ask } from "@/content/ask";

const lesson = {
  id: "interview-patterns",
  title: "Choosing the right technique",
  minutes: 11,
  body: [
    { definition: "A pattern is a known way to solve a family of problems. Learning to spot the clues in a problem tells you which pattern to try first." },
    "You have now met many tools: arrays, hash maps, trees, graphs, sorting, recursion and more. The hard part in a real problem is not writing the code. It is choosing the tool.",
    "Most problems give clues. Words such as 'sorted', 'longest', 'shortest', 'all combinations' or 'how many ways' point towards a pattern. This lesson is a map of those clues.",

    {
      flow: [["Read", "what is the input and the goal?"], ["Find the clue", "sorted? graph? choices?"], ["Pick a pattern", "from the table below"], ["Check the cost", "time and space"], ["Test", "small and edge cases"]],
      caption: "A calm way to approach any problem.",
    },

    { heading: "How it works" },
    "Ask three questions, in this order.",
    {
      list: [
        "What is the shape of the data? A sorted array, a string, a tree, a graph, or a set of choices?",
        "What is being asked? A pair, a longest part, a count, a shortest path, or every answer?",
        "How big can the input be? Up to about 1,000 items allows `O(n²)`. Up to a million needs `O(n log n)` or better.",
      ],
    },
    {
      table: [
        ["Clue in the problem", "Try this pattern", "Usual cost"],
        ["Sorted array, a pair or a triple", "Two pointers", "`O(n)`"],
        ["Longest or shortest part of an array or string", "Sliding window", "`O(n)`"],
        ["Many range sums", "Prefix sums", "`O(n)` to build, `O(1)` to ask"],
        ["Find an item in sorted data, or a limit that can be tested", "Binary search", "`O(log n)`"],
        ["Have I seen this before? Count things", "Hash map or set", "`O(n)`"],
        ["Fewest steps in a maze or an unweighted graph", "BFS", "`O(V + E)`"],
        ["Explore everything, connected parts, paths", "DFS", "`O(V + E)`"],
        ["Cheapest path with weights", "Dijkstra, or Bellman-Ford with negatives", "`O((V + E) log V)`"],
        ["Tasks that depend on other tasks", "Topological sort", "`O(V + E)`"],
        ["Smallest or largest, again and again", "Heap", "`O(log n)` per step"],
        ["Same smaller problem repeats, best or count of ways", "Dynamic programming", "Often `O(n²)` or less"],
        ["Take the best choice now, and a proof says it is safe", "Greedy", "Often `O(n log n)`"],
        ["Every combination, subset or arrangement", "Backtracking", "Grows fast, like `O(2ⁿ)`"],
        ["Groups that merge, are these connected?", "Union-Find", "Almost `O(1)`"],
        ["Words with the same prefix", "Trie", "`O(length)`"],
      ],
    },
    {
      compare: [
        { title: "Guessing", tone: "bad", lines: ["Start typing code at once", "Try a nested loop and hope", "Find out it is too slow at the end"] },
        { title: "Reading the clues", tone: "good", lines: ["Say the input and the goal out loud", "Match a clue to a pattern", "Check the cost before you code"] },
      ],
      caption: "The same problem, two habits.",
    },

    { heading: "Syntax" },
    "There is no fixed code for this lesson. Use a short checklist before you write anything.",
    { syntax: `// 1. Input and output, with one tiny example
// 2. The brute force idea, and its cost
// 3. The clue that points to a better pattern
// 4. The better idea, and its cost
// 5. Code it, then test: empty, one item, repeats` },
    {
      table: [
        ["Step", "What it means"],
        ["Brute force", "The simplest correct way. It is your starting point and your test of the answer"],
        ["Clue", "The detail that lets you skip work, such as 'sorted'"],
        ["Better idea", "A pattern from the table that removes the repeated work"],
        ["Test", "Try the smallest and strangest inputs first"],
      ],
    },

    { heading: "When to use each pattern" },
    "Four quick matches, each one a real clue you will meet again.",
    {
      list: [
        "'The array is sorted and I need two numbers with a sum.' Two pointers, one at each end.",
        "'Find the longest part with no repeated letters.' A sliding window that grows and shrinks.",
        "'What is the fewest moves?' Breadth-first search, because it finds the closest first.",
        "'How many ways can I reach step `n`?' Dynamic programming, because each answer is built from smaller answers.",
      ],
    },

    { heading: "Examples" },
    "Sorted array, find a pair with a given sum. Two pointers walk in from the ends.",
    {
      code: `function pairSum(sorted, target) {
  let left = 0;
  let right = sorted.length - 1;
  while (left < right) {
    const sum = sorted[left] + sorted[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return null;
}

console.log(pairSum([1, 3, 4, 6, 9], 10));`,
      output: `[0,4]`,
    },
    "Longest part without a repeated letter. A window with a map of the last place of each letter.",
    {
      code: `function longestUnique(text) {
  const lastSeen = new Map();
  let start = 0;
  let best = 0;
  for (let end = 0; end < text.length; end++) {
    const letter = text[end];
    if (lastSeen.has(letter) && lastSeen.get(letter) >= start) {
      start = lastSeen.get(letter) + 1;
    }
    lastSeen.set(letter, end);
    best = Math.max(best, end - start + 1);
  }
  return best;
}

console.log(longestUnique("abcabcbb"));`,
      output: `3`,
    },
    "Fewest steps in a graph. A queue explores the nearest nodes first.",
    {
      code: `function fewestSteps(graph, start, goal) {
  const queue = [[start, 0]];
  const seen = new Set([start]);
  while (queue.length) {
    const [node, steps] = queue.shift();
    if (node === goal) return steps;
    for (const next of graph[node]) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push([next, steps + 1]);
      }
    }
  }
  return -1;
}

const graph = { A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] };
console.log(fewestSteps(graph, "A", "E"));`,
      output: `3`,
    },
    "Count the ways to climb `n` stairs, one or two at a time. Each answer is the sum of the two before it.",
    {
      code: `function ways(n) {
  const table = [1, 1];
  for (let i = 2; i <= n; i++) table[i] = table[i - 1] + table[i - 2];
  return table[n];
}

console.log(ways(5));`,
      output: `8`,
    },

    { heading: "Time and space complexity" },
    "Always say the cost of your idea, and compare it with the brute force. The size of the input tells you how fast you need to be.",
    {
      bars: [["O(log n)", 10], ["O(n)", 1000], ["O(n log n)", 10000], ["O(n²)", 1000000]],
      unit: "steps",
      caption: "Steps for an input of 1,000 items. Squaring a big input is the usual reason a solution is too slow.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Coding before you understand the problem. Work one small example by hand first.",
        "Forcing a pattern that does not fit, such as a greedy rule with no reason to trust it.",
        "Ignoring the size of the input, so a correct solution is still too slow.",
        "Forgetting edge cases: an empty input, one item, repeated values, negative numbers.",
        "Memorising code instead of the clue. The clue is what helps you with a new problem.",
      ],
    },
    { note: "The main idea is: name the clue first, then the pattern, then write the code." },
  ],
  code: `// the same question, solved by brute force and by a pattern
const sorted = [1, 3, 4, 6, 9];
const target = 10;

// brute force: every pair, O(n²)
let steps = 0;
for (let i = 0; i < sorted.length; i++) {
  for (let j = i + 1; j < sorted.length; j++) {
    steps++;
    if (sorted[i] + sorted[j] === target) console.log("brute force found", i, j);
  }
}
console.log("brute force steps:", steps);

// two pointers: O(n)
let left = 0;
let right = sorted.length - 1;
let moves = 0;
while (left < right) {
  moves++;
  const sum = sorted[left] + sorted[right];
  if (sum === target) { console.log("two pointers found", left, right); break; }
  if (sum < target) left++;
  else right--;
}
console.log("two pointer steps:", moves);`,
  quiz: [
    ask("The array is sorted and you need two numbers that add to a target. Which pattern fits?", ["Two pointers", "Backtracking", "Union-Find"], 0, "Sorted order lets one pointer move at each end."),
    ask("Which pattern finds the fewest steps in an unweighted graph?", ["BFS", "DFS", "Heap sort"], 0, "It explores the nearest nodes first."),
    ask("A problem asks for every possible subset. Which pattern fits?", ["Backtracking", "Binary search", "Prefix sums"], 0, "You build each answer step by step and undo choices."),
    ask("Why look at the input size before you choose?", ["It tells you how fast the solution must be", "It tells you the language", "It decides the variable names"], 0, "A million items is too many for `O(n²)`."),
    ask("What should you do first, before any clever idea?", ["Work a small example and think of a brute force", "Write the shortest code", "Use a heap"], 0, "A brute force gives you a correct baseline."),
  ],
};

export default lesson;
