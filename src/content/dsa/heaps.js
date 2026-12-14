import { ask } from "@/content/ask";

const lesson = {
  id: "heaps",
  title: "Heaps",
  minutes: 9,
  body: [
    { definition: "A heap is a binary tree, usually stored in an array, where every parent is in order with its children. In a min-heap no parent is larger than its children." },
    "A heap is a tree kept in an array where each parent is smaller than or equal to its children (a min-heap). The smallest item is always first. A max-heap is the opposite: the largest item is first.",
    "Adding an item and removing the first item cost `O(log n)`. Heaps are used for priority queues, where the most important item leaves first.",
    "A heap is not fully sorted. Only each parent and its children are in order. JavaScript has no built-in heap, so you write one.",

    { tree: [1, [4, 9, 8], 7], mark: ["1"], caption: "A min-heap: every parent is no larger than its children." },
    { cells: [1, 4, 7, 9, 8], mark: [0], caption: "The same heap stored in an array, read level by level." },

    { heading: "How it works" },
    {
      list: [
        "The tree is filled level by level, from left to right, so the array has no gaps.",
        "To add, put the item at the end.",
        "While it is smaller than its parent, swap them. This is called sifting up.",
        "To remove the smallest, take the item at index 0 and move the last item to the front.",
        "While it is larger than a child, swap it with the smaller child. This is called sifting down.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [1, 4, 7, 9, 8], mark: [1], note: "A min-heap in an array. The smallest item, 1, is always first." },
          { cells: [1, 4, 7, 9, 8, 2], mark: [2], note: "Add 2: put it at the end of the array." },
          { cells: [1, 4, 2, 9, 8, 7], mark: [2, 7], note: "2 is smaller than its parent 7. Swap them. This is sifting up." },
          { cells: [1, 4, 2, 9, 8, 7], mark: [1, 2], note: "2 is not smaller than its parent 1, so it stays. The heap is fixed." },
          { cells: [7, 4, 2, 9, 8], mark: [7], note: "Remove the smallest, 1. Move the last item, 7, to the front." },
          { cells: [2, 4, 7, 9, 8], mark: [7, 2], note: "7 is larger than its smaller child 2. Swap them. This is sifting down." },
          { cells: [2, 4, 7, 9, 8], mark: [7], note: "7 is not larger than a child any more. The heap is fixed. The smallest, 2, is first again." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const parent = Math.floor((i - 1) / 2);
const left = 2 * i + 1;
const right = 2 * i + 2;

// sift up after adding at index i
while (i > 0) {
  const parent = Math.floor((i - 1) / 2);
  if (heap[parent] <= heap[i]) break;
  [heap[parent], heap[i]] = [heap[i], heap[parent]];
  i = parent;
}` },
    {
      table: [
        ["Index", "Meaning"],
        ["`i`", "A node"],
        ["`Math.floor((i - 1) / 2)`", "Its parent"],
        ["`2i + 1`", "Left child"],
        ["`2i + 2`", "Right child"],
      ],
    },

    { heading: "When to use a heap" },
    {
      list: [
        "You often need the smallest or largest item while new items keep arriving.",
        "Priority queues, such as urgent tasks first.",
        "Finding the `k` largest items without sorting everything.",
        "Shortest paths in a graph with weights (Dijkstra's algorithm).",
      ],
    },

    { heading: "Examples" },
    "The index formulas find the parent and children of any node.",
    {
      code: `const heap = [1, 4, 7, 9, 8];
const i = 1; // the node holding 4

console.log("parent:", heap[Math.floor((i - 1) / 2)]);
console.log("children:", heap[2 * i + 1], heap[2 * i + 2]);`,
      output: "parent: 1\nchildren: 9 8",
    },
    "This min-heap can add items and remove them again, smallest first.",
    {
      code: `function push(heap, value) {
  let i = heap.push(value) - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (heap[parent] <= heap[i]) break;
    [heap[parent], heap[i]] = [heap[i], heap[parent]];
    i = parent;
  }
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;

  heap[0] = last;
  let i = 0;
  while (true) {
    const left = 2 * i + 1;
    const right = left + 1;
    let smallest = i;
    if (left < heap.length && heap[left] < heap[smallest]) smallest = left;
    if (right < heap.length && heap[right] < heap[smallest]) smallest = right;
    if (smallest === i) return top;
    [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
    i = smallest;
  }
}

const heap = [];
for (const n of [5, 3, 8, 1]) push(heap, n);

const order = [];
while (heap.length) order.push(pop(heap));
console.log(order);`,
      output: "[1,3,5,8]",
    },
    "You can check the heap rule by comparing every node with its parent.",
    {
      code: `function isMinHeap(list) {
  for (let i = 1; i < list.length; i++) {
    if (list[Math.floor((i - 1) / 2)] > list[i]) return false;
  }
  return true;
}

console.log(isMinHeap([1, 4, 7, 9, 8]));
console.log(isMinHeap([1, 9, 7, 4]));`,
      output: "true\nfalse",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Operation", "Time"],
        ["Look at the smallest", "`O(1)`"],
        ["Add an item", "`O(log n)` in the worst case"],
        ["Remove the smallest", "`O(log n)`"],
        ["Search for any value", "`O(n)`"],
        ["Add `n` items one at a time", "`O(n log n)` in the worst case"],
        ["Turn an existing array into a heap (heapify)", "`O(n)`"],
      ],
    },
    "A heap of `n` items takes `O(n)` space.",

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking the whole array is sorted. Only `heap[0]` is certain to be the smallest.",
        "Removing the first item with `shift`. That breaks the tree. Move the last item to the front and sift down.",
        "Sifting down by swapping with the larger child. Always pick the smaller one in a min-heap.",
        "Using index formulas meant for an array that starts at 1.",
      ],
    },
    { note: "Use a heap when you need the next smallest item again and again. If you need it only once, a single loop is enough." },
  ],
  code: `const heap = [];

function push(value) {
  heap.push(value);
  let i = heap.length - 1;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (heap[parent] <= heap[i]) break;
    [heap[parent], heap[i]] = [heap[i], heap[parent]];
    i = parent;
  }
}

[9, 4, 7, 1, 8].forEach(push);
console.log("smallest:", heap[0]);
console.log(heap);`,
  quiz: [
    ask("Where is the smallest item in a min-heap?", ["At index `0`", "At the end"], 0, "Every parent is smaller than its children."),
    ask("What is the cost of adding one item?", ["`O(n)`", "`O(log n)`"], 1, "It only climbs the height of the tree."),
    ask("What is the index of the left child of the node at index `3`?", ["`6`", "`7`", "`8`"], 1, "`2 × 3 + 1` is `7`."),
    ask("Is the array of a min-heap always fully sorted?", ["No, only each parent and its children are in order", "Yes, always", "Only after removing an item"], 0, "For example `[1, 9, 2]` is a valid min-heap."),
  ],
};

export default lesson;
