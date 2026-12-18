import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "DSA cheat sheet",
  minutes: 9,
  body: [
    { definition: "A cheat sheet is one page with the data structures and algorithms of this course, what each operation costs, and when to use which. Keep it open while you solve problems." },

    { heading: "Big-O, fastest first" },
    {
      table: [
        ["Big-O", "Name", "Example"],
        ["`O(1)`", "Constant", "Read `list[i]`"],
        ["`O(log n)`", "Logarithmic", "Binary search"],
        ["`O(n)`", "Linear", "One loop over the input"],
        ["`O(n log n)`", "Linearithmic", "Merge sort"],
        ["`O(n²)`", "Quadratic", "A loop inside a loop"],
        ["`O(2^n)`", "Exponential", "All subsets"],
        ["`O(n!)`", "Factorial", "All orders of the items"],
      ],
    },

    { heading: "Work out the Big-O" },
    {
      table: [
        ["Code shape", "Big-O"],
        ["A fixed number of steps", "`O(1)`"],
        ["One loop over `n` items", "`O(n)`"],
        ["Two loops, one after the other", "`O(n)`. Add, then drop the constant"],
        ["A loop inside a loop", "`O(n²)`. Multiply"],
        ["A loop where `i *= 2`, or the input halves", "`O(log n)`"],
        ["A loop over `n` items with a halving loop inside", "`O(n log n)`"],
        ["Recursion with two calls each time", "`O(2^n)`"],
      ],
    },
    "Keep only the fastest-growing part and drop the numbers in front: `5n² + 2n + 36` is `O(n²)`.",

    { heading: "Arrays" },
    {
      table: [
        ["Code", "What it does", "Time"],
        ["`list[i]`", "Reads or changes one position", "`O(1)`"],
        ["`list.push(x)`", "Adds at the end", "`O(1)` on average"],
        ["`list.pop()`", "Removes from the end", "`O(1)`"],
        ["`list.splice(i, 0, x)`", "Inserts at position `i`", "`O(n)`"],
        ["`list.splice(i, 1)`", "Deletes position `i`", "`O(n)`"],
        ["`list.indexOf(x)`", "Searches from the front", "`O(n)`"],
        ["`list.sort((a, b) => a - b)`", "Sorts numbers, smallest first", "`O(n log n)`"],
      ],
    },

    { heading: "Stacks and queues" },
    {
      table: [
        ["Code", "What it does", "Time"],
        ["`stack.push(x)`", "Puts `x` on top", "`O(1)` on average"],
        ["`stack.pop()`", "Takes the top item", "`O(1)`"],
        ["`stack.at(-1)`", "Looks at the top item", "`O(1)`"],
        ["`queue.push(x)`", "Adds at the back", "`O(1)` on average"],
        ["`queue.shift()`", "Takes the front item", "`O(n)` in the worst case"],
        ["`queue[head++]`", "Takes the front item with a `head` index", "`O(1)`"],
      ],
    },
    "A stack is LIFO: last in, first out. A queue is FIFO: first in, first out.",

    { heading: "Linked lists" },
    {
      table: [
        ["Operation", "Linked list", "Array"],
        ["Read the item at a position", "`O(n)`", "`O(1)`"],
        ["Search for a value", "`O(n)`", "`O(n)`"],
        ["Add or remove at the front", "`O(1)`", "`O(n)`"],
        ["Add at the end", "`O(1)` with a tail link", "`O(1)` on average"],
        ["Insert after a node you hold", "`O(1)`", "`O(n)`"],
        ["Delete a node you hold", "`O(1)` in a doubly linked list", "`O(n)`"],
      ],
    },

    { heading: "Hash maps and sets" },
    {
      table: [
        ["Code", "What it does", "Time on average"],
        ["`map.set(key, value)`", "Adds or changes a pair", "`O(1)`"],
        ["`map.get(key)`", "Reads the value of a key", "`O(1)`"],
        ["`map.has(key)`", "Is the key there?", "`O(1)`"],
        ["`map.delete(key)`", "Removes a pair", "`O(1)`"],
        ["`set.add(x)`", "Adds a value, with no repeats", "`O(1)`"],
        ["`set.has(x)`", "Have I seen `x` before?", "`O(1)`"],
      ],
    },

    { heading: "Trees, heaps and tries" },
    {
      table: [
        ["Structure", "Operation", "Time"],
        ["Binary search tree, balanced", "Search, insert, delete", "`O(log n)`"],
        ["Binary search tree, a chain", "Search, insert, delete", "`O(n)`"],
        ["AVL tree", "Search, insert, delete", "`O(log n)`, always"],
        ["Min-heap", "Look at the smallest", "`O(1)`"],
        ["Min-heap", "Add an item, remove the smallest", "`O(log n)`"],
        ["Min-heap", "Build from an array (heapify)", "`O(n)`"],
        ["Trie", "Insert or search a word of length `L`", "`O(L)`"],
      ],
    },

    { heading: "Tree traversal orders" },
    {
      table: [
        ["Order", "Visits", "Use it to"],
        ["Pre-order", "Node, left, right", "Copy or save a tree"],
        ["In-order", "Left, node, right", "Read a binary search tree in sorted order"],
        ["Post-order", "Left, right, node", "Give a parent the answers of its children"],
        ["Level order", "Level by level, with a queue", "Find the nearest matching node"],
      ],
    },

    { heading: "Searching" },
    {
      table: [
        ["Algorithm", "Needs", "Time"],
        ["Linear search", "Nothing. Works on any list", "`O(n)`"],
        ["Binary search", "A sorted array", "`O(log n)`"],
        ["Hash map lookup", "The data in a `Map` or `Set`", "`O(1)` on average"],
        ["Naive string search", "A text of length `n`, a pattern of length `m`", "`O(n × m)` in the worst case"],
        ["KMP string search", "The same, and an `lps` table", "`O(n + m)`"],
      ],
    },

    { heading: "Sorting" },
    {
      table: [
        ["Algorithm", "Best", "Average", "Worst", "Extra space", "Stable"],
        ["Bubble sort (stops early)", "`O(n)`", "`O(n²)`", "`O(n²)`", "`O(1)`", "Yes"],
        ["Selection sort", "`O(n²)`", "`O(n²)`", "`O(n²)`", "`O(1)`", "No"],
        ["Insertion sort", "`O(n)`", "`O(n²)`", "`O(n²)`", "`O(1)`", "Yes"],
        ["Merge sort", "`O(n log n)`", "`O(n log n)`", "`O(n log n)`", "`O(n)`", "Yes"],
        ["Quick sort", "`O(n log n)`", "`O(n log n)`", "`O(n²)`", "`O(log n)` on average", "No"],
        ["Heap sort", "`O(n log n)`", "`O(n log n)`", "`O(n log n)`", "`O(1)`", "No"],
      ],
    },
    "Counting sort is different. It does not compare items. It takes `O(n + k)` time, where `k` is the size of the range of values.",

    { heading: "Which sort to use" },
    {
      table: [
        ["Situation", "Use"],
        ["Everyday code", "The built-in `sort`"],
        ["A short list, or one that is nearly sorted", "Insertion sort"],
        ["Equal items must keep their order", "Merge sort"],
        ["Fast on average, little extra memory", "Quick sort"],
        ["Always `O(n log n)`, almost no extra memory", "Heap sort"],
        ["Whole numbers in a small range", "Counting sort"],
      ],
    },

    { heading: "Graph algorithms" },
    {
      table: [
        ["Algorithm", "Use it for", "Time"],
        ["BFS", "Fewest edges from the start", "`O(V + E)`"],
        ["DFS", "Explore everything, find paths and connected parts", "`O(V + E)`"],
        ["Topological sort", "Order tasks that depend on other tasks", "`O(V + E)`"],
        ["Dijkstra, with a min-heap", "Shortest path, weights zero or more", "`O((V + E) log V)`"],
        ["Bellman-Ford", "Shortest path with negative weights", "`O(V × E)`"],
        ["Kruskal", "Minimum spanning tree", "`O(E log E)`"],
        ["Union-Find", "Are two nodes in the same group?", "Almost `O(1)`"],
      ],
    },
    "`V` is the number of nodes (vertices) and `E` is the number of edges. An adjacency list takes `O(V + E)` space. An adjacency matrix takes `O(V²)`.",

    { heading: "Array techniques" },
    {
      table: [
        ["Clue in the problem", "Technique", "Time"],
        ["Sorted array, find a pair", "Two pointers", "`O(n)`"],
        ["Longest or shortest run of neighbours", "Sliding window", "`O(n)`"],
        ["Many range sums", "Prefix sums", "`O(n)` to build, `O(1)` to ask"],
        ["Have I seen this before? Count things", "Hash map or set", "`O(n)` on average"],
        ["Smallest or largest, again and again", "Heap", "`O(log n)` per step"],
      ],
    },

    { heading: "Ways to solve a problem" },
    {
      table: [
        ["Technique", "Idea", "Use it when"],
        ["Recursion", "A function calls itself on a smaller input", "The problem is made of smaller copies of itself"],
        ["Backtracking", "Choose, explore, undo the choice", "You need every subset, order or combination"],
        ["Dynamic programming", "Save each small answer and reuse it", "The same small problems repeat"],
        ["Greedy", "Take the best choice now", "You can show that the best choice now is safe"],
        ["Bit manipulation", "Work with the `0` and `1` bits", "You store yes or no flags, or test for a power of two"],
      ],
    },
    { note: "Before you write code, say the Big-O of your idea. If the input can hold a million items, `O(n²)` is too slow and you need `O(n log n)` or better." },
  ],
  code: `// Several rows of the sheet in one program.
// Change the marks, or search for a mark that is not there.
const marks = [72, 45, 90, 58, 83];

// stack: last in, first out
const stack = [];
for (const mark of marks) stack.push(mark);
console.log("stack pop:", stack.pop());

// queue: first in, first out, with a head index
const queue = [...marks];
let head = 0;
console.log("queue front:", queue[head++]);

// hash map: count things in O(1) on average
const counts = new Map();
for (const letter of "banana") counts.set(letter, (counts.get(letter) ?? 0) + 1);
console.log("a appears", counts.get("a"), "times");

// sort in O(n log n), then binary search in O(log n)
const sorted = [...marks].sort((a, b) => a - b);

function binarySearch(list, target) {
  let low = 0;
  let high = list.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (list[mid] === target) return mid;
    if (list[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

console.log(sorted);
console.log("83 is at index", binarySearch(sorted, 83));`,
  quiz: [
    ask("Which is the fastest for a large input?", ["`O(n log n)`", "`O(log n)`", "`O(n)`"], 1, "Halving the input each step needs the fewest steps of the three."),
    ask("You need the fewest edges between two nodes of a graph. Which algorithm fits?", ["DFS", "Bellman-Ford", "BFS"], 2, "BFS visits nodes in order of their distance from the start."),
    ask("Which sort is `O(n log n)` in the worst case and stable?", ["Merge sort", "Quick sort", "Heap sort"], 0, "Quick sort can fall to `O(n²)`, and heap sort is not stable."),
  ],
};

export default lesson;
