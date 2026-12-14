import { ask } from "@/content/ask";

const lesson = {
  id: "sorting",
  title: "Sorting",
  minutes: 9,
  body: [
    { definition: "Sorting means putting the items of a list in a chosen order, such as smallest to largest or A to Z." },
    "Bubble sort swaps neighbours until nothing moves: simple, but `O(n²)` on average and in the worst case. Merge sort splits the list, sorts each half and merges them: `O(n log n)`.",
    "JavaScript has a built-in `sort` method. You tell it the order with a compare function.",
    "A sort is stable when items that count as equal stay in their original order. The built-in `sort` is stable.",

    { cells: [12, 7, 18, 1, 8], caption: "Before sorting." },
    { cells: [1, 7, 8, 12, 18], caption: "After sorting, smallest to largest." },

    { heading: "How bubble sort works" },
    {
      list: [
        "Compare the first two items. Swap them if they are in the wrong order.",
        "Move one step along and do the same, up to the end of the list.",
        "After one pass the largest item is at the end.",
        "Repeat the passes until one pass makes no swaps. Then the list is sorted.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [4, 2, 3, 1], note: "Bubble sort compares neighbours and swaps them when they are in the wrong order." },
          { cells: [2, 4, 3, 1], mark: [4, 2], note: "Compare 4 and 2. 4 is bigger, so swap them." },
          { cells: [2, 3, 4, 1], mark: [4, 3], note: "Compare 4 and 3. 4 is bigger, so swap them." },
          { cells: [2, 3, 1, 4], mark: [4, 1], done: [4], note: "Compare 4 and 1. 4 is bigger, so swap them. 4 is now in its final place." },
          { cells: [2, 3, 1, 4], mark: [2, 3], done: [4], note: "Compare 2 and 3. They are in order, so leave them." },
          { cells: [2, 1, 3, 4], mark: [3, 1], done: [3, 4], note: "Compare 3 and 1. 3 is bigger, so swap them. 3 is now in its final place." },
          { cells: [1, 2, 3, 4], mark: [2, 1], done: [2, 3, 4], note: "Compare 2 and 1. 2 is bigger, so swap them. 2 is now in its final place." },
          { cells: [1, 2, 3, 4], done: [1, 2, 3, 4], note: "No more swaps are needed. The list is sorted." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `list.sort((a, b) => a - b);               // numbers, small to large
list.sort((a, b) => b - a);               // numbers, large to small
words.sort((a, b) => a.localeCompare(b)); // text
const copy = list.toSorted((a, b) => a - b);` },
    {
      table: [
        ["Part", "What it means"],
        ["`(a, b) => a - b`", "The compare function. It receives two items"],
        ["A negative result", "`a` goes before `b`"],
        ["A positive result", "`b` goes before `a`"],
        ["Zero", "Keep their current order"],
        ["`sort`", "Changes the array itself"],
        ["`toSorted`", "Returns a sorted copy and keeps the original"],
      ],
    },

    { heading: "When to sort" },
    {
      list: [
        "To show data in a useful order.",
        "To prepare for binary search or two pointers.",
        "To bring equal or similar items next to each other.",
      ],
    },

    { heading: "Examples" },
    "Without a compare function, `sort` compares items as text.",
    {
      code: `const numbers = [10, 2, 1];

console.log([...numbers].sort());
console.log([...numbers].sort((a, b) => a - b));`,
      output: "[1,10,2]\n[1,2,10]",
    },
    "To sort objects, compare one of their properties. Ana stays before Cai because the sort is stable.",
    {
      code: `const people = [
  { name: "Ana", age: 30 },
  { name: "Ben", age: 25 },
  { name: "Cai", age: 30 },
];

people.sort((a, b) => a.age - b.age);
console.log(people.map((p) => p.name));`,
      output: `["Ben","Ana","Cai"]`,
    },
    "This bubble sort stops early when a pass makes no swaps.",
    {
      code: `const list = [5, 1, 4, 2];
let passes = 0;
let swapped = true;

while (swapped) {
  swapped = false;
  passes++;
  for (let i = 0; i < list.length - 1; i++) {
    if (list[i] > list[i + 1]) {
      [list[i], list[i + 1]] = [list[i + 1], list[i]];
      swapped = true;
    }
  }
}

console.log(list, passes);`,
      output: "[1,2,4,5] 3",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Algorithm", "Best", "Average", "Worst", "Extra space", "Stable"],
        ["Bubble sort (stops early)", "`O(n)`", "`O(n²)`", "`O(n²)`", "`O(1)`", "Yes"],
        ["Selection sort", "`O(n²)`", "`O(n²)`", "`O(n²)`", "`O(1)`", "No"],
        ["Insertion sort", "`O(n)`", "`O(n²)`", "`O(n²)`", "`O(1)`", "Yes"],
        ["Merge sort", "`O(n log n)`", "`O(n log n)`", "`O(n log n)`", "`O(n)`", "Yes"],
        ["Quick sort (in place)", "`O(n log n)`", "`O(n log n)`", "`O(n²)`", "`O(log n)` on average", "No"],
      ],
    },
    "The language does not fix how the built-in `sort` works inside. In modern engines you can expect about `O(n log n)`.",
    {
      bars: [
        ["Bubble sort", 499500],
        ["Selection sort", 499500],
        ["Insertion sort", 499500],
        ["Merge sort", 8977],
      ],
      unit: "comparisons",
      caption: "Most comparisons needed to sort 1,000 items.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Sorting numbers without a compare function.",
        "Returning `true` or `false` from the compare function. Return a negative number, zero or a positive number.",
        "Forgetting that `sort` changes the original array.",
        "Subtracting strings, which gives `NaN`. Use `localeCompare` for text.",
      ],
    },
    { note: "In real code use `array.sort((a, b) => a - b)` for numbers. Learning how sorting works helps you think about algorithms." },
  ],
  code: `function mergeSort(list) {
  if (list.length <= 1) return list;

  const mid = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, mid));
  const right = mergeSort(list.slice(mid));

  const merged = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    merged.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return merged.concat(left.slice(i), right.slice(j));
}

console.log(mergeSort([5, 2, 9, 1, 5, 6]));`,
  quiz: [
    ask("Which is faster for large lists?", ["Bubble sort", "Merge sort", "They are equal"], 1, "`O(n log n)` beats `O(n²)`."),
    ask("What does merge sort do first?", ["Splits the list", "Swaps neighbours", "Removes duplicates"], 0, "Then it sorts and merges the halves."),
    ask("What does `[10, 2, 1].sort()` give?", ["`[1, 2, 10]`", "`[10, 2, 1]`", "`[1, 10, 2]`"], 2, "Without a compare function the values are compared as text."),
    ask("What is a stable sort?", ["Items that compare as equal keep their order", "A sort that uses no extra memory", "A sort that always takes the same time"], 0, "This matters when you sort objects by one property."),
  ],
};

export default lesson;
