import { ask } from "@/content/ask";

const lesson = {
  id: "prefix-sums",
  title: "Prefix sums",
  minutes: 7,
  body: [
    { definition: "A prefix sum list is a list of running totals: each entry is the sum of all the items before that position." },
    "A prefix sum list stores the total up to each position. After building it once, the sum of any range is a single subtraction.",
    "For the list `[4, 2, 7]` the prefix list is `[0, 4, 6, 13]`. The extra 0 at the start means no items yet.",

    { cells: [3, 1, 4, 1, 5], mark: [1, 2, 3], braces: [[1, 3, "sum of index 1 to 3 = 6"]], caption: "The sum of a range of `[3, 1, 4, 1, 5]`. Adding 1 + 4 + 1 by hand would repeat work for every question." },
    { cells: [0, 3, 4, 8, 9, 14], mark: [1, 4], labels: { 1: "prefix[from]", 4: "prefix[to + 1]" }, caption: "The prefix list of the same numbers. The range sum is `prefix[4] - prefix[1]` = 9 - 3 = 6, in one subtraction." },

    { heading: "How it works" },
    {
      list: [
        "Start the prefix list with 0.",
        "For each item, add it to the last total and store the result.",
        "To get the sum from index `from` to index `to`, take the total up to `to`.",
        "Subtract the total of everything before `from`.",
      ],
    },

    {
      steps: {
        lanes: ["Numbers", "Prefix sums"],
        frames: [
          { lanes: [[4, 1, 6, 2, 7], [0]], note: "We will build the prefix list for these numbers. It starts with 0, which means no items yet." },
          { lanes: [[4, 1, 6, 2, 7], [0, 4]], note: "Add the next number: 0 + 4 = 4. Store it in the prefix list." },
          { lanes: [[4, 1, 6, 2, 7], [0, 4, 5]], note: "Add the next number: 4 + 1 = 5. Store it in the prefix list." },
          { lanes: [[4, 1, 6, 2, 7], [0, 4, 5, 11]], note: "Add the next number: 5 + 6 = 11. Store it in the prefix list." },
          { lanes: [[4, 1, 6, 2, 7], [0, 4, 5, 11, 13]], note: "Add the next number: 11 + 2 = 13. Store it in the prefix list." },
          { lanes: [[4, 1, 6, 2, 7], [0, 4, 5, 11, 13, 20]], note: "Add the next number: 13 + 7 = 20. Store it in the prefix list." },
          { lanes: [[4, 1, 6, 2, 7], [0, 4, 5, 11, 13, 20]], mark: [20, 5, 6, 2, 7], note: "Sum of the items at index 2 to 4 (6, 2, 7): prefix[5] - prefix[2] = 20 - 5 = 15. One subtraction." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const prefix = [0];
for (const n of list) {
  prefix.push(prefix[prefix.length - 1] + n);
}

const rangeSum = prefix[to + 1] - prefix[from];` },
    {
      table: [
        ["Part", "What it means"],
        ["`prefix[0]`", "0, the sum of no items"],
        ["`prefix[i]`", "The sum of the first `i` items"],
        ["`prefix[to + 1]`", "The sum from the start up to and including index `to`"],
        ["`prefix[from]`", "The sum of everything before index `from`"],
      ],
    },

    { heading: "When to use prefix sums" },
    {
      list: [
        "You need the sum of many different ranges of the same list.",
        "The list does not change, or changes rarely.",
        "You want to count the runs of neighbouring items that add up to a given number.",
      ],
    },

    { heading: "Examples" },
    "A prefix list can show the balance after every payment.",
    {
      code: `const changes = [100, -30, 50];
const balance = [0];

for (const n of changes) balance.push(balance[balance.length - 1] + n);

console.log(balance);`,
      output: "[0,100,70,120]",
    },
    "To find the position where the sum on the left equals the sum on the right, keep one running total.",
    {
      code: `function balancePoint(list) {
  let total = 0;
  for (const n of list) total += n;

  let leftSum = 0;
  for (let i = 0; i < list.length; i++) {
    if (leftSum === total - leftSum - list[i]) return i;
    leftSum += list[i];
  }
  return -1;
}

console.log(balancePoint([1, 7, 3, 6, 5, 6]));`,
      output: "3",
    },
    "Together with a `Map`, running totals can count the runs that add up to `k`.",
    {
      code: `function countRuns(list, k) {
  const seen = new Map([[0, 1]]); // total -> how many times
  let total = 0;
  let count = 0;

  for (const n of list) {
    total += n;
    count += seen.get(total - k) ?? 0;
    seen.set(total, (seen.get(total) ?? 0) + 1);
  }
  return count;
}

console.log(countRuns([1, 1, 1], 2));`,
      output: "2",
    },

    { heading: "Time and space complexity" },
    "Here `q` is the number of range questions.",
    {
      table: [
        ["Operation", "Time", "Extra space"],
        ["Build the prefix list", "`O(n)`", "`O(n)`"],
        ["One range sum", "`O(1)`", "`O(1)`"],
        ["`q` range sums, with a prefix list", "`O(n + q)`", "`O(n)`"],
        ["`q` range sums, adding each time", "`O(n × q)` in the worst case", "`O(1)`"],
        ["Update after one item changes", "`O(n)` in the worst case", "`O(1)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `prefix[to] - prefix[from]`, which leaves out the item at index `to`.",
        "Leaving out the first 0, so ranges that start at index 0 need special code.",
        "Changing the original list and still using the old prefix list.",
        "Building the prefix list again for every question, which loses the benefit.",
      ],
    },
    { note: "Do the work once, then answer many questions quickly. This idea is called precomputing." },
  ],
  code: `function buildPrefix(list) {
  const prefix = [0];
  for (const n of list) prefix.push(prefix[prefix.length - 1] + n);
  return prefix;
}

const sales = [4, 2, 7, 1, 3];
const prefix = buildPrefix(sales);
console.log(prefix);

const range = (from, to) => prefix[to + 1] - prefix[from];
console.log("days 1 to 3:", range(1, 3));`,
  quiz: [
    ask("After building, one range sum costs...", ["`O(1)`", "`O(n)`"], 0, "Just subtract two entries."),
    ask("Why does the list start with 0?", ["So ranges from the start work", "To sort it"], 0, "It is the total of nothing."),
    ask("Which gives the sum from index `from` to index `to`, including both?", ["`prefix[to] - prefix[from]`", "`prefix[to + 1] - prefix[from]`", "`prefix[to] + prefix[from]`"], 1, "`prefix[to + 1]` includes the item at index `to`."),
    ask("One item of the original list changes. What happens to the prefix list?", ["The later totals are now wrong and must be updated", "Nothing, it is still correct", "It updates by itself"], 0, "Every total after that item included the old value."),
  ],
};

export default lesson;
