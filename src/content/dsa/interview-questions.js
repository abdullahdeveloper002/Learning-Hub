import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "DSA interview questions",
  minutes: 10,
  body: [
    "These are questions that junior developers are often asked about data structures and algorithms. Cover the answer, say your own answer out loud, then compare. For every answer, try to add the Big-O without looking.",

    { heading: "Basics and Big-O" },
    {
      qa: [
        ["What is a data structure? What is an algorithm?", "A data structure is a way of arranging data so a program can use it well, such as an array or a tree. An algorithm is a list of steps that solves a problem, such as binary search."],
        ["What is Big-O notation?", "It describes how the number of steps grows as the input gets bigger. `O(n)` means the steps grow in line with the input. `O(1)` means they stay the same."],
        ["What is the difference between time complexity and space complexity?", "Time complexity is about the number of steps. Space complexity is about the extra memory. Often you can spend one to save the other."],
        ["Why do we usually give the worst case?", "The worst case is a promise: the algorithm is never slower than that. The best case may almost never happen, so it tells you little."],
        ["Put these in order, fastest first: `O(n)`, `O(1)`, `O(n²)`, `O(log n)`, `O(n log n)`.", "`O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`."],
      ],
    },

    { heading: "Arrays, linked lists, stacks and queues" },
    {
      qa: [
        ["What is the difference between an array and a linked list?", "An array keeps its items side by side, so reading position `i` is `O(1)`, but inserting at the front is `O(n)`. A linked list keeps nodes joined by links, so adding at the front is `O(1)`, but reaching position `i` is `O(n)`."],
        ["What is the difference between a stack and a queue?", "A stack is last in, first out, like a pile of plates. A queue is first in, first out, like a line of people. Undo uses a stack. Jobs waiting for a printer use a queue."],
        ["How do you check that the brackets in a text are balanced?", "Use a stack. Push every opening bracket. For a closing bracket, pop and check that the two match. At the end the stack must be empty. Time is `O(n)`."],
        ["How do you find out if a linked list has a cycle?", "Walk it with two references. One moves one node at a time, the other moves two. If the list has a cycle, the fast one meets the slow one. If the fast one reaches `null`, there is no cycle."],
        ["How do you reverse a linked list?", "Walk the list once and turn each link around. Keep three references: the node before, the current node and the node after. Time is `O(n)` and extra space is `O(1)`."],
      ],
    },
    {
      code: `function reverse(head) {
  let before = null;
  let node = head;
  while (node) {
    const after = node.next; // save the rest of the list
    node.next = before;      // turn the link around
    before = node;
    node = after;
  }
  return before; // the new head
}

const list = { value: 1, next: { value: 2, next: { value: 3, next: null } } };
let node = reverse(list);
const values = [];
while (node) {
  values.push(node.value);
  node = node.next;
}
console.log(values);`,
      output: "[3,2,1]",
    },

    { heading: "Hash maps" },
    {
      qa: [
        ["How does a hash map work?", "A hash function turns the key into a number, and the number picks a place, called a bucket, in an array. To read a key, the map runs the same function and goes straight to that bucket."],
        ["What is a collision?", "Two different keys that land in the same bucket. The map then keeps both in that bucket and compares the keys to find the right one."],
        ["Why is a lookup `O(1)` on average but `O(n)` in the worst case?", "Usually a bucket holds very few keys, so the map finds yours in a few steps. If many keys land in one bucket, it has to check them one by one."],
        ["Given a list of numbers and a target, how do you find two numbers that add up to the target?", "Trying every pair is `O(n²)`. With a hash map it is `O(n)`: for each number, check if `target - number` was seen before, then store the number."],
      ],
    },
    {
      code: `function twoSum(numbers, target) {
  const seen = new Set();
  for (const number of numbers) {
    if (seen.has(target - number)) return [target - number, number];
    seen.add(number);
  }
  return null;
}

console.log(twoSum([8, 3, 11, 5, 4], 9));
console.log(twoSum([8, 3, 11], 100));`,
      output: "[5,4]\nnull",
    },

    { heading: "Searching and sorting" },
    {
      qa: [
        ["How does binary search work, and what does it need?", "It needs a sorted array. It looks at the middle item and keeps only the half that can hold the target. Each step halves the search, so the time is `O(log n)`."],
        ["What is the difference between merge sort and quick sort?", "Merge sort splits the list in halves, sorts them and merges them. It is always `O(n log n)` but needs `O(n)` extra space. Quick sort puts items on two sides of a pivot. It is `O(n log n)` on average and sorts in place, but its worst case is `O(n²)`."],
        ["When is quick sort `O(n²)`?", "When the pivot is the smallest or largest item again and again, for example the first item of a sorted list. One side is then empty each time. Picking a random pivot makes this very unlikely."],
        ["What is a stable sort?", "A sort that keeps equal items in the order they had before. Merge sort and insertion sort are stable. Quick sort and heap sort are not."],
      ],
    },

    { heading: "Trees and graphs" },
    {
      qa: [
        ["What is a binary search tree?", "A tree where each node has at most two children. Smaller values go to the left of a node and larger values go to the right. Search, insert and delete are `O(log n)` when the tree is balanced."],
        ["Why does it matter that a tree is balanced?", "If values arrive in sorted order, a plain binary search tree becomes one long chain and every operation is `O(n)`. A balanced tree, such as an AVL tree, keeps its height near `log n`."],
        ["What are pre-order, in-order and post-order?", "Three orders for visiting a tree. Pre-order visits the node before its children. In-order visits the left side, the node, then the right side. Post-order visits the node after its children. In-order gives the values of a binary search tree in sorted order."],
        ["What is the difference between BFS and DFS?", "BFS visits the nearest nodes first and uses a queue. It finds the path with the fewest edges. DFS follows one path as far as it can and uses recursion or a stack. Both are `O(V + E)`."],
        ["What is a heap used for?", "For getting the smallest or the largest item again and again. Reading it is `O(1)`, and adding or removing is `O(log n)`. Priority queues and the `k` largest items are common uses."],
      ],
    },

    { heading: "Techniques" },
    {
      qa: [
        ["What is recursion, and what is a base case?", "Recursion is a function that calls itself on a smaller input. The base case is the input that is answered without another call. Without it the calls never stop and the call stack overflows."],
        ["What is dynamic programming?", "A way to solve a problem made of smaller problems that repeat. You solve each small problem once, save the answer and reuse it. Memoization does this from the top with recursion. Tabulation fills a table from the smallest problem up."],
        ["What is a greedy algorithm?", "It takes the choice that looks best right now and never goes back. It is fast, but it is right only when you can show that the best choice now leads to the best answer in the end."],
        ["What is the two pointers technique?", "Two positions move through an array, often one from each end of a sorted array. It can find a pair with a given sum in `O(n)` in place of the `O(n²)` of trying every pair."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Repeat the problem in your own words and try one small example by hand.",
        "Ask about the input. Can it be empty? Is it sorted? Can it have repeats?",
        "Say the brute force idea and its Big-O first. Then look for the clue that makes it faster.",
        "Talk while you write. Silence tells the interviewer nothing.",
        "Finish by testing: an empty input, one item, and a normal case.",
      ],
    },
  ],
  code: `// Task: find the first letter that appears only once.
// Count every letter with a Map, then walk the text again. O(n) time.
// Try: change the word, or return the position in place of the letter.
function firstUnique(text) {
  const counts = new Map();
  for (const letter of text) {
    counts.set(letter, (counts.get(letter) ?? 0) + 1);
  }
  for (const letter of text) {
    if (counts.get(letter) === 1) return letter;
  }
  return null;
}

console.log(firstUnique("karachi"));
console.log(firstUnique("level"));
console.log(firstUnique("aabb"));`,
  quiz: [
    ask("Which structure does BFS use to remember what to visit next?", ["A queue", "A stack", "A heap"], 0, "First in, first out gives the nearest nodes first."),
    ask("What does binary search need?", ["A linked list", "A hash map", "A sorted array"], 2, "It can only drop a half when the items are in order."),
    ask("What is the average time to read a key from a hash map?", ["`O(n)`", "`O(1)`", "`O(log n)`"], 1, "The hash function leads straight to the bucket."),
  ],
};

export default lesson;
