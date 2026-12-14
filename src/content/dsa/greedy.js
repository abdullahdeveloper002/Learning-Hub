import { ask } from "@/content/ask";

const lesson = {
  id: "greedy",
  title: "Greedy algorithms",
  minutes: 8,
  body: [
    { definition: "A greedy algorithm builds an answer by always taking the choice that looks best right now, without changing earlier choices." },
    "A greedy algorithm takes the best choice available right now and never goes back.",
    "It is fast and simple, but only correct for some problems.",
    "It works when the best choice now can always be part of a best final answer. To trust a greedy rule you need a reason why that is true, not only a few good tests.",

    { cells: ["1-4", "3-5", "0-6", "5-7", "8-9", "5-9"], mark: [0, 3, 4], under: ["take", "skip", "skip", "take", "take", "skip"], caption: "Meetings sorted by end time. Take a meeting only if it starts after the last one taken has ended. Three meetings fit." },
    { compare: [{ title: "Greedy: biggest coin first", tone: "bad", lines: ["Coins 4, 3 and 1, amount 6", "4 + 1 + 1 = 3 coins"] }, { title: "Best answer", tone: "good", lines: ["Coins 4, 3 and 1, amount 6", "3 + 3 = 2 coins"] }], caption: "Greedy is not always right. Here the best choice now leads to a worse final answer." },

    { heading: "How it works" },
    {
      list: [
        "Decide what best means, such as the largest coin or the meeting that ends first.",
        "Often, sort the items by that rule.",
        "Go through them one by one.",
        "Take an item if it still fits with what you already have.",
        "Never remove an item you took.",
      ],
    },

    {
      steps: {
        lanes: ["Left to look at", "Taken", "Skipped"],
        frames: [
          { lanes: [["1-4", "3-5", "0-6", "5-7", "8-9", "5-9"], [], []], note: "Meetings sorted by end time. The rule: take a meeting if it starts after the last taken one has ended." },
          { lanes: [["3-5", "0-6", "5-7", "8-9", "5-9"], ["1-4"], []], mark: ["1-4"], note: "1-4 is the first, so take it. The last end is now 4." },
          { lanes: [["0-6", "5-7", "8-9", "5-9"], ["1-4"], ["3-5"]], mark: ["3-5"], note: "3-5 starts at 3, before the last end, 4. Skip it." },
          { lanes: [["5-7", "8-9", "5-9"], ["1-4"], ["3-5", "0-6"]], mark: ["0-6"], note: "0-6 starts at 0, before the last end, 4. Skip it." },
          { lanes: [["8-9", "5-9"], ["1-4", "5-7"], ["3-5", "0-6"]], mark: ["5-7"], note: "5-7 starts at 5, which is not before the end 4, so take it. The last end is now 7." },
          { lanes: [["5-9"], ["1-4", "5-7", "8-9"], ["3-5", "0-6"]], mark: ["8-9"], note: "8-9 starts at 8, which is not before the end 7, so take it. The last end is now 9." },
          { lanes: [[], ["1-4", "5-7", "8-9"], ["3-5", "0-6", "5-9"]], mark: ["5-9"], note: "5-9 starts at 5, before the last end, 9. Skip it." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `items.sort(byBestFirst);

const chosen = [];
for (const item of items) {
  if (fits(item, chosen)) chosen.push(item);
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`byBestFirst`", "A compare function that puts the best choices first"],
        ["`fits`", "Checks that the item breaks no rule"],
        ["`chosen`", "The answer. Items are only added to it"],
      ],
    },

    { heading: "When to use a greedy algorithm" },
    {
      list: [
        "Booking as many meetings as possible in one room.",
        "Making change with coin sets where greedy is known to work, such as 1, 5, 10 and 25.",
        "Dijkstra's shortest path algorithm, when no weight is negative.",
        "Huffman coding, which is used to compress data.",
      ],
    },

    { heading: "Examples" },
    "To fit the most meetings in one room, always take the one that ends first. Each pair is a start and an end time.",
    {
      code: `const meetings = [[1, 4], [3, 5], [0, 6], [5, 7], [8, 9], [5, 9]];
meetings.sort((a, b) => a[1] - b[1]);

const chosen = [];
let freeAt = 0;
for (const [start, end] of meetings) {
  if (start >= freeAt) {
    chosen.push([start, end]);
    freeAt = end;
  }
}

console.log(chosen);`,
      output: "[[1,4],[5,7],[8,9]]",
    },
    "Greedy can fail. For coins 4, 3 and 1 it uses three coins, although two are enough.",
    {
      code: `const used = [];
let amount = 6;

for (const coin of [4, 3, 1]) {
  while (amount >= coin) {
    amount -= coin;
    used.push(coin);
  }
}

console.log(used);`,
      output: "[4,1,1]",
    },
    "When items can be cut into parts, take the most valuable per kilo first.",
    {
      code: `const items = [
  { value: 60, kg: 10 },
  { value: 100, kg: 20 },
  { value: 120, kg: 30 },
];
items.sort((a, b) => b.value / b.kg - a.value / a.kg);

let space = 50;
let total = 0;
for (const item of items) {
  const taken = Math.min(space, item.kg);
  total += item.value * (taken / item.kg);
  space -= taken;
}

console.log(total);`,
      output: "240",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Algorithm", "Time", "Extra space"],
        ["Meetings: sort, then one pass", "`O(n log n)`", "Up to `O(n)`"],
        ["Items that can be cut: sort, then one pass", "`O(n log n)`", "Up to `O(n)` for sorting"],
        ["`change` in the editor, `c` coins, `k` coins used", "`O(c + k)`", "`O(k)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking a greedy rule is right because it passes a few tests.",
        "Choosing the wrong rule, such as the shortest meeting first.",
        "Forgetting to sort, or listing coins from small to large.",
        "Using greedy when items cannot be cut, as in the classic 0/1 knapsack problem. Use dynamic programming.",
      ],
    },
    { note: "With coins 1, 3 and 4, greedy makes 6 as 4+1+1. The best answer is 3+3." },
  ],
  code: `function change(amount, coins) {
  const used = [];
  for (const coin of coins) {
    while (amount >= coin) {
      amount -= coin;
      used.push(coin);
    }
  }
  return used;
}

console.log(change(87, [50, 20, 10, 5, 1]));
console.log(change(6, [4, 3, 1]));`,
  quiz: [
    ask("Does greedy undo choices?", ["Yes", "No"], 1, "It commits to each one."),
    ask("Is greedy always the best answer?", ["No, only for some problems", "Yes"], 0, "The coin example shows a failure."),
    ask("To fit the most meetings in one room, which meeting should be picked first?", ["The one that starts first", "The longest one", "The one that ends first"], 2, "Ending early leaves the most time for the others."),
    ask("How must `coins` be ordered for `change` to try big coins first?", ["From largest to smallest", "From smallest to largest", "Any order works"], 0, "The loop takes the coins in the order they are listed."),
  ],
};

export default lesson;
