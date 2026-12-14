import { ask } from "@/content/ask";

const lesson = {
  id: "selection-sort",
  title: "Selection sort",
  minutes: 7,
  body: [
    { definition: "Selection sort is a sorting algorithm that finds the smallest item in the unsorted part of a list and swaps it to the front of that part, again and again." },
    "Think of the list as two parts. The left part is sorted. The right part is not sorted yet.",
    "Each pass selects the smallest item on the right and adds it to the end of the left part. At the start, the left part is empty.",

    { cells: [5, 3, 8, 1, 4], mark: [3], labels: { 0: "start", 3: "smallest" }, caption: "First pass over `[5, 3, 8, 1, 4]`. The smallest item is 1, at index 3. It will be swapped with the item at the start." },
    { cells: [1, 3, 8, 5, 4], mark: [0, 1], braces: [[0, 1, "sorted"], [2, 4, "not sorted yet"]], caption: "After two passes. The left part is sorted for good, and each pass makes it one item longer." },

    { heading: "How it works" },
    {
      list: [
        "Start at index `0`. This is where the smallest item belongs.",
        "Look through the rest of the list and remember where the smallest item is.",
        "Swap that item with the item at the starting index.",
        "Move the start one step to the right and repeat.",
        "Stop when one item is left. It must be the largest.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [64, 25, 12, 22, 11], note: "An unsorted list. Selection sort finds the smallest item and puts it first, then repeats on the rest." },
          { cells: [64, 25, 12, 22, 11], mark: [11], note: "Pass 1: the smallest of the rest is 11, at index 4." },
          { cells: [11, 25, 12, 22, 64], mark: [11], done: [11], note: "Swap 11 with 64. 11 is now in its final place." },
          { cells: [11, 25, 12, 22, 64], mark: [12], done: [11], note: "Pass 2: the smallest of the rest is 12, at index 2." },
          { cells: [11, 12, 25, 22, 64], mark: [12], done: [11, 12], note: "Swap 12 with 25. 12 is now in its final place." },
          { cells: [11, 12, 25, 22, 64], mark: [22], done: [11, 12], note: "Pass 3: the smallest of the rest is 22, at index 3." },
          { cells: [11, 12, 22, 25, 64], mark: [22], done: [11, 12, 22], note: "Swap 22 with 25. 22 is now in its final place." },
          { cells: [11, 12, 22, 25, 64], mark: [25], done: [11, 12, 22, 25], note: "Pass 4: the smallest of the rest is 25. It is already in the right place." },
          { cells: [11, 12, 22, 25, 64], done: [11, 12, 22, 25, 64], note: "The last item is left alone, so the whole list is sorted." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `for (let i = 0; i < list.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < list.length; j++) {
    if (list[j] < list[min]) min = j;
  }
  [list[i], list[min]] = [list[min], list[i]];
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`i`", "The first index of the unsorted part"],
        ["`min`", "The index of the smallest item found so far"],
        ["`j`", "Walks through the rest of the unsorted part"],
        ["`list[j] < list[min]`", "A smaller item was found, so remember its index"],
        ["`[a, b] = [b, a]`", "Swaps two items"],
      ],
    },

    { heading: "When to use selection sort" },
    {
      list: [
        "You are learning how sorting works. The steps are easy to follow.",
        "The list is very small.",
        "Writing to memory is expensive. It makes at most `n - 1` swaps.",
        "For large lists, use the built-in `sort` or merge sort instead.",
      ],
    },

    { heading: "Examples" },
    "Printing the list after each pass shows the sorted part growing from the left.",
    {
      code: `const list = [29, 10, 14, 37, 13];

for (let i = 0; i < list.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < list.length; j++) {
    if (list[j] < list[min]) min = j;
  }
  [list[i], list[min]] = [list[min], list[i]];
  console.log(list);
}`,
      output: `[10,29,14,37,13]
[10,13,14,37,29]
[10,13,14,37,29]
[10,13,14,29,37]`,
    },
    "A sorted list needs just as many comparisons as a reversed one, because every pass must check the whole unsorted part.",
    {
      code: `function countComparisons(input) {
  const list = [...input];
  let comparisons = 0;
  for (let i = 0; i < list.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < list.length; j++) {
      comparisons++;
      if (list[j] < list[min]) min = j;
    }
    [list[i], list[min]] = [list[min], list[i]];
  }
  return comparisons;
}

console.log(countComparisons([1, 2, 3, 4, 5]));
console.log(countComparisons([5, 4, 3, 2, 1]));`,
      output: "10\n10",
    },
    "Selection sort is not stable. A long swap can move an item past another item with the same value. Here Ana starts before Ben, but ends after him.",
    {
      code: `const players = [
  { name: "Ana", score: 2 },
  { name: "Ben", score: 2 },
  { name: "Cai", score: 1 },
];

for (let i = 0; i < players.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < players.length; j++) {
    if (players[j].score < players[min].score) min = j;
  }
  [players[i], players[min]] = [players[min], players[i]];
}

console.log(players.map((p) => p.name));`,
      output: `["Cai","Ben","Ana"]`,
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Case", "Time", "Swaps", "Extra space"],
        ["Best", "`O(n²)`", "At most `n - 1`", "`O(1)`"],
        ["Average", "`O(n²)`", "At most `n - 1`", "`O(1)`"],
        ["Worst", "`O(n²)`", "At most `n - 1`", "`O(1)`"],
      ],
    },
    "The number of comparisons is always `n(n - 1) / 2`. For 5 items that is 10. For 1,000 items it is 499,500.",

    { heading: "Common mistakes" },
    {
      list: [
        "Setting `min = 0` on every pass. It must start at `i`.",
        "Starting the inner loop at `0`. That compares with items that are already sorted.",
        "Swapping inside the inner loop. Find the smallest first, then swap once.",
        "Expecting it to finish early on a sorted list. It does the same comparisons every time.",
      ],
    },
    { note: "The key idea is: select the smallest, put it in place, repeat." },
  ],
  code: `const list = [64, 25, 12, 22, 11];

for (let i = 0; i < list.length - 1; i++) {
  let min = i;
  for (let j = i + 1; j < list.length; j++) {
    if (list[j] < list[min]) min = j;
  }
  console.log("pass", i + 1, "smallest is", list[min]);
  [list[i], list[min]] = [list[min], list[i]];
  console.log(list);
}`,
  quiz: [
    ask("What does each pass of selection sort do?", ["Splits the list in half", "Puts the smallest unsorted item in its place", "Swaps every pair of neighbours"], 1, "The sorted part grows by one item per pass."),
    ask("What is the time cost on a list that is already sorted?", ["`O(n²)`", "`O(n)`", "`O(1)`"], 0, "It still searches the whole unsorted part on every pass."),
    ask("How many swaps does it make at most for `n` items?", ["About `n²`", "About `n log n`", "`n - 1`"], 2, "There is one swap at the end of each pass."),
    ask("Is selection sort stable?", ["Yes, always", "No, a swap can change the order of equal items", "Only for text"], 1, "A swap can jump over an item with the same value."),
  ],
};

export default lesson;
