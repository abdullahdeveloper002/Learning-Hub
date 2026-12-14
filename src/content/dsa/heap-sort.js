import { ask } from "@/content/ask";

const lesson = {
  id: "heap-sort",
  title: "Heap sort",
  minutes: 10,
  body: [
    { definition: "Heap sort turns the array into a max-heap, then keeps moving the largest item to the end. It sorts in place in `O(n log n)` time." },
    "You already know that a heap always has its largest item first (a max-heap). Heap sort uses that. Take the largest, put it at the back, fix the heap, and take the next largest.",
    "It is as fast as merge sort in the worst case, and it needs almost no extra memory. It is not stable, so equal items may change order.",

    { cells: [9, 5, 8, 1, 3, 2], mark: [0], labels: { 0: "largest" }, caption: "A max-heap in an array. The largest item is always at index 0." },
    { tree: [9, [5, 1, 3], [8, 2]], mark: ["9"], caption: "The same heap as a tree. Every parent is at least as big as its children." },

    { heading: "How it works" },
    {
      list: [
        "Build a max-heap from the array. Start at the last parent and sift each one down.",
        "Swap the first item, the largest, with the last item of the heap.",
        "The largest is now in its final place. Make the heap one item shorter.",
        "Sift the new first item down to fix the heap.",
        "Repeat until the heap has one item.",
      ],
    },
    {
      flow: [["Build the heap", "O(n)"], ["Swap largest to the end", "fix the heap"], ["Shrink the heap", "by one"], ["Repeat", "n - 1 times"]],
      caption: "Heap sort has two phases. The sorted part grows from the right.",
    },
    { cells: [5, 3, 2, 1, 8, 9], braces: [[4, 5, "sorted"], [0, 3, "heap"]], caption: "After two rounds: 9 and 8 are in place, and the rest is still a heap." },

    { heading: "Syntax" },
    { syntax: `function siftDown(a, i, size) {
  while (true) {
    let big = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < size && a[left] > a[big]) big = left;
    if (right < size && a[right] > a[big]) big = right;
    if (big === i) return;
    [a[i], a[big]] = [a[big], a[i]];
    i = big;
  }
}

for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(a, i, n);
for (let end = n - 1; end > 0; end--) {
  [a[0], a[end]] = [a[end], a[0]];
  siftDown(a, 0, end);
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`siftDown`", "Moves an item down until it is larger than both children"],
        ["`size`", "How many items still belong to the heap"],
        ["First loop", "Builds the max-heap, from the last parent up to the root"],
        ["Second loop", "Moves the largest item to `end`, then repairs the smaller heap"],
      ],
    },

    { heading: "When to use heap sort" },
    {
      list: [
        "You need a guaranteed `O(n log n)` time, with no bad case.",
        "Memory is tight, so you cannot copy the array.",
        "You only need the biggest few items. Stop early after `k` rounds.",
        "If you want a stable sort, use merge sort instead. For everyday use, the built-in `sort` is best.",
      ],
    },

    { heading: "Examples" },
    "Sorting a small array. The code copies the array first, so the original stays the same.",
    {
      code: `function heapSort(input) {
  const a = [...input];
  const n = a.length;

  function siftDown(i, size) {
    while (true) {
      let big = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < size && a[left] > a[big]) big = left;
      if (right < size && a[right] > a[big]) big = right;
      if (big === i) return;
      [a[i], a[big]] = [a[big], a[i]];
      i = big;
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n);
  console.log("heap:", a);

  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    siftDown(0, end);
  }
  return a;
}

console.log(heapSort([5, 3, 8, 1, 9, 2]));`,
      output: `heap: [9,5,8,1,3,2]
[1,2,3,5,8,9]`,
    },
    "Stopping after `k` rounds gives the `k` largest items, already in order.",
    {
      code: `function largest(input, k) {
  const a = [...input];
  const n = a.length;

  function siftDown(i, size) {
    while (true) {
      let big = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < size && a[left] > a[big]) big = left;
      if (right < size && a[right] > a[big]) big = right;
      if (big === i) return;
      [a[i], a[big]] = [a[big], a[i]];
      i = big;
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n);
  for (let end = n - 1; end > n - 1 - k; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    siftDown(0, end);
  }
  return a.slice(n - k).reverse();
}

console.log(largest([5, 3, 8, 1, 9, 2], 2));`,
      output: `[9,8]`,
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Case", "Time"],
        ["Best", "`O(n log n)`"],
        ["Average", "`O(n log n)`"],
        ["Worst", "`O(n log n)`"],
      ],
    },
    "Building the heap takes `O(n)`. Then each of the `n` removals costs `O(log n)`. The sort runs in place, so the extra space is `O(1)` (the copy in the examples costs `O(n)`).",
    {
      compare: [
        { title: "Heap sort", tone: "plain", lines: ["Always `O(n log n)`", "Extra space `O(1)`", "Not stable"] },
        { title: "Merge sort", tone: "plain", lines: ["Always `O(n log n)`", "Extra space `O(n)`", "Stable"] },
        { title: "Quick sort", tone: "plain", lines: ["Average `O(n log n)`", "Worst case `O(n²)`", "Not stable"] },
      ],
      caption: "Three fast sorts and how they differ.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using a min-heap and expecting an ascending result. With a max-heap the array comes out in ascending order.",
        "Forgetting to pass the smaller `size` after each swap, so the sorted items get mixed in again.",
        "Starting the build loop at the last index. Start at the last parent, `Math.floor(n / 2) - 1`.",
        "Expecting equal items to keep their order. Heap sort is not stable.",
      ],
    },
    { note: "The main idea is: a heap hands you the biggest item cheaply, so take it out again and again." },
  ],
  code: `const a = [5, 3, 8, 1, 9, 2];
const n = a.length;

function siftDown(i, size) {
  while (true) {
    let big = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < size && a[left] > a[big]) big = left;
    if (right < size && a[right] > a[big]) big = right;
    if (big === i) return;
    [a[i], a[big]] = [a[big], a[i]];
    i = big;
  }
}

for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n);
console.log("max-heap", a);

for (let end = n - 1; end > 0; end--) {
  [a[0], a[end]] = [a[end], a[0]];
  siftDown(0, end);
  console.log("round", n - end, a);
}`,
  quiz: [
    ask("Which heap does heap sort use to sort in ascending order?", ["A max-heap", "A min-heap", "No heap"], 0, "The largest item is moved to the end each round."),
    ask("What is the worst case time of heap sort?", ["`O(n)`", "`O(n log n)`", "`O(n²)`"], 1, "Building is `O(n)` and the `n` removals cost `O(log n)` each."),
    ask("How much extra space does the in-place version need?", ["`O(1)`", "`O(n)`", "`O(n²)`"], 0, "It only swaps items inside the array."),
    ask("Is heap sort stable?", ["Yes", "No"], 1, "Swapping far-apart items can change the order of equal items."),
    ask("After the first swap, where is the largest item?", ["At index `0`", "At the last index of the heap", "In the middle"], 1, "It is moved to the end, which is its final place."),
  ],
};

export default lesson;
