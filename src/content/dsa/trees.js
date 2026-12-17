import { ask } from "@/content/ask";

const lesson = {
  id: "trees",
  title: "Binary search trees",
  minutes: 9,
  body: [
    { definition: "A tree is a structure of nodes where one node is the root and every other node has exactly one parent. A binary search tree is a tree where each node has at most two children, kept in sorted order." },
    "In a binary search tree, smaller values go left and larger values go right.",
    "A node with no children is a leaf. The height of a tree is the number of levels from the root down to the deepest leaf. Each node together with everything below it is a subtree.",
    "Visiting left, then the node, then right (in-order) gives the values sorted. Equal values need a rule. The code in the editor sends them to the right.",

    {
      tree: [50, [30, 20, 40], [70, 60, null]],
      mark: ["50"],
      caption: "50 is the root. Smaller values are on its left and larger values on its right.",
    },

    { heading: "How searching works" },
    {
      list: [
        "Start at the root.",
        "If the value matches the node, you have found it.",
        "If the value is smaller, go to the left child.",
        "If it is larger, go to the right child.",
        "If there is no child to go to, the value is not in the tree.",
        "Inserting walks the same path and places the new node in the empty spot.",
      ],
    },

    { heading: "Syntax" },
    { syntax: `const node = { value: 50, left: null, right: null };

function search(node, target) {
  if (!node) return false;
  if (target === node.value) return true;
  return target < node.value
    ? search(node.left, target)
    : search(node.right, target);
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`value`", "The data in the node"],
        ["`left`", "The subtree with smaller values"],
        ["`right`", "The subtree with larger values"],
        ["`null`", "No child on that side"],
      ],
    },

    { heading: "When to use a binary search tree" },
    {
      list: [
        "You need values kept in order while adding and removing them.",
        "You need the next larger or next smaller value.",
        "You need all values between two limits.",
        "For simple lookup by key, a `Map` is easier and usually faster.",
      ],
    },

    { heading: "Examples" },
    "Searching goes down one path only.",
    {
      code: `const root = {
  value: 50,
  left: { value: 30, left: null, right: null },
  right: { value: 70, left: { value: 60, left: null, right: null }, right: null },
};

function search(node, target) {
  if (!node) return false;
  if (target === node.value) return true;
  return search(target < node.value ? node.left : node.right, target);
}

console.log(search(root, 60));
console.log(search(root, 65));`,
      output: "true\nfalse",
    },
    "The smallest value is found by going left as far as possible, and the largest by going right.",
    {
      code: `const root = {
  value: 50,
  left: { value: 30, left: { value: 20 } },
  right: { value: 70 },
};

let low = root;
while (low.left) low = low.left;

let high = root;
while (high.right) high = high.right;

console.log(low.value, high.value);`,
      output: "20 70",
    },
    "The order of insertion changes the shape. Sorted input makes a long chain.",
    {
      code: `function insert(node, value) {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) node.left = insert(node.left, value);
  else node.right = insert(node.right, value);
  return node;
}

function height(node) {
  if (!node) return 0;
  return 1 + Math.max(height(node.left), height(node.right));
}

const build = (values) => {
  let root = null;
  for (const v of values) root = insert(root, v);
  return root;
};

console.log(height(build([1, 2, 3, 4, 5, 6, 7])));
console.log(height(build([4, 2, 6, 1, 3, 5, 7])));`,
      output: "7\n3",
    },

    { heading: "Time and space complexity" },
    "A balanced tree has about the same number of nodes on each side, so its height is about `log n`.",
    {
      table: [
        ["Operation", "Balanced tree", "Worst case (a chain)"],
        ["Search", "`O(log n)`", "`O(n)`"],
        ["Insert", "`O(log n)`", "`O(n)`"],
        ["Delete", "`O(log n)`", "`O(n)`"],
        ["Smallest or largest", "`O(log n)`", "`O(n)`"],
        ["Visit all values in order", "`O(n)`", "`O(n)`"],
      ],
    },
    "A tree with `n` nodes takes `O(n)` space.",

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking a plain binary search tree stays balanced. It does not do that by itself.",
        "Checking only a node's two children. Every value in the left subtree must be smaller, and every value on the right must not be smaller.",
        "Forgetting to return the node from `insert`, so the new child is lost.",
        "Forgetting to handle an empty node.",
      ],
    },
    { note: "Self-balancing trees, such as AVL and red-black trees, keep the height close to `log n`." },
  ],
  code: `function insert(node, value) {
  if (!node) return { value, left: null, right: null };
  if (value < node.value) node.left = insert(node.left, value);
  else node.right = insert(node.right, value);
  return node;
}

function inOrder(node, out = []) {
  if (!node) return out;
  inOrder(node.left, out);
  out.push(node.value);
  inOrder(node.right, out);
  return out;
}

let root = null;
for (const v of [50, 30, 70, 20, 40, 60]) root = insert(root, v);

console.log(inOrder(root));`,
  quiz: [
    ask("Where do smaller values go?", ["Left", "Right", "At the root"], 0, "Larger values go right."),
    ask("In-order traversal gives values in what order?", ["Random", "Sorted", "Reversed"], 1, "Left, node, right."),
    ask("You insert 1, 2, 3, 4, 5 in order into a plain binary search tree. What shape do you get?", ["A balanced tree", "One long chain", "A tree with one level"], 1, "Each new value is larger, so it always goes right."),
    ask("What is a node with no children called?", ["A leaf", "The root", "A parent"], 0, "Leaves are the ends of the tree."),
  ],
};

export default lesson;
