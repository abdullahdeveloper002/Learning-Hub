import { ask } from "@/content/ask";

const lesson = {
  id: "quick-sort",
  title: "Quick sort",
  minutes: 9,
  body: [
    { definition: "Quick sort is a sorting algorithm that places items on two sides of a chosen item, called the pivot, and then sorts each side." },
    "Quick sort picks one item, the pivot, puts smaller items before it and larger ones after it, then sorts both sides.",
    "On average it takes `O(n log n)`. A bad pivot every time makes it `O(n²)`.",
    "The version in the editor builds new arrays, which is easy to read. Most real quick sorts rearrange the items inside the same array, which is called sorting in place.",

    { cells: [3, 1, 5, 8, 9], mark: [2], labels: { 2: "pivot" }, braces: [[0, 1, "smaller than 5"], [3, 4, "larger than 5"]], caption: "One partition step on `[8, 3, 5, 9, 1]` with the pivot 5. The pivot is now in its final place." },
    { tree: ["pivot 5", ["pivot 3", "1", null], ["pivot 8", null, "9"]], mark: ["pivot 5"], caption: "Each side picks its own pivot and is split again. A list with one item is already sorted." },

    { heading: "How it works" },
    {
      list: [
        "If the list has 0 or 1 items, it is already sorted.",
        "Choose a pivot.",
        "Partition: move smaller items to one side of the pivot and larger items to the other.",
        "The pivot is now in its final position.",
        "Do the same for each side.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [7, 2, 9, 4, 6], mark: [6], note: "Pick the last item, 6, as the pivot. i will mark where the small items end." },
          { cells: [7, 2, 9, 4, 6], mark: [7, 6], labels: { j: 0 }, note: "j looks at 7. It is not smaller than 6, so leave it." },
          { cells: [2, 7, 9, 4, 6], mark: [2, 6], labels: { i: 0, j: 1 }, note: "j looks at 2. It is smaller than 6, so it joins the small side. Swap it with 7, at index 0." },
          { cells: [2, 7, 9, 4, 6], mark: [9, 6], labels: { i: 0, j: 2 }, note: "j looks at 9. It is not smaller than 6, so leave it." },
          { cells: [2, 4, 9, 7, 6], mark: [4, 6], labels: { i: 1, j: 3 }, note: "j looks at 4. It is smaller than 6, so it joins the small side. Swap it with 7, at index 1." },
          { cells: [2, 4, 6, 7, 9], done: [6], note: "Swap the pivot with 9, at index 2. 6 is now in its final place: smaller items are on its left, bigger ones on its right. Quick sort now repeats on each side." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `function quickSort(list) {
  if (list.length <= 1) return list;
  const pivot = list[Math.floor(Math.random() * list.length)];
  const smaller = list.filter((n) => n < pivot);
  const same = list.filter((n) => n === pivot);
  const larger = list.filter((n) => n > pivot);
  return [...quickSort(smaller), ...same, ...quickSort(larger)];
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`pivot`", "The item that the others are compared with"],
        ["`smaller`", "Items that go before the pivot"],
        ["`same`", "Items equal to the pivot. They need no more sorting"],
        ["`larger`", "Items that go after the pivot"],
        ["`Math.random()`", "Picks a random pivot, so sorted input is not a problem"],
      ],
    },

    { heading: "When to use quick sort" },
    {
      list: [
        "General sorting of data in memory.",
        "When you want to sort in place and use little extra memory.",
        "Not when you need a stable sort, or a promise of `O(n log n)` in the worst case.",
      ],
    },

    { heading: "Examples" },
    "One partition step does not sort the list. It only splits it around the pivot.",
    {
      code: `const list = [8, 3, 5, 9, 1];
const pivot = 5;

const smaller = list.filter((n) => n < pivot);
const larger = list.filter((n) => n > pivot);

console.log(smaller, pivot, larger);`,
      output: "[3,1] 5 [8,9]",
    },
    "A random pivot with a group for equal items also handles repeated values well.",
    {
      code: `function quickSort(list) {
  if (list.length <= 1) return list;
  const pivot = list[Math.floor(Math.random() * list.length)];
  return [
    ...quickSort(list.filter((n) => n < pivot)),
    ...list.filter((n) => n === pivot),
    ...quickSort(list.filter((n) => n > pivot)),
  ];
}

console.log(quickSort([7, 3, 9, 3, 1, 7]));`,
      output: "[1,3,3,7,7,9]",
    },
    "This version sorts in place. It uses the last item as the pivot.",
    {
      code: `function quickSort(list, low = 0, high = list.length - 1) {
  if (low >= high) return list;

  const pivot = list[high];
  let border = low; // where the next smaller item goes
  for (let i = low; i < high; i++) {
    if (list[i] < pivot) {
      [list[i], list[border]] = [list[border], list[i]];
      border++;
    }
  }
  [list[border], list[high]] = [list[high], list[border]];

  quickSort(list, low, border - 1);
  quickSort(list, border + 1, high);
  return list;
}

console.log(quickSort([4, 9, 2, 7, 5]));`,
      output: "[2,4,5,7,9]",
    },

    { heading: "Time and space complexity" },
    "The space column is for the in-place version.",
    {
      table: [
        ["Case", "Time", "Extra space"],
        ["Best", "`O(n log n)`", "`O(log n)`"],
        ["Average", "`O(n log n)`", "`O(log n)`"],
        ["Worst", "`O(n²)`", "`O(n)`"],
      ],
    },
    "Versions that build new arrays use more memory: about `O(n)` on average and up to `O(n²)` in the worst case.",

    { heading: "Common mistakes" },
    {
      list: [
        "Taking the first or last item as pivot for data that is already sorted. This gives the worst case.",
        "Keeping the pivot in one of the sides, so the problem never gets smaller.",
        "Using only `<` and `>`, which drops values equal to the pivot.",
        "Expecting equal items to keep their order. The usual in-place version is not stable.",
      ],
    },
    { note: "Quick sort does its main work before the recursive calls. Merge sort does it after them." },
  ],
  code: `function quickSort(list) {
  if (list.length <= 1) return list;
  const [pivot, ...rest] = list;
  const smaller = rest.filter((n) => n < pivot);
  const larger = rest.filter((n) => n >= pivot);
  return [...quickSort(smaller), pivot, ...quickSort(larger)];
}

console.log(quickSort([33, 10, 55, 71, 10, 3]));`,
  quiz: [
    ask("What is the chosen item called?", ["The pivot", "The root"], 0, "Others are compared with it."),
    ask("What is the worst case?", ["`O(n)`", "`O(n²)`"], 1, "It happens when the pivot is always the smallest or largest."),
    ask("Which input is bad when the first item is always the pivot?", ["A shuffled list", "An already sorted list", "An empty list"], 1, "Every other item lands on the same side."),
    ask("What does one partition step do?", ["Sorts the whole list", "Merges two sorted halves", "Puts smaller items on one side of the pivot and larger on the other"], 2, "The two sides are sorted afterwards."),
  ],
};

export default lesson;
