import { ask } from "@/content/ask";

const lesson = {
  id: "sliding-window",
  title: "Sliding window",
  minutes: 8,
  body: [
    { definition: "A sliding window is a run of neighbouring items that moves along an array or string, updating its result instead of recalculating it." },
    "A sliding window looks at a run of neighbouring items. Instead of adding the whole run again, add the new item and remove the old one.",
    "For a window of size `k`, this turns an `O(n × k)` solution into `O(n)`.",
    "A fixed window always has the same size. A flexible window grows and shrinks to keep a rule true, such as no repeated letters.",

    { cells: [2, 1, 5, 1, 3, 2], mark: [0, 1, 2], braces: [[0, 2, "window of 3: sum 8"]], caption: "A window of size 3 over `[2, 1, 5, 1, 3, 2]`. The first sum is worked out once: 2 + 1 + 5 = 8." },
    { cells: [2, 1, 5, 1, 3, 2], mark: [1, 2, 3], labels: { 0: "leaves", 3: "enters" }, braces: [[1, 3, "sum 8 - 2 + 1 = 7"]], caption: "The window moves one step. The 2 leaves and the 1 enters, so there is no need to add all three items again." },

    { heading: "How it works" },
    {
      list: [
        "Work out the result for the first window, for example the sum of the first `k` items.",
        "Move the window one step to the right.",
        "Add the item that has just entered.",
        "Remove the item that has just left.",
        "Compare the result with the best so far, then repeat until the end.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [2, 1, 5, 7, 3, 4], mark: [2, 1, 5], labels: { start: 0, end: 2 }, note: "The first window of 3 is 2, 1, 5. Add them once: the sum is 8." },
          { cells: [2, 1, 5, 7, 3, 4], mark: [1, 5, 7], labels: { start: 1, end: 3 }, note: "The window moves right. 7 enters and 2 leaves: 8 + 7 - 2 = 13. That is the best so far." },
          { cells: [2, 1, 5, 7, 3, 4], mark: [5, 7, 3], labels: { start: 2, end: 4 }, note: "The window moves right. 3 enters and 1 leaves: 13 + 3 - 1 = 15. That is the best so far." },
          { cells: [2, 1, 5, 7, 3, 4], mark: [7, 3, 4], labels: { start: 3, end: 5 }, note: "The window moves right. 4 enters and 5 leaves: 15 + 4 - 5 = 14." },
          { cells: [2, 1, 5, 7, 3, 4], mark: [5, 7, 3], labels: { start: 2, end: 4 }, note: "The best window is 5, 7, 3, with a sum of 15. No window was added up again from scratch." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `// Fixed size k
for (let right = 0; right < list.length; right++) {
  add(list[right]);
  if (right >= k) remove(list[right - k]);
  if (right >= k - 1) useWindow();
}

// Flexible size
let left = 0;
for (let right = 0; right < list.length; right++) {
  add(list[right]);
  while (windowBreaksRule()) remove(list[left++]);
  useWindow();
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`right`", "The end of the window. It moves one step each time"],
        ["`left`", "The start of the window"],
        ["`add` and `remove`", "Update the sum, count or set for one item"],
        ["`useWindow`", "Compare the current window with the best answer"],
      ],
    },

    { heading: "When to use a sliding window" },
    {
      list: [
        "The question is about items that are next to each other.",
        "You need the largest, smallest, longest or shortest such run.",
        "Examples are moving averages and the longest part of a string with no repeated letter.",
      ],
    },

    { heading: "Examples" },
    "A moving average takes the average of every group of 3 neighbouring days.",
    {
      code: `const temps = [10, 20, 30, 40, 50];
const averages = [];
let sum = 0;

for (let i = 0; i < temps.length; i++) {
  sum += temps[i];
  if (i >= 3) sum -= temps[i - 3];
  if (i >= 2) averages.push(sum / 3);
}

console.log(averages);`,
      output: "[20,30,40]",
    },
    "A flexible window finds the longest part of a word with no repeated letter.",
    {
      code: `function longestUnique(text) {
  const inWindow = new Set();
  let left = 0;
  let best = 0;

  for (let right = 0; right < text.length; right++) {
    while (inWindow.has(text[right])) inWindow.delete(text[left++]);
    inWindow.add(text[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(longestUnique("abcabcbb"));`,
      output: "3",
    },
    "This finds the longest run whose sum is at most 5. It works because no number is negative.",
    {
      code: `const list = [3, 1, 2, 1, 1, 4];
let left = 0;
let sum = 0;
let best = 0;

for (let right = 0; right < list.length; right++) {
  sum += list[right];
  while (sum > 5) sum -= list[left++];
  best = Math.max(best, right - left + 1);
}

console.log(best);`,
      output: "4",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Method", "Time", "Extra space"],
        ["Add up each window again", "`O(n × k)`", "`O(1)`"],
        ["Fixed window with a running sum", "`O(n)`", "`O(1)`"],
        ["Flexible window with a running sum", "`O(n)`", "`O(1)`"],
        ["Flexible window with a `Set`", "`O(n)` on average", "Up to the window size"],
      ],
    },
    "A flexible window has a `while` loop inside a `for` loop, but it is still `O(n)`. Each item enters the window once and leaves at most once.",

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting to remove the item that leaves the window.",
        "Using a flexible sum window when the list has negative numbers. Shrinking may not make the sum smaller.",
        "Forgetting the case where the list is shorter than `k`.",
        "Using a window when the chosen items do not need to be neighbours.",
      ],
    },
    { note: "Look for the words consecutive, substring or subarray. They often point to a sliding window." },
  ],
  code: `function maxSum(list, k) {
  let window = 0;
  for (let i = 0; i < k; i++) window += list[i];
  let best = window;

  for (let i = k; i < list.length; i++) {
    window += list[i] - list[i - k];
    best = Math.max(best, window);
  }
  return best;
}

console.log(maxSum([2, 1, 5, 1, 3, 2], 3));`,
  quiz: [
    ask("When the window slides, you...", ["add one item and remove one", "add every item again"], 0, "That is what saves time."),
    ask("Which problem suits it?", ["Largest sum of 3 neighbours", "Sorting a list"], 0, "The items must be next to each other."),
    ask("In a window of size `k`, which item leaves when `list[i]` enters?", ["`list[i - 1]`", "`list[0]`", "`list[i - k]`"], 2, "The window then covers indexes `i - k + 1` to `i`."),
    ask("Why is a flexible window `O(n)` even with a `while` inside a `for`?", ["Each item is added once and removed at most once", "The `while` never runs", "The list must be sorted"], 0, "So there are at most about `2n` steps in total."),
  ],
};

export default lesson;
