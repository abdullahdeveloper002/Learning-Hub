import { ask } from "@/content/ask";

const lesson = {
  id: "linear-search",
  title: "Linear search",
  minutes: 6,
  body: [
    { definition: "Linear search is a way to find a value by checking the items one at a time, from the first, until you find it or reach the end." },
    "Linear search is the simplest search. It looks at the first item, then the second, then the third, and so on.",
    "It does not need sorted data. It works on anything you can read one item at a time, such as an array, a string or a linked list.",

    { cells: [7, 10, 2, 9, 11], mark: [2], caption: "Searching for 2: check 7, then 10, then 2. Found at index 2." },

    { heading: "How it works" },
    {
      list: [
        "Start at the first item.",
        "Compare the item with the target, which is the value you want.",
        "If they match, stop and return the position.",
        "If they do not match, move to the next item.",
        "If you pass the last item, the value is not there.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [7, 3, 9, 5, 1], note: "Look for 5. Start at index 0 and check one item after another." },
          { cells: [7, 3, 9, 5, 1], mark: [7], labels: { i: 0 }, note: "i is 0. Is 7 equal to 5? No, so move on." },
          { cells: [7, 3, 9, 5, 1], mark: [3], labels: { i: 1 }, note: "i is 1. Is 3 equal to 5? No, so move on." },
          { cells: [7, 3, 9, 5, 1], mark: [9], labels: { i: 2 }, note: "i is 2. Is 9 equal to 5? No, so move on." },
          { cells: [7, 3, 9, 5, 1], mark: [5], labels: { i: 3 }, note: "i is 3. 5 is equal to 5. Found it at index 3." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `function linearSearch(list, target) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === target) return i;
  }
  return -1;
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`list`", "The array to search"],
        ["`target`", "The value you are looking for"],
        ["`i`", "The index being checked now"],
        ["`return i`", "Stop at the first match and give its index"],
        ["`return -1`", "Not found. It comes after the loop, not inside it"],
      ],
    },
    "JavaScript already has methods that search like this: `indexOf`, `includes`, `find` and `findIndex`.",

    { heading: "When to use linear search" },
    {
      list: [
        "The data is not sorted.",
        "The list is small.",
        "You search only once, so sorting first would cost more than it saves.",
        "You can only move forward one item at a time, as in a linked list.",
      ],
    },

    { heading: "Examples" },
    "The function stops at the first match, even if the value appears again later.",
    {
      code: `function linearSearch(list, target) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === target) return i;
  }
  return -1;
}

console.log(linearSearch([8, 3, 5, 3], 3));
console.log(linearSearch([8, 3, 5, 3], 9));`,
      output: "1\n-1",
    },
    "To find every match, do not stop early. Collect the indexes instead.",
    {
      code: `function findAll(list, target) {
  const found = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i] === target) found.push(i);
  }
  return found;
}

console.log(findAll(["a", "b", "a", "c", "a"], "a"));
console.log(findAll(["a", "b"], "z"));`,
      output: "[0,2,4]\n[]",
    },
    "For objects, use `find` or `findIndex` with a function that tests each item.",
    {
      code: `const users = [
  { id: 7, name: "Ana" },
  { id: 9, name: "Ben" },
];

console.log(users.find((user) => user.id === 9));
console.log(users.findIndex((user) => user.id === 5));`,
      output: `{"id":9,"name":"Ben"}
-1`,
    },

    { heading: "Time and space complexity" },
    "`n` is the number of items in the list.",
    {
      table: [
        ["Case", "Time", "Extra space"],
        ["Best: the first item matches", "`O(1)`", "`O(1)`"],
        ["Average", "`O(n)`", "`O(1)`"],
        ["Worst: the last item matches, or nothing does", "`O(n)`", "`O(1)`"],
      ],
    },
    "If the target is in the list and every position is equally likely, you check about half of the items on average. Half of `n` is still `O(n)`.",

    { heading: "Linear search or binary search?" },
    {
      table: [
        ["Point", "Linear search", "Binary search"],
        ["Data", "Sorted or unsorted", "Sorted only"],
        ["Comparisons used", "Equal or not", "Smaller or bigger"],
        ["Worst case", "`O(n)`", "`O(log n)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `return -1` inside the loop. The search then gives up after the first item.",
        "Testing the result with `if (index)`. Index `0` counts as false. Write `if (index !== -1)`.",
        "Using `===` to look for an object with the same contents. It is only true for the very same object.",
        "Searching a big list again and again inside a loop. That can cost `O(n²)`. A `Set` or `Map` is usually much faster.",
      ],
    },
    { note: "If the data is sorted and you search it many times, binary search is much faster. It is the next lesson." },
  ],
  code: `function linearSearch(list, target) {
  for (let i = 0; i < list.length; i++) {
    console.log("check index", i, "value", list[i]);
    if (list[i] === target) return i;
  }
  return -1;
}

console.log("found at", linearSearch([14, 3, 27, 9, 31], 9));
console.log("found at", linearSearch([14, 3, 27], 50));`,
  quiz: [
    ask("What must be true about the list before a linear search?", ["It must be sorted", "Nothing special: any order works", "It must have no repeated values"], 1, "Every item can be checked, so the order does not matter."),
    ask("What is the worst case time of linear search?", ["`O(1)`", "`O(log n)`", "`O(n)`"], 2, "It may have to check all `n` items."),
    ask("What does this lesson's function return when the value is missing?", ["`-1`", "`0`", "`false`"], 0, "`-1` is never a real index. `0` is the first position."),
    ask("The list is `[4, 7, 4]` and you search for `4`. What does the function return?", ["`2`", "`0`", "`[0, 2]`"], 1, "It stops at the first match."),
  ],
};

export default lesson;
