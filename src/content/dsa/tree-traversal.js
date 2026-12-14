import { ask } from "@/content/ask";

const lesson = {
  id: "tree-traversal",
  title: "Tree traversal",
  minutes: 8,
  body: [
    { definition: "Tree traversal means visiting every node of a tree exactly once, in a chosen order." },
    "Traversal means visiting every node. The order decides what you get.",
    "Depth-first orders go down one branch before the next. Level order goes across the tree, one level at a time.",
    {
      table: [
        ["Order", "Visits"],
        ["Pre-order", "Node, left, right"],
        ["In-order", "Left, node, right"],
        ["Post-order", "Left, right, node"],
        ["Level order", "Top level first, each level left to right"],
      ],
    },
    "In a binary search tree, in-order gives the values sorted.",

    {
      tree: [8, [3, 1, 6], 10],
      caption: "Pre-order: 8 3 1 6 10. In-order: 1 3 6 8 10. Post-order: 1 6 3 10 8. Level order: 8 3 10 1 6.",
    },

    { heading: "How it works" },
    {
      list: [
        "For depth-first orders, start at the root and use recursion.",
        "If the node is empty, return at once.",
        "Visit the left subtree, then the right subtree.",
        "Record the node before, between or after those two steps. That choice gives the order.",
        "For level order, use a queue: take a node out, record it and add its children.",
      ],
    },

    {
      steps: {
        lanes: ["Stack (nodes to come back to)", "Visited, in order"],
        stack: [0],
        frames: [
          { lanes: [[], []], note: "In-order means left, node, right. The stack holds nodes we have to come back to." },
          { lanes: [["8"], []], mark: [8], note: "Go left from the top. Put 8 on the stack to come back to it." },
          { lanes: [["8", "3"], []], mark: [3], note: "Go left from the top. Put 3 on the stack to come back to it." },
          { lanes: [["8", "3", "1"], []], mark: [1], note: "Go left from the top. Put 1 on the stack to come back to it." },
          { lanes: [["8", "3"], ["1"]], mark: [1], note: "Nothing is left of 1. Take it off the stack and visit it." },
          { lanes: [["8"], ["1", "3"]], mark: [3], note: "Nothing is left of 3. Take it off the stack and visit it." },
          { lanes: [["8", "6"], ["1", "3"]], mark: [6], note: "After 3, go to its right child, 6. Put 6 on the stack." },
          { lanes: [["8"], ["1", "3", "6"]], mark: [6], note: "Nothing is left of 6. Take it off the stack and visit it." },
          { lanes: [[], ["1", "3", "6", "8"]], mark: [8], note: "Nothing is left of 8. Take it off the stack and visit it." },
          { lanes: [["10"], ["1", "3", "6", "8"]], mark: [10], note: "After 8, go to its right child, 10. Put 10 on the stack." },
          { lanes: [[], ["1", "3", "6", "8", "10"]], mark: [10], note: "Nothing is left of 10. Take it off the stack and visit it." },
        ],
      },
    },

    "For level order, a queue does the same job. A node is visited, and its children wait at the back of the line.",
    {
      steps: {
        lanes: ["Queue", "Visited, in order"],
        frames: [
          { lanes: [[8], []], mark: [8], note: "Level order uses a queue. Start with the top node, 8, in the queue." },
          { lanes: [[3, 10], [8]], mark: [8], note: "Take 8 out and visit it. Add its children 3 and 10 to the back of the queue." },
          { lanes: [[10, 1, 6], [8, 3]], mark: [3], note: "Take 3 out and visit it. Add its children 1 and 6 to the back of the queue." },
          { lanes: [[1, 6], [8, 3, 10]], mark: [10], note: "Take 10 out and visit it. It has no children, so nothing is added." },
          { lanes: [[6], [8, 3, 10, 1]], mark: [1], note: "Take 1 out and visit it. It has no children, so nothing is added." },
          { lanes: [[], [8, 3, 10, 1, 6]], mark: [6], note: "Take 6 out and visit it. It has no children, so nothing is added." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `function visit(node) {
  if (!node) return;
  // pre-order: use node.value here
  visit(node.left);
  // in-order: use node.value here
  visit(node.right);
  // post-order: use node.value here
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`if (!node) return`", "The base case: there is nothing to visit"],
        ["`visit(node.left)`", "Handles the whole left subtree"],
        ["`visit(node.right)`", "Handles the whole right subtree"],
        ["Position of your code", "Decides pre-order, in-order or post-order"],
      ],
    },

    { heading: "Which order to use" },
    {
      list: [
        "Pre-order: to copy or save a tree, because parents come before children.",
        "In-order: to read a binary search tree from smallest to largest.",
        "Post-order: when a parent needs answers from its children, such as a folder size.",
        "Level order: to work level by level or find the nearest matching node.",
      ],
    },

    { heading: "Examples" },
    "Moving one line changes pre-order into post-order.",
    {
      code: `const tree = {
  value: 8,
  left: { value: 3, left: { value: 1 }, right: { value: 6 } },
  right: { value: 10 },
};

const pre = [];
const post = [];

function visit(node) {
  if (!node) return;
  pre.push(node.value);
  visit(node.left);
  visit(node.right);
  post.push(node.value);
}

visit(tree);
console.log(pre);
console.log(post);`,
      output: "[8,3,1,6,10]\n[1,6,3,10,8]",
    },
    "Level order handles one whole level in each turn of the outer loop.",
    {
      code: `const tree = {
  value: 8,
  left: { value: 3, left: { value: 1 }, right: { value: 6 } },
  right: { value: 10 },
};

let level = [tree];
const result = [];

while (level.length) {
  result.push(level.map((node) => node.value));
  level = level.flatMap((node) => [node.left, node.right].filter(Boolean));
}

console.log(result);`,
      output: "[[8],[3,10],[1,6]]",
    },
    "A sum works in post-order: get the totals of the children, then add the node.",
    {
      code: `const tree = { value: 5, left: { value: 2 }, right: { value: 4, left: { value: 1 } } };

function total(node) {
  if (!node) return 0;
  const left = total(node.left);
  const right = total(node.right);
  return left + right + node.value;
}

console.log(total(tree));`,
      output: "12",
    },

    { heading: "Time and space complexity" },
    "`h` is the height of the tree and `w` is the number of nodes on its widest level.",
    {
      table: [
        ["Traversal", "Time", "Extra space while visiting"],
        ["Pre-order", "`O(n)`", "`O(h)`"],
        ["In-order", "`O(n)`", "`O(h)`"],
        ["Post-order", "`O(n)`", "`O(h)`"],
        ["Level order", "`O(n)`", "`O(w)`"],
      ],
    },
    "The height is about `log n` in a balanced tree and `n` in a chain. Keeping all the values in a result list takes another `O(n)`.",

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the check for an empty node, which throws a `TypeError`.",
        "Expecting in-order to give sorted values in a tree that is not a binary search tree.",
        "Using a stack for level order. It needs a queue, or one list for each level.",
        "Forgetting to pass the result list down in the recursive calls.",
      ],
    },
    { note: "The names pre, in and post tell you when the node is visited: before, between or after its children." },
  ],
  code: `const tree = {
  value: 8,
  left: { value: 3, left: { value: 1 }, right: { value: 6 } },
  right: { value: 10 },
};

function inOrder(node, out = []) {
  if (!node) return out;
  inOrder(node.left, out);
  out.push(node.value);
  inOrder(node.right, out);
  return out;
}

console.log(inOrder(tree));`,
  quiz: [
    ask("Which order sorts a search tree?", ["In-order", "Pre-order"], 0, "Left (smaller), node, right (larger)."),
    ask("Traversal visits...", ["only the leaves", "every node"], 1, "Each node is seen once."),
    ask("Which order visits a node before its children?", ["Post-order", "In-order", "Pre-order"], 2, "Pre means before."),
    ask("Which structure helps with level-order traversal?", ["A queue", "A stack", "A heap"], 0, "Nodes leave the queue in the order of their levels."),
  ],
};

export default lesson;
