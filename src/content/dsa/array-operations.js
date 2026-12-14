import { ask } from "@/content/ask";

const lesson = {
  id: "array-operations",
  title: "Array operations",
  minutes: 10,
  body: [
    { definition: "An array is a list of items stored side by side, where each item has a numbered position called its index." },
    "The main operations on an array are traversal (visiting every item), insertion, deletion and searching. Sorting is another common one.",
    "The items sit next to each other in memory, so the computer can work out where index `i` is and jump straight to it.",
    {
      cells: [7, 9, 11, "", ""],
      caption: "Room for 5 items, 3 in use. The capacity is 5 and the size is 3.",
    },
    "In C, an array has a fixed capacity: `int a[100]` has room for 100 numbers. You may use only 60 of them, but you can never go past 100. A normal JavaScript array grows by itself. A typed array such as `Int32Array` has a fixed length and uses 4 bytes for each number.",

    { heading: "Syntax" },
    { syntax: `for (let i = 0; i < list.length; i++) list[i];  // traverse
list.splice(index, 0, item);                    // insert
list.splice(index, 1);                          // delete
list.indexOf(item);                             // search
list.sort((a, b) => a - b);                     // sort` },
    {
      table: [
        ["Part", "What it means"],
        ["`list[i]`", "The item at index `i`. The first index is 0"],
        ["`splice(index, 0, item)`", "Puts `item` at `index` and removes nothing"],
        ["`splice(index, 1)`", "Removes one item at `index`"],
        ["`indexOf(item)`", "The index of the item, or `-1`"],
      ],
    },
    "`splice` is one line, but inside it still has to move items. The sections below show how.",

    { heading: "Insertion" },
    "To insert in the middle, first make room. Move the items one place to the right, starting with the last one. Then write the new item. The array needs a free place for this.",
    { cells: [1, 9, 11, 13, ""], mark: [4], caption: "Before: we want to put 10 at index 2." },
    { cells: [1, 9, 10, 11, 13], mark: [2], caption: "After: 11 and 13 moved right to keep the order." },
    {
      steps: {
        frames: [
          { cells: [1, 9, 11, 13, ""], note: "We want to put 10 at index 2. The last place is free." },
          { cells: [1, 9, 11, "", 13], mark: [13], note: "Move 13 one place to the right, into the free place." },
          { cells: [1, 9, "", 11, 13], mark: [11], note: "Move 11 one place to the right. Now index 2 is free." },
          { cells: [1, 9, 10, 11, 13], mark: [10], note: "Write 10 at index 2. The order is kept." },
        ],
      },
    },
    "If any position will do, add the item at the end. Nothing has to move.",

    { heading: "Deletion" },
    "Removing an item leaves a hole. Move every item after it one place to the left.",
    { cells: [1, 9, 11, 13, 8], mark: [2], caption: "Before: delete 11 at index 2." },
    { cells: [1, 9, 13, 8, ""], mark: [2], caption: "After: 13 and 8 moved left." },
    {
      steps: {
        frames: [
          { cells: [1, 9, 11, 13, 8], mark: [11], note: "Delete 11, which is at index 2." },
          { cells: [1, 9, "", 13, 8], note: "Remove 11. This leaves a hole at index 2." },
          { cells: [1, 9, 13, "", 8], mark: [13], note: "Move 13 one place to the left, into the hole." },
          { cells: [1, 9, 13, 8, ""], mark: [8], note: "Move 8 one place to the left. The hole is now at the end." },
        ],
      },
    },
    "If the order does not matter, move the last item into the hole instead. That is one step.",

    { heading: "Searching and sorting" },
    "To search, check the items one by one until you find the value. If the array is sorted, binary search is much faster. Sorting means arranging the items from small to large or large to small.",
    { cells: [12, 7, 18, 1, 8], caption: "An unsorted array." },
    { cells: [1, 7, 8, 12, 18], caption: "The same array sorted." },

    { heading: "Examples" },
    "Traversal visits each item once.",
    {
      code: `const list = [7, 9, 11];

for (let i = 0; i < list.length; i++) {
  console.log(i, list[i]);
}`,
      output: "0 7\n1 9\n2 11",
    },
    "Insertion by hand. `size` is how many places are in use.",
    {
      code: `function insert(list, size, index, value, capacity) {
  if (size >= capacity) return size; // no room
  for (let i = size - 1; i >= index; i--) list[i + 1] = list[i];
  list[index] = value;
  return size + 1;
}

const list = [1, 9, 11, 13];
const size = insert(list, 4, 2, 10, 100);

console.log(list, size);`,
      output: "[1,9,10,11,13] 5",
    },
    "Deletion by hand, first keeping the order, then with the quick trick.",
    {
      code: `function remove(list, index) {
  for (let i = index; i < list.length - 1; i++) list[i] = list[i + 1];
  list.pop();
}

function removeQuick(list, index) {
  list[index] = list[list.length - 1];
  list.pop();
}

const a = [1, 9, 11, 13, 8];
const b = [1, 9, 11, 13, 8];
remove(a, 2);
removeQuick(b, 2);

console.log(a);
console.log(b);`,
      output: "[1,9,13,8]\n[1,9,8,13]",
    },
    "A fixed length typed array does not grow. Writing past the end is ignored.",
    {
      code: `const fixed = new Int32Array(3);
fixed[0] = 7;
fixed[5] = 99;

console.log(fixed.length, fixed[5]);
console.log(fixed.byteLength, "bytes");`,
      output: "3 undefined\n12 bytes",
    },

    { heading: "Time complexity" },
    {
      table: [
        ["Operation", "Time", "Why"],
        ["Read or change index `i`", "`O(1)`", "Jump straight there"],
        ["Traverse", "`O(n)`", "Visit every item"],
        ["Add at the end", "`O(1)` on average", "Nothing moves"],
        ["Insert at the front or middle", "`O(n)`", "Items shift right"],
        ["Delete from the end", "`O(1)`", "Nothing moves"],
        ["Delete from the front or middle", "`O(n)`", "Items shift left"],
        ["Search, unsorted", "`O(n)`", "Check one by one"],
        ["Search, sorted", "`O(log n)`", "Binary search"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Shifting from the wrong side during insertion. Start from the last item, or you overwrite values.",
        "Reading `list[list.length]`. The last index is `list.length - 1`.",
        "Using the quick deletion trick when the order matters.",
        "Calling `splice` inside a big loop and expecting it to be free.",
      ],
    },
    { note: "Arrays are great for reading by position. They are weaker when items are often added or removed at the front." },
  ],
  code: `const list = [1, 9, 11, 13];

list.splice(2, 0, 10);       // insert 10 at index 2
console.log(list);

list.splice(0, 1);           // delete the first item
console.log(list);

console.log(list.indexOf(11), list.indexOf(50));
console.log(list.toSorted((a, b) => b - a));`,
  quiz: [
    ask("What is traversal?", ["Visiting every item once", "Removing an item", "Putting items in order"], 0, "You go through the whole array."),
    ask("To insert in the middle of an array, what must happen first?", ["The array is sorted", "Later items shift one place right", "The last item is deleted"], 1, "This makes room and keeps the order."),
    ask("What is the cost of reading `list[500]`?", ["`O(n)`", "`O(log n)`", "`O(1)`"], 2, "The computer jumps straight to the position."),
    ask("When can you fill a deleted place with the last item?", ["When the order does not matter", "Always", "Never"], 0, "It changes the order of the items."),
  ],
};

export default lesson;
