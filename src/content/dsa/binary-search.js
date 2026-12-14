import { ask } from "@/content/ask";

const lesson = {
  id: "binary-search",
  title: "Binary search",
  minutes: 8,
  body: [
    { definition: "Binary search is a way to find a value in a sorted array by checking the middle item and then keeping only the half that can contain the value." },
    "Binary search finds a value in a sorted array by looking in the middle and throwing away half each time.",
    "A million items need at most 20 looks. A linear search, which checks one item after another, may need a million.",

    { heading: "A search for 42" },
    { cells: [4, 10, 15, 23, 42, 57], mark: [2], labels: { 0: "low", 2: "mid", 5: "high" }, caption: "Look 1: 15 is smaller than 42, so drop the left half." },
    { cells: [4, 10, 15, 23, 42, 57], mark: [4], labels: { 3: "low", 4: "mid", 5: "high" }, caption: "Look 2: the middle of what is left is 42. Found." },

    { heading: "How it works" },
    {
      list: [
        "Set `low` to the first index and `high` to the last index.",
        "Find the middle index between them.",
        "If the middle item is the target, you are done.",
        "If the middle item is smaller than the target, move `low` to `mid + 1`.",
        "If it is bigger, move `high` to `mid - 1`.",
        "Repeat while `low <= high`. If `low` passes `high`, the value is not there.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [3, 8, 12, 19, 24, 31, 37, 45, 52, 66, 78, 90], labels: { low: 0, high: 11 }, note: "Look for 66 in a sorted list of 12 items. low is the first index and high is the last." },
          { cells: [3, 8, 12, 19, 24, 31, 37, 45, 52, 66, 78, 90], mark: [31], labels: { low: 0, mid: 5, high: 11 }, note: "The middle is index 5: 31. It is smaller than 66, so drop the left half. low becomes 6." },
          { cells: [3, 8, 12, 19, 24, 31, 37, 45, 52, 66, 78, 90], mark: [52], labels: { low: 6, mid: 8, high: 11 }, note: "The middle is index 8: 52. It is smaller than 66, so drop the left half. low becomes 9." },
          { cells: [3, 8, 12, 19, 24, 31, 37, 45, 52, 66, 78, 90], mark: [78], labels: { low: 9, mid: 10, high: 11 }, note: "The middle is index 10: 78. It is bigger than 66, so drop the right half. high becomes 9." },
          { cells: [3, 8, 12, 19, 24, 31, 37, 45, 52, 66, 78, 90], mark: [66], labels: { "low/mid/high": 9 }, note: "The middle is index 9: 66. That is 66. Found it." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `let low = 0;
let high = sorted.length - 1;

while (low <= high) {
  const mid = Math.floor((low + high) / 2);
  if (sorted[mid] === target) return mid;
  if (sorted[mid] < target) low = mid + 1;
  else high = mid - 1;
}
return -1;` },
    {
      table: [
        ["Part", "What it means"],
        ["`low`, `high`", "The first and last index that can still hold the target"],
        ["`mid`", "The index in the middle of that range"],
        ["`low <= high`", "There is still at least one item to check"],
        ["`mid + 1`, `mid - 1`", "Skip the middle item, which was already checked"],
        ["`return -1`", "The usual way to say not found"],
      ],
    },

    { heading: "When to use binary search" },
    {
      list: [
        "The data is sorted and you can jump to any position, as in an array.",
        "You search the same data many times.",
        "You need the first position where something becomes true.",
        "You are looking for a number in a range, and can test whether a guess is too big.",
      ],
    },

    { heading: "Examples" },
    "The function returns the index of the value, or `-1` when it is missing.",
    {
      code: `function find(sorted, target) {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

console.log(find([1, 3, 5, 7, 9], 7));
console.log(find([1, 3, 5, 7, 9], 4));`,
      output: "3\n-1",
    },
    "This version finds where a value should be inserted: the first index that is not smaller than it.",
    {
      code: `function insertAt(sorted, target) {
  let low = 0;
  let high = sorted.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (sorted[mid] < target) low = mid + 1;
    else high = mid;
  }
  return low;
}

console.log(insertAt([10, 20, 20, 30], 20));
console.log(insertAt([10, 20, 20, 30], 25));`,
      output: "1\n3",
    },
    "You can also search a range of answers. Here it finds the whole number part of a square root.",
    {
      code: `function squareRoot(n) {
  let low = 0;
  let high = n;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (mid * mid <= n) low = mid;
    else high = mid - 1;
  }
  return low;
}

console.log(squareRoot(50));
console.log(squareRoot(81));`,
      output: "7\n9",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Case", "Time", "Extra space"],
        ["Best: found at the first middle", "`O(1)`", "`O(1)`"],
        ["Average and worst, with a loop", "`O(log n)`", "`O(1)`"],
        ["Worst, with recursion", "`O(log n)`", "`O(log n)`"],
        ["Linear search, for comparison", "`O(n)`", "`O(1)`"],
      ],
    },
    "Sorting first costs `O(n log n)`. For a single search of unsorted data, a linear search is cheaper.",
    {
      bars: [
        ["Linear search", 1000000],
        ["Binary search", 20],
      ],
      unit: "looks",
      caption: "Most looks needed in a list of 1,000,000 items.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Searching an array that is not sorted.",
        "Writing `low < high` in the basic version, which can miss the last item left.",
        "Writing `low = mid` or `high = mid` in the basic version, which can loop forever.",
        "Sorting numbers with `sort()` and no compare function before searching.",
      ],
    },
    { note: "Pick one pattern and learn it well. The condition and the updates must match each other." },
  ],
  code: `function binarySearch(sorted, target) {
  let low = 0;
  let high = sorted.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    console.log("looking at", sorted[mid]);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

console.log("found at", binarySearch([2, 5, 8, 12, 16, 23, 38], 23));`,
  quiz: [
    ask("What does binary search need?", ["A sorted list", "A linked list", "Unique letters"], 0, "Order tells it which half to drop."),
    ask("What is its time cost?", ["`O(n)`", "`O(log n)`", "`O(1)`"], 1, "The search space halves each step."),
    ask("The middle value is smaller than the target. What happens next?", ["`high = mid - 1`", "`low = mid + 1`", "The search stops"], 1, "The target can only be to the right of the middle."),
    ask("About how many looks are needed at most for 1,000 sorted items?", ["About 10", "About 100", "About 500"], 0, "Halving 1,000 about 10 times leaves one item."),
  ],
};

export default lesson;
