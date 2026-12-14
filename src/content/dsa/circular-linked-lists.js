import { ask } from "@/content/ask";

const lesson = {
  id: "circular-linked-lists",
  title: "Circular linked lists",
  minutes: 7,
  body: [
    { definition: "A circular linked list is a linked list in which the last node points back to the head, so the nodes form a ring." },
    "There is no `null` at the end. From any node you can reach every other node by following `next`.",
    {
      graph: {
        nodes: { 7: [0, 0], 11: [2, 0], 9: [1, 1] },
        edges: [["7", "11"], ["11", "9"], ["9", "7"]],
        directed: true,
        mark: ["7"],
      },
      caption: "7 is the head. The last node, 9, points back to it.",
    },
    "Inserting and deleting work like in a one-way list, with two extra rules: stop when you are back at the head, and when the head changes, update the last node too.",

    { heading: "How to walk the ring" },
    {
      list: [
        "If the list is empty, stop.",
        "Start at the head and use the value.",
        "Move to `node.next`.",
        "Repeat until you are back at the head.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [3, 5, 8, 2], labels: { tail: 3 }, note: "A circular list of 3, 5, 8 and 2. The last node points back to the first one, so there is no null." },
          { cells: [3, 5, 8, 2], mark: [3], labels: { p: 0 }, note: "Walk the ring: p is on 3." },
          { cells: [3, 5, 8, 2], mark: [5], labels: { p: 1 }, note: "Walk the ring: p is on 5." },
          { cells: [3, 5, 8, 2], mark: [8], labels: { p: 2 }, note: "Walk the ring: p is on 8." },
          { cells: [3, 5, 8, 2], mark: [2], labels: { p: 3 }, note: "Walk the ring: p is on 2." },
          { cells: [3, 5, 8, 2], mark: [3], labels: { p: 0 }, note: "The last node points to the first, so p goes back to 3. The walk can go round and round." },
          { cells: [3, 5, 8, 2], mark: [5], labels: { p: 1 }, note: "p is on 5 again." },
          { cells: [3, 5, 8, 2], labels: { p: 0 }, note: "To stop, remember where you started and quit when p is back there." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `let node = head;
do {
  // use node.value
  node = node.next;
} while (node !== head);` },
    {
      table: [
        ["Part", "What it means"],
        ["`do { } while`", "Runs the body first, so the head is not skipped"],
        ["`node !== head`", "Stop after one full round"],
        ["`last.next = head`", "The link that closes the ring"],
      ],
    },

    { heading: "When to use a circular list" },
    {
      list: [
        "Players or tasks that take turns, round after round.",
        "A playlist that starts again when it ends.",
        "Any ring where there is no natural first or last item.",
      ],
    },

    { heading: "Examples" },
    "A node that is alone points to itself. This adds nodes and walks the ring once.",
    {
      code: `function add(head, value) {
  const node = { value, next: null };
  if (!head) {
    node.next = node;
    return node;
  }
  let last = head;
  while (last.next !== head) last = last.next;
  last.next = node;
  node.next = head;
  return head;
}

let head = null;
for (const v of [7, 11, 9]) head = add(head, v);

const values = [];
let node = head;
do {
  values.push(node.value);
  node = node.next;
} while (node !== head);

console.log(values);
console.log(node.value);`,
      output: "[7,11,9]\n7",
    },
    "Taking turns just means following `next` again and again.",
    {
      code: `const a = { name: "Sara" };
const b = { name: "Muhammad Abdullah" };
const c = { name: "Bilal" };
a.next = b;
b.next = c;
c.next = a;

let player = a;
for (let turn = 1; turn <= 4; turn++) {
  console.log(turn, player.name);
  player = player.next;
}`,
      output: "1 Sara\n2 Muhammad Abdullah\n3 Bilal\n4 Sara",
    },
    "To delete the head, first find the last node so the ring stays closed.",
    {
      code: `const a = { value: 7 };
const b = { value: 11 };
const c = { value: 9 };
a.next = b;
b.next = c;
c.next = a;

let head = a;
let last = head;
while (last.next !== head) last = last.next;

head = head.next;
last.next = head;

console.log(head.value, last.value, last.next.value);`,
      output: "11 9 11",
    },

    { heading: "Time complexity" },
    {
      table: [
        ["Operation", "With only `head`", "With a `tail` reference"],
        ["Insert at the front", "`O(n)`", "`O(1)`"],
        ["Insert at the end", "`O(n)`", "`O(1)`"],
        ["Delete the head", "`O(n)`", "`O(1)`"],
        ["Search or walk the ring", "`O(n)`", "`O(n)`"],
      ],
    },
    "With a tail reference, the head is always `tail.next`.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `while (node)`. There is no `null`, so the loop never ends.",
        "Changing the head and leaving the last node pointing at the old one.",
        "Forgetting that a list with one node points to itself.",
        "Printing a whole node with `console.log`. The links go round for ever, so print the values instead.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Count the nodes in a circular list.",
        "Delete the node with a given value, and test it when that node is the head.",
      ],
    },
    { note: "Think of a round table: after the last seat comes the first one again." },
  ],
  code: `const nodes = [3, 5, 8].map((value) => ({ value }));
nodes.forEach((node, i) => (node.next = nodes[(i + 1) % nodes.length]));

let node = nodes[0];
let text = "";

for (let i = 0; i < 7; i++) {
  text += node.value + " ";
  node = node.next;
}

console.log(text);`,
  quiz: [
    ask("What does the last node of a circular list point to?", ["The head", "`null`", "Itself, always"], 0, "That closes the ring."),
    ask("How do you know you have visited every node?", ["You reach `null`", "You are back at the head", "The value is 0"], 1, "One full round ends where it started."),
    ask("Which loop never ends on a non-empty circular list?", ["`do { } while (node !== head)`", "A loop that runs 3 times", "`while (node) node = node.next;`"], 2, "`node` is never `null`."),
    ask("A circular list has one node. What is its `next`?", ["The node itself", "`null`", "`undefined`"], 0, "The ring has only one step."),
  ],
};

export default lesson;
