import { ask } from "@/content/ask";

const lesson = {
  id: "doubly-linked-lists",
  title: "Doubly linked lists",
  minutes: 8,
  body: [
    { definition: "A doubly linked list is a linked list in which each node holds a value, a link to the next node and a link to the previous node." },
    "You can walk it in both directions. The `prev` of the first node and the `next` of the last node are `null`.",
    {
      graph: {
        nodes: { 7: [0, 0], 21: [1, 0], 8: [2, 0], null: [3, 0] },
        edges: [["7", "21"], ["21", "7"], ["21", "8"], ["8", "21"], ["8", "null"]],
        directed: true,
      },
      caption: "Arrows with two heads are two links: `next` one way and `prev` the other. The head's `prev` is `null` too.",
    },
    "Inserting and deleting work by rewiring links, as before. The difference is that two links per neighbour must be kept right: `next` and `prev`.",

    { heading: "How to delete a node you hold" },
    {
      list: [
        "If there is a node before it, point that node's `next` past it. If not, move the head.",
        "If there is a node after it, point that node's `prev` past it. If not, move the tail.",
        "No walking is needed, because the node knows both neighbours.",
      ],
    },

    {
      steps: {
        lanes: ["List", "Removed"],
        frames: [
          { lanes: [[4, 7, 9], []], mark: [7], note: "A doubly linked list 4, 7, 9. We hold the node 7 and want to delete it. Each node knows its previous and next node." },
          { lanes: [[4, 7, 9], []], mark: [4, 9], note: "Step 1: set 7.prev.next = 7.next. The node 4 now points forward to 9." },
          { lanes: [[4, 7, 9], []], mark: [9, 4], note: "Step 2: set 7.next.prev = 7.prev. The node 9 now points back to 4." },
          { lanes: [[4, 9], [7]], done: [7], note: "Nothing points to 7 in either direction, so it is out. No walking was needed: this took O(1) time." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const node = { value, prev: null, next: null };

// join two nodes
a.next = b;
b.prev = a;

// remove a node from the middle
node.prev.next = node.next;
node.next.prev = node.prev;` },
    {
      table: [
        ["Part", "What it means"],
        ["`prev`", "The node before, or `null`"],
        ["`next`", "The node after, or `null`"],
        ["`head`, `tail`", "The first and last node"],
      ],
    },

    { heading: "When to use a doubly linked list" },
    {
      list: [
        "Back and forward buttons, as in a browser or a music player.",
        "Undo and redo.",
        "When you must remove a node that you already hold, quickly.",
      ],
    },

    { heading: "Examples" },
    "Walk forwards from the head and backwards from the tail.",
    {
      code: `const a = { value: 7, prev: null, next: null };
const b = { value: 21, prev: a, next: null };
const c = { value: 8, prev: b, next: null };
a.next = b;
b.next = c;

const forward = [];
for (let n = a; n; n = n.next) forward.push(n.value);

const backward = [];
for (let n = c; n; n = n.prev) backward.push(n.value);

console.log(forward);
console.log(backward);`,
      output: "[7,21,8]\n[8,21,7]",
    },
    "Inserting between two nodes changes four links: two on the new node and one on each neighbour.",
    {
      code: `const a = { value: "A", prev: null, next: null };
const c = { value: "C", prev: a, next: null };
a.next = c;

const b = { value: "B", prev: a, next: c };
a.next = b;
c.prev = b;

console.log(a.next.value, c.prev.value);`,
      output: "B B",
    },
    "A class can keep the head and the tail up to date.",
    {
      code: `class List {
  head = null;
  tail = null;

  add(value) {
    const node = { value, prev: this.tail, next: null };
    if (this.tail) this.tail.next = node;
    else this.head = node;
    this.tail = node;
    return node;
  }

  remove(node) {
    if (node.prev) node.prev.next = node.next;
    else this.head = node.next;
    if (node.next) node.next.prev = node.prev;
    else this.tail = node.prev;
  }

  values() {
    const out = [];
    for (let n = this.head; n; n = n.next) out.push(n.value);
    return out;
  }
}

const list = new List();
const one = list.add(1);
list.add(2);
const three = list.add(3);

list.remove(one);
list.remove(three);
console.log(list.values(), list.head.value, list.tail.value);`,
      output: "[2] 2 2",
    },

    { heading: "Compare the three kinds" },
    {
      table: [
        ["Kind", "Links per node", "End of the list", "Walk backwards"],
        ["Singly", "1", "`null`", "No"],
        ["Circular", "1", "Back to the head", "No"],
        ["Doubly", "2", "`null` at both ends", "Yes"],
      ],
    },

    { heading: "Time complexity" },
    {
      table: [
        ["Operation", "Time"],
        ["Delete a node you hold", "`O(1)`"],
        ["Insert before or after a node you hold", "`O(1)`"],
        ["Add or remove at the head or tail", "`O(1)`"],
        ["Search for a value", "`O(n)`"],
      ],
    },
    "The price is memory: every node stores one extra link.",

    { heading: "Common mistakes" },
    {
      list: [
        "Updating `next` and forgetting `prev`.",
        "Forgetting that `node.prev` is `null` at the head and `node.next` is `null` at the tail.",
        "Not moving `head` or `tail` when the end node is removed.",
        "Printing a whole node. `prev` and `next` point at each other, so print the values instead.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Add a function that inserts a value at the front.",
        "Add a function that reverses the list by swapping `prev` and `next` in every node.",
      ],
    },
    { note: "After any change, walk the list both ways. If both walks agree, your links are right." },
  ],
  code: `const pages = ["Home", "Courses", "DSA"].map((name) => ({ name, prev: null, next: null }));

pages.forEach((page, i) => {
  page.prev = pages[i - 1] ?? null;
  page.next = pages[i + 1] ?? null;
});

let current = pages[2];
current = current.prev; // back
console.log(current.name);
current = current.prev; // back
console.log(current.name);
current = current.next; // forward
console.log(current.name);`,
  quiz: [
    ask("How many links does a node of a doubly linked list have?", ["Two", "One", "None"], 0, "`prev` and `next`."),
    ask("What can a doubly linked list do that a singly linked list cannot?", ["Sort itself", "Walk backwards", "Jump to any index at once"], 1, "Each node knows the one before it."),
    ask("What is the `prev` of the first node?", ["The last node", "Itself", "`null`"], 2, "Nothing comes before the head."),
    ask("What is the extra cost compared with a singly linked list?", ["More memory for each node", "Slower search in Big-O", "No way to delete"], 0, "The second link takes space."),
  ],
};

export default lesson;
