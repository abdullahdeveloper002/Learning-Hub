import { ask } from "@/content/ask";

const lesson = {
  id: "avl-trees",
  title: "AVL trees",
  minutes: 10,
  body: [
    { definition: "An AVL tree is a binary search tree that keeps itself balanced: at every node, the heights of the left and right subtrees differ by at most 1." },
    "A plain binary search tree can turn into a long chain, for example when you insert sorted values. Searching it then takes `O(n)`. An AVL tree fixes its shape after every change, so searching stays `O(log n)`.",
    "The height of a subtree is the number of levels in it. An empty subtree has height 0. The balance factor of a node is the height of its left subtree minus the height of its right subtree.",
    "A balance factor of `-1`, `0` or `1` is fine. At `2` or `-2` the node is repaired with a rotation. A rotation moves a child up and the parent down, and the values stay in sorted order.",
    "The name AVL comes from its inventors, Adelson-Velsky and Landis.",

    { tree: [1, null, [2, null, 3]], caption: "Unbalanced: inserting 1, 2, 3 into a plain tree makes a chain." },
    { tree: [2, 1, 3], caption: "After one left rotation, 2 is on top and the tree is balanced." },

    { heading: "How insertion works" },
    {
      list: [
        "Insert the value as in a normal binary search tree.",
        "Walk back up the same path and update the height of each node.",
        "Check the balance factor of each node on the way.",
        "If a node is out of balance, find which of the four cases it is and rotate.",
        "After an insert, fixing the first unbalanced node is enough to balance the whole tree.",
      ],
    },
    "The four cases are named after the path from the unbalanced node towards the extra height. The numbers in the table are balance factors.",
    {
      table: [
        ["Case", "How to detect it", "How to fix it"],
        ["Left-Left", "Node is `2`, left child is `0` or more", "Rotate the node right"],
        ["Right-Right", "Node is `-2`, right child is `0` or less", "Rotate the node left"],
        ["Left-Right", "Node is `2`, left child is `-1`", "Rotate the left child left, then the node right"],
        ["Right-Left", "Node is `-2`, right child is `1`", "Rotate the right child right, then the node left"],
      ],
    },

    {
      steps: {
        lanes: ["Level 1", "Level 2", "Level 3"],
        frames: [
          { lanes: [[], [], []], note: "Insert 1, then 2, then 3 into an AVL tree. The levels are shown as rows." },
          { lanes: [["1"], [], []], mark: [1], note: "Insert 1. It is the root." },
          { lanes: [["1"], ["2"], []], mark: [2], note: "Insert 2. It is bigger than 1, so it goes to the right of 1." },
          { lanes: [["1"], ["2"], ["3"]], mark: [3, 1], note: "Insert 3. It goes to the right of 2. Now 1 has a balance factor of -2: the right side is too tall." },
          { lanes: [["2"], ["1", "3"], []], mark: [2], note: "Rotate left at 1. The middle node 2 moves up, and 1 moves down to its left. The tree is balanced." },
        ],
      },
    },

    "The left-right case needs two rotations. Watch the nodes change level.",
    {
      steps: {
        lanes: ["Level 1", "Level 2", "Level 3"],
        frames: [
          { lanes: [["3"], ["1"], ["2"]], mark: [3, 2], note: "A different shape: 3 has 1 on its left, and 1 has 2 on its right. 3 has a balance factor of 2." },
          { lanes: [["3"], ["2"], ["1"]], mark: [1, 2], note: "This is the left-right case. First rotate left at 1. Now 2 is the left child of 3, and 1 is below it." },
          { lanes: [["2"], ["1", "3"], []], mark: [2], note: "Then rotate right at 3. 2 moves up and 3 moves down to its right. The tree is balanced." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `//      y                x
//     / \\              / \\
//    x   C    --->    A   y
//   / \\                  / \\
//  A   B                B   C

function rotateRight(y) {
  const x = y.left;
  y.left = x.right;   // B moves across
  x.right = y;
  update(y);          // the lower node first
  update(x);
  return x;           // the new top of this subtree
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`y`", "The node that is too heavy on the left"],
        ["`x`", "Its left child, which moves up"],
        ["`y.left = x.right`", "The middle subtree `B` gets a new parent"],
        ["`update`", "Works out the height again from the two children"],
        ["`return x`", "The parent must now point to `x`"],
      ],
    },
    "`rotateLeft` is the mirror image: swap `left` and `right`.",

    { heading: "When to use an AVL tree" },
    {
      list: [
        "You need values kept in order and also need a promise of `O(log n)` operations.",
        "You search much more often than you insert or delete.",
        "For simple lookup by key with no order, a `Map` is easier and usually faster.",
        "Red-black trees are another choice. They usually rotate less when items are deleted, but can be a little taller.",
      ],
    },

    { heading: "Examples" },
    "This finds the balance factor of the root in a small chain. The result `-2` means the right side is too tall.",
    {
      code: `const height = (node) =>
  node ? 1 + Math.max(height(node.left), height(node.right)) : 0;

const balance = (node) => height(node.left) - height(node.right);

const chain = { value: 1, right: { value: 2, right: { value: 3 } } };

console.log(balance(chain));
console.log(balance(chain.right));`,
      output: "-2\n-1",
    },
    "This is the Right-Right case, so one left rotation fixes it. The middle value moves to the top.",
    {
      code: `function rotateLeft(x) {
  const y = x.right;
  x.right = y.left || null;
  y.left = x;
  return y;
}

let root = { value: 1, right: { value: 2, right: { value: 3 } } };
root = rotateLeft(root);

console.log(root.value, root.left.value, root.right.value);`,
      output: "2 1 3",
    },
    "Inserting 30, 10 and 20 makes the Left-Right case. It needs two rotations.",
    {
      code: `function rotateLeft(x) {
  const y = x.right;
  x.right = y.left || null;
  y.left = x;
  return y;
}

function rotateRight(y) {
  const x = y.left;
  y.left = x.right || null;
  x.right = y;
  return x;
}

let root = { value: 30, left: { value: 10, right: { value: 20 } } };

root.left = rotateLeft(root.left);
console.log(root.value, root.left.value, root.left.left.value);

root = rotateRight(root);
console.log(root.value, root.left.value, root.right.value);`,
      output: "30 20 10\n20 10 30",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Operation", "Average", "Worst case", "Rotations"],
        ["Search", "`O(log n)`", "`O(log n)`", "None"],
        ["Insert", "`O(log n)`", "`O(log n)`", "At most 2 (one single or double rotation)"],
        ["Delete", "`O(log n)`", "`O(log n)`", "Can be needed at several levels, `O(log n)` in total"],
        ["One rotation", "`O(1)`", "`O(1)`", "Just one"],
        ["Visit all values in order", "`O(n)`", "`O(n)`", "None"],
      ],
    },
    "The tree takes `O(n)` space. Recursive insert and delete also use `O(log n)` space for the call stack. The height of an AVL tree is never more than about `1.44 log n`, with the logarithm in base 2.",

    { heading: "Common mistakes" },
    {
      list: [
        "Updating the height of the upper node before the lower one after a rotation.",
        "Forgetting to use the node returned by a rotation, so the parent still points to the old node.",
        "Using one rotation for the Left-Right or Right-Left case. The tree stays unbalanced.",
        "Checking only the root. Every node must be balanced.",
        "After a delete, stopping at the first rotation. Keep checking up to the root.",
      ],
    },
    { note: "A rotation changes the shape but not the sorted order. To test your tree, print it in order and check the height." },
  ],
  code: `const height = (n) => (n ? n.height : 0);
const balance = (n) => height(n.left) - height(n.right);
function update(n) {
  n.height = 1 + Math.max(height(n.left), height(n.right));
}

function rotateRight(y) {
  const x = y.left;
  y.left = x.right;
  x.right = y;
  update(y);
  update(x);
  return x;
}

function rotateLeft(x) {
  const y = x.right;
  x.right = y.left;
  y.left = x;
  update(x);
  update(y);
  return y;
}

function insert(node, value) {
  if (!node) return { value, left: null, right: null, height: 1 };
  if (value < node.value) node.left = insert(node.left, value);
  else if (value > node.value) node.right = insert(node.right, value);
  else return node; // this tree ignores repeated values

  update(node);
  if (balance(node) > 1) {
    if (balance(node.left) < 0) {
      console.log("  rotate left at", node.left.value);
      node.left = rotateLeft(node.left);
    }
    console.log("  rotate right at", node.value);
    return rotateRight(node);
  }
  if (balance(node) < -1) {
    if (balance(node.right) > 0) {
      console.log("  rotate right at", node.right.value);
      node.right = rotateRight(node.right);
    }
    console.log("  rotate left at", node.value);
    return rotateLeft(node);
  }
  return node;
}

let root = null;
for (const v of [10, 20, 30, 40, 50, 25, 5, 7]) {
  console.log("insert", v);
  root = insert(root, v);
}

console.log("root:", root.value, "height:", root.height);`,
  quiz: [
    ask("Which balance factors are allowed in an AVL tree?", ["Only `0`", "`-1`, `0` and `1`", "Any number up to `2`"], 1, "The two sides may differ by at most one level."),
    ask("You insert `1`, `2` and `3` into an empty AVL tree. Which value ends at the root?", ["`1`", "`3`", "`2`"], 2, "A left rotation lifts the middle value."),
    ask("A node has balance `2` and its left child has balance `-1`. What do you do?", ["Rotate the left child left, then the node right", "Rotate the node right once", "Rotate the node left once"], 0, "This is the Left-Right case."),
    ask("What is the worst case time to search an AVL tree?", ["`O(n)`", "`O(log n)`", "`O(1)`"], 1, "The tree cannot become a long chain."),
    ask("What does a rotation keep the same?", ["The root", "The height", "The sorted order of the values"], 2, "Smaller values stay on the left and larger ones on the right."),
  ],
};

export default lesson;
