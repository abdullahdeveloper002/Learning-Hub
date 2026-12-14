import { ask } from "@/content/ask";

const lesson = {
  id: "linked-lists",
  title: "Linked lists",
  minutes: 10,
  body: [
    { definition: "A linked list is a sequence of nodes, where each node holds a value and a link to the node after it." },
    "A linked list is a chain of nodes. Each node holds a value and a pointer to the next node.",
    "Adding at the front is `O(1)`, but finding the item at position `k` means walking `k` nodes.",
    "The first node is called the head. The last node's `next` is `null`, which marks the end. JavaScript has no built-in linked list, so you build one from objects.",

    {
      graph: {
        nodes: { head: [0, 0], 7: [1, 0], 10: [2, 0], 11: [3, 0], null: [4, 0] },
        edges: [["head", "7"], ["7", "10"], ["10", "11"], ["11", "null"]],
        directed: true,
      },
      caption: "Each arrow is a link. The last one points to `null`.",
    },

    { heading: "Array or linked list?" },
    "An array keeps its items side by side in memory, so it can jump to any position. The nodes of a linked list can be anywhere in memory. Each one remembers where the next one is.",
    { cells: [7, 10, 11], caption: "An array: the items sit next to each other." },
    "In C that link is a pointer, which is a memory address. In JavaScript it is a reference to the next object.",
    {
      table: [
        ["Point", "Array", "Linked list"],
        ["In memory", "Side by side", "Anywhere"],
        ["Size", "Fixed in C. A JavaScript array grows by itself", "Grows one node at a time"],
        ["Jump to position `k`", "Yes", "No, you walk there"],
        ["Extra memory", "Little", "One link for every node"],
      ],
    },
    "A node can be described as a class that refers to another node of the same class.",
    {
      code: `class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

const third = new Node(11);
const second = new Node(10, third);
const first = new Node(7, second);

console.log(first.value, first.next.value, first.next.next.value);
console.log(third.next);`,
      output: "7 10 11\nnull",
    },

    { heading: "How it works" },
    {
      list: [
        "Keep a variable, `head`, that points to the first node.",
        "To read the list, start at `head` and follow `next` until you reach `null`.",
        "To add at the front, make a new node that points to the old head, then call it the head.",
        "To remove a node, make the node before it point to the node after it.",
        "No other items move. Only links change.",
      ],
    },

    {
      steps: {
        frames: [
          { cells: [7, 10, 11, "null"], labels: { head: 0 }, note: "A list of 7, 10 and 11. The variable head points to the first node." },
          { cells: [7, 10, 11, "null"], mark: [7], labels: { "head/p": 0 }, note: "To read the list, put a pointer p on the head. Read 7." },
          { cells: [7, 10, 11, "null"], mark: [10], labels: { head: 0, p: 1 }, note: "Follow next. p moves to 10. Read 10." },
          { cells: [7, 10, 11, "null"], mark: [11], labels: { head: 0, p: 2 }, note: "Follow next again. p is on 11. Read 11." },
          { cells: [7, 10, 11, "null"], mark: ["null"], labels: { head: 0, p: 3 }, note: "11 points to null. This is the end, so stop." },
          { cells: [5, 7, 10, 11, "null"], mark: [5], labels: { head: 0 }, note: "Add 5 at the front: the new node points to the old head, then head moves to it." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `let head = null;

head = { value, next: head };       // add at the front

for (let node = head; node; node = node.next) {
  // use node.value
}

node.next = node.next.next;         // remove the node after this one` },
    {
      table: [
        ["Part", "What it means"],
        ["`value`", "The data stored in the node"],
        ["`next`", "The following node, or `null` at the end"],
        ["`head`", "The first node. If it is `null`, the list is empty"],
        ["`node = node.next`", "Moves one step along the list"],
      ],
    },

    { heading: "When to use a linked list" },
    {
      list: [
        "You often add or remove at the front.",
        "You already hold the node where a change must happen.",
        "You do not need to jump to an item by its position.",
        "In JavaScript an array is often faster in practice, so use a list when these points really matter.",
      ],
    },

    { heading: "Examples" },
    "Walk the list from the head to collect every value.",
    {
      code: `const head = { value: 10, next: { value: 20, next: { value: 30, next: null } } };
const values = [];

for (let node = head; node; node = node.next) values.push(node.value);

console.log(values);`,
      output: "[10,20,30]",
    },
    "To insert after a node, point the new node forward first, then point the old node at it.",
    {
      code: `const head = { value: "a", next: { value: "c", next: null } };

head.next = { value: "b", next: head.next };

let text = "";
for (let node = head; node; node = node.next) text += node.value;

console.log(text);`,
      output: "abc",
    },
    "A temporary node placed before the head makes removing the first item the same as removing any other.",
    {
      code: `function remove(head, target) {
  const start = { next: head };
  let node = start;

  while (node.next) {
    if (node.next.value === target) {
      node.next = node.next.next;
      break;
    }
    node = node.next;
  }
  return start.next;
}

const list = { value: 1, next: { value: 2, next: null } };
console.log(remove(list, 1));`,
      output: `{"value":2,"next":null}`,
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Operation", "Linked list", "Array"],
        ["Read the item at a position", "`O(n)`", "`O(1)`"],
        ["Search for a value", "`O(n)`", "`O(n)`"],
        ["Add or remove at the front", "`O(1)`", "`O(n)`"],
        ["Add at the end", "`O(1)` with a tail link, else `O(n)`", "`O(1)` on average"],
        ["Insert after a node you already hold", "`O(1)`", "`O(n)`"],
      ],
    },
    "A list of `n` nodes takes `O(n)` space. Reversing it, as in the editor, needs only `O(1)` extra space.",

    { heading: "Common mistakes" },
    {
      list: [
        "Overwriting `next` before saving it, which loses the rest of the list.",
        "Forgetting the special case where the node to change is the head.",
        "Reading `node.next` when `node` is `null`, which throws a `TypeError`.",
        "Walking with `head` itself, so the start of the list is lost. Use a separate variable.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Write a function that counts the nodes of a list.",
        "Write a function that returns `true` if a value is in the list.",
      ],
    },
    { note: "Draw the nodes and arrows on paper before you change any links." },
  ],
  code: `class LinkedList {
  head = null;

  addFront(value) {
    this.head = { value, next: this.head };
  }

  reverse() {
    let previous = null;
    let node = this.head;
    while (node) {
      const next = node.next;
      node.next = previous;
      previous = node;
      node = next;
    }
    this.head = previous;
  }

  toString() {
    const values = [];
    for (let n = this.head; n; n = n.next) values.push(n.value);
    return values.join(" -> ");
  }
}

const list = new LinkedList();
[3, 2, 1].forEach((v) => list.addFront(v));
console.log(String(list));
list.reverse();
console.log(String(list));`,
  quiz: [
    ask("What does each node hold?", ["A value and a link to the next", "Only a value", "An index"], 0, "The links keep the order."),
    ask("Cost of adding at the front?", ["`O(n)`", "`O(1)`", "`O(log n)`"], 1, "Only one pointer changes."),
    ask("What is the `next` of the last node?", ["The head", "`null`", "`0`"], 1, "`null` marks the end of the list."),
    ask("Why does `reverse` save `node.next` before changing it?", ["The old link would be lost", "To count the nodes", "To sort the values"], 0, "Without the saved link you cannot reach the rest of the list."),
  ],
};

export default lesson;
