import { ask } from "@/content/ask";

const lesson = {
  id: "two-pointers",
  title: "Arrays and two pointers",
  minutes: 8,
  body: [
    { definition: "The two pointers technique uses two positions that move through an array to solve a problem, often in a single pass." },
    "Many array problems can be solved with two positions that move towards each other, in one pass instead of nested loops.",
    "A pointer here is just a number: the index of an item. The two can start at opposite ends and move inwards, or start together and move forwards at different speeds.",

    { cells: [1, 3, 4, 6, 8, 11], mark: [0, 5], labels: { 0: "left", 5: "right" }, caption: "Looking for a pair that adds up to 10. At the start, 1 + 11 = 12 is too big, so `right` moves back." },
    { cells: [1, 3, 4, 6, 8, 11], mark: [2, 3], labels: { 2: "left", 3: "right" }, caption: "After a few moves the pointers sit on 4 and 6. 4 + 6 = 10, so the pair is found." },

    { heading: "How it works" },
    "To find two numbers in a sorted array that add up to a target:",
    {
      list: [
        "Put `left` on the first item and `right` on the last item.",
        "Add the two items.",
        "If the sum equals the target, you have found the pair.",
        "If the sum is too small, move `left` forward. The next item is the same or bigger.",
        "If the sum is too big, move `right` back. The next item is the same or smaller.",
        "Stop when the two pointers meet. Then no pair exists.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [1, 3, 4, 6, 8, 11], labels: { left: 0, right: 5 }, note: "Find two numbers that add up to 10. Put left at the start and right at the end." },
          { cells: [1, 3, 4, 6, 8, 11], mark: [1, 11], labels: { left: 0, right: 5 }, note: "1 + 11 = 12. That is too big, so move right back one place." },
          { cells: [1, 3, 4, 6, 8, 11], mark: [1, 8], labels: { left: 0, right: 4 }, note: "1 + 8 = 9. That is too small, so move left forward one place." },
          { cells: [1, 3, 4, 6, 8, 11], mark: [3, 8], labels: { left: 1, right: 4 }, note: "3 + 8 = 11. That is too big, so move right back one place." },
          { cells: [1, 3, 4, 6, 8, 11], mark: [3, 6], labels: { left: 1, right: 3 }, note: "3 + 6 = 9. That is too small, so move left forward one place." },
          { cells: [1, 3, 4, 6, 8, 11], mark: [4, 6], labels: { left: 2, right: 3 }, note: "4 + 6 = 10. That is the target. The pair is 4 and 6." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `// Opposite ends, moving inwards
let left = 0;
let right = list.length - 1;
while (left < right) {
  // look at list[left] and list[right], then move one or both
}

// Same direction: one reads, one writes
let write = 0;
for (let read = 0; read < list.length; read++) {
  if (keep(list[read])) list[write++] = list[read];
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`left`, `right`", "Indexes that start at the two ends"],
        ["`left < right`", "Continue while they point to two different items"],
        ["`read`", "Looks at every item once"],
        ["`write`", "The place for the next item you keep"],
      ],
    },

    { heading: "When to use two pointers" },
    {
      list: [
        "Finding a pair with a given sum in a sorted array.",
        "Checking whether a word reads the same both ways.",
        "Reversing or filtering an array in place, without a second array.",
        "Merging two sorted lists.",
      ],
    },

    { heading: "Examples" },
    "A palindrome reads the same forwards and backwards, so compare the two ends and move inwards.",
    {
      code: `function isPalindrome(text) {
  let left = 0;
  let right = text.length - 1;
  while (left < right) {
    if (text[left] !== text[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("level"));
console.log(isPalindrome("hello"));`,
      output: "true\nfalse",
    },
    "To remove repeats from a sorted array in place, `read` visits each item and `write` keeps only the new values.",
    {
      code: `function removeRepeats(sorted) {
  let write = 0;
  for (let read = 0; read < sorted.length; read++) {
    if (write === 0 || sorted[read] !== sorted[write - 1]) {
      sorted[write] = sorted[read];
      write++;
    }
  }
  sorted.length = write; // cut off the leftover items
  return sorted;
}

console.log(removeRepeats([1, 1, 2, 3, 3, 3, 4]));`,
      output: "[1,2,3,4]",
    },
    "Reversing an array swaps the two ends until the pointers meet.",
    {
      code: `const letters = ["a", "b", "c", "d"];
for (let left = 0, right = letters.length - 1; left < right; left++, right--) {
  [letters[left], letters[right]] = [letters[right], letters[left]];
}
console.log(letters);`,
      output: `["d","c","b","a"]`,
    },

    { heading: "Time and space complexity" },
    "These are the costs of finding a pair with a given sum.",
    {
      table: [
        ["Method", "Time", "Extra space"],
        ["Two loops, trying every pair", "`O(n²)`", "`O(1)`"],
        ["Two pointers, already sorted", "`O(n)`", "`O(1)`"],
        ["Sort first, then two pointers", "`O(n log n)`", "Depends on the sort, up to `O(n)`"],
        ["Hash map, no sorting", "`O(n)` on average", "`O(n)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using the pair sum method on an array that is not sorted. It can miss the answer.",
        "Writing `left <= right` in a pair search, so one item is used twice.",
        "Forgetting to move a pointer, which makes the loop run forever.",
        "Sorting numbers with `sort()` and no compare function. Use `sort((a, b) => a - b)`.",
      ],
    },
    { note: "Before you write two nested loops over a sorted array, ask whether two pointers can do it in one pass." },
  ],
  code: `// Is there a pair in this SORTED array that adds up to target?
function findPair(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [numbers[left], numbers[right]];
    if (sum < target) left++;
    else right--;
  }
  return null;
}

console.log(findPair([1, 3, 4, 6, 8, 11], 10));
console.log(findPair([1, 2, 3], 100));`,
  quiz: [
    ask("What must be true of this array?", ["It is sorted", "It has even length", "It has no zeros"], 0, "Sorting tells us which pointer to move."),
    ask("What is its Big-O time?", ["`O(n²)`", "`O(n)`", "`O(1)`"], 1, "Each step moves one pointer, at most n steps."),
    ask("In the sorted pair search, the sum is too small. What do you do?", ["Move `right` back", "Move `left` forward", "Start again"], 1, "Moving `left` forward gives a value that is the same or bigger."),
    ask("Why does the pair search use `left < right` and not `left <= right`?", ["So one item is not used twice", "To make the array sorted", "To skip the first item"], 0, "When both point to the same index there is no pair."),
  ],
};

export default lesson;
