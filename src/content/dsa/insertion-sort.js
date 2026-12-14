import { ask } from "@/content/ask";

const lesson = {
  id: "insertion-sort",
  title: "Insertion sort",
  minutes: 7,
  body: [
    { definition: "Insertion sort is a sorting algorithm that takes the items one at a time and moves each one left until it is in the right place among the items before it." },
    "Many people sort playing cards this way. You hold some cards in order, pick up a new card and slide it into its place.",
    "The left part of the list is always in order. It starts with just the first item and grows by one on each pass.",

    { cells: [2, 4, 5, 1, 3], mark: [3], labels: { 3: "next item" }, braces: [[0, 2, "sorted part"]], caption: "The sorted part is `[2, 4, 5]`. The next item to insert is 1." },
    { cells: [1, 2, 4, 5, 3], mark: [0], braces: [[0, 3, "sorted part"]], caption: "5, 4 and 2 each moved one step right, and 1 went into the gap at the start. The sorted part is one item longer." },

    { heading: "How it works" },
    {
      list: [
        "Treat the first item as a sorted part with one item.",
        "Take the next item and keep a copy of it.",
        "Move each larger item in the sorted part one step to the right.",
        "Put the copy into the gap that is left.",
        "Repeat until every item has been inserted.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [4, 2, 5, 1, 3], done: [4], note: "Start. The first item, 4, counts as sorted." },
          { cells: [2, 4, 5, 1, 3], mark: [2], done: [2, 4], note: "2 is smaller than 4, so it moves one place left. It is now at the start." },
          { cells: [2, 4, 5, 1, 3], mark: [5], done: [2, 4, 5], note: "5 is not smaller than 4, so it stays where it is." },
          { cells: [2, 4, 1, 5, 3], mark: [1], done: [2, 4, 1, 5], note: "1 is smaller than 5, so it moves one place left." },
          { cells: [2, 1, 4, 5, 3], mark: [1], done: [2, 1, 4, 5], note: "1 is smaller than 4, so it moves one place left." },
          { cells: [1, 2, 4, 5, 3], mark: [1], done: [1, 2, 4, 5], note: "1 is smaller than 2, so it moves one place left. It is now at the start." },
          { cells: [1, 2, 4, 3, 5], mark: [3], done: [1, 2, 4, 3, 5], note: "3 is smaller than 5, so it moves one place left." },
          { cells: [1, 2, 3, 4, 5], mark: [3], done: [1, 2, 3, 4, 5], note: "3 is smaller than 4, so it moves one place left. 2 is not bigger, so 3 stops here." },
          { cells: [1, 2, 3, 4, 5], done: [1, 2, 3, 4, 5], note: "Every item has been placed. The list is sorted." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `for (let i = 1; i < list.length; i++) {
  const current = list[i];
  let j = i - 1;
  while (j >= 0 && list[j] > current) {
    list[j + 1] = list[j];
    j--;
  }
  list[j + 1] = current;
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`i = 1`", "Start at the second item. One item alone is already sorted"],
        ["`current`", "A copy of the item being inserted"],
        ["`j`", "Walks left through the sorted part"],
        ["`list[j] > current`", "This item is larger, so it must move right"],
        ["`list[j + 1] = current`", "Put the item in the gap"],
      ],
    },

    { heading: "When to use insertion sort" },
    {
      list: [
        "The list is small.",
        "The list is almost sorted already.",
        "Items arrive one at a time and the list must stay in order.",
        "As a helper: some fast sorting methods use it for very short pieces.",
      ],
    },

    { heading: "Examples" },
    "Each line shows the list after one more item has been inserted.",
    {
      code: `const list = [5, 2, 4, 1];

for (let i = 1; i < list.length; i++) {
  const current = list[i];
  let j = i - 1;
  while (j >= 0 && list[j] > current) {
    list[j + 1] = list[j];
    j--;
  }
  list[j + 1] = current;
  console.log(list);
}`,
      output: `[2,5,4,1]
[2,4,5,1]
[1,2,4,5]`,
    },
    "Counting the moves shows why an almost sorted list is fast and a reversed list is slow.",
    {
      code: `function countMoves(input) {
  const list = [...input];
  let moves = 0;
  for (let i = 1; i < list.length; i++) {
    const current = list[i];
    let j = i - 1;
    while (j >= 0 && list[j] > current) {
      list[j + 1] = list[j];
      j--;
      moves++;
    }
    list[j + 1] = current;
  }
  return moves;
}

console.log(countMoves([1, 2, 3, 5, 4, 6]));
console.log(countMoves([6, 5, 4, 3, 2, 1]));`,
      output: "1\n15",
    },
    "You can also use one insertion step to add a new value to a list that is already sorted.",
    {
      code: `function insertSorted(sorted, value) {
  let j = sorted.length - 1;
  while (j >= 0 && sorted[j] > value) {
    sorted[j + 1] = sorted[j];
    j--;
  }
  sorted[j + 1] = value;
  return sorted;
}

console.log(insertSorted([10, 30, 50], 40));
console.log(insertSorted([10, 30, 50], 5));`,
      output: "[10,30,40,50]\n[5,10,30,50]",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Case", "Time", "Extra space"],
        ["Best: already sorted", "`O(n)`", "`O(1)`"],
        ["Average: random order", "`O(n²)`", "`O(1)`"],
        ["Worst: reverse order", "`O(n²)`", "`O(1)`"],
      ],
    },
    "Insertion sort is stable. An item stops moving when it meets an equal one, so equal items keep their order.",
    "If every item is only a few places from where it belongs, the sort does only a few moves per item and runs in about `O(n)` time.",

    { heading: "Common mistakes" },
    {
      list: [
        "Not saving `list[i]` in `current`. The first shift writes over it.",
        "Writing `j > 0` instead of `j >= 0`. The first item is then never compared.",
        "Writing `list[j] = current` at the end. The gap is at `j + 1`.",
        "Writing `list[j] >= current`. It moves equal items for no reason and the sort is no longer stable.",
      ],
    },
    { note: "Insertion sort is slow on large random lists, but very good on lists that are nearly in order." },
  ],
  code: `const list = [12, 11, 13, 5, 6];

for (let i = 1; i < list.length; i++) {
  const current = list[i];
  let j = i - 1;
  console.log("insert", current);
  while (j >= 0 && list[j] > current) {
    console.log("  move", list[j], "right");
    list[j + 1] = list[j];
    j--;
  }
  list[j + 1] = current;
  console.log(list);
}`,
  quiz: [
    ask("Which part of the list is in order while insertion sort runs?", ["The right part", "No part", "The left part"], 2, "Items before the current one are already sorted."),
    ask("What is its time on a list that is already sorted?", ["`O(n)`", "`O(n log n)`", "`O(n²)`"], 0, "Each item is compared once and does not move."),
    ask("Which input is the worst case?", ["A sorted list", "A list in reverse order", "A list of equal numbers"], 1, "Every item must travel all the way to the front."),
    ask("Why do you copy `list[i]` into `current`?", ["To make the list longer", "Because shifting items right would write over it", "To make the sort unstable"], 1, "The first shift puts another value into position `i`."),
  ],
};

export default lesson;
