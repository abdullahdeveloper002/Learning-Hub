import { ask } from "@/content/ask";

const lesson = {
  id: "linked-list-operations",
  title: "Linked list: insert and delete",
  minutes: 11,
  body: [
    { definition: "Inserting and deleting in a linked list means changing the links between nodes. The other nodes do not move." },
    "To change the middle of a list, you usually walk to the node just before the place. Call it `p`. Then you change `p.next`.",
    "In C you must also give back a deleted node's memory with `free`. In JavaScript the garbage collector does this when nothing points to the node.",

    { heading: "Four places to insert" },
    {
      table: [
        ["Where", "What changes", "Time"],
        ["At the front", "The new node points to the old head", "`O(1)`"],
        ["At an index", "Walk to the node before it, then relink", "`O(n)`"],
        ["At the end", "The last node points to the new one", "`O(n)`, or `O(1)` with a tail link"],
        ["After a node you hold", "Relink that node", "`O(1)`"],
      ],
    },
    {
      graph: {
        nodes: { 8: [0, 0], 10: [1, 1], 9: [2, 0], null: [3, 0] },
        edges: [["8", "10"], ["10", "9"], ["9", "null"]],
        directed: true,
        mark: ["10"],
      },
      caption: "Inserting 10: it points to 9, then 8 points to it.",
    },

    {
      steps: {
        lanes: ["List", "New node"],
        frames: [
          { lanes: [[8, 9, 11], []], note: "A list 8, 9, 11. We want to put a new node 10 after 8." },
          { lanes: [[8, 9, 11], []], mark: [8], note: "Walk to the node before the place. p is 8." },
          { lanes: [[8, 9, 11], [10]], mark: [10], note: "Make a new node, 10. It is not in the list yet." },
          { lanes: [[8, 9, 11], [10]], mark: [10, 9], note: "First point the new node at what p points to: new.next = 9." },
          { lanes: [[8, 10, 9, 11], []], mark: [8, 10], note: "Then point p at the new node: p.next = new. Now 10 is in the list." },
        ],
      },
    },

    { heading: "Four ways to delete" },
    {
      table: [
        ["Case", "What changes", "Time"],
        ["The first node", "`head` moves to the second node", "`O(1)`"],
        ["The node at an index", "The node before skips over it", "`O(n)`"],
        ["The last node", "The node before it points to `null`", "`O(n)`"],
        ["The first node with a value", "Find it, then skip over it", "`O(n)`"],
      ],
    },
    {
      graph: {
        nodes: { 8: [0, 0], 9: [1, 1], 11: [2, 0], null: [3, 0] },
        edges: [["8", "11"], ["9", "11"], ["11", "null"]],
        directed: true,
        mark: ["9"],
      },
      caption: "Deleting 9: 8 now points past it to 11.",
    },

    {
      steps: {
        lanes: ["List", "Removed"],
        frames: [
          { lanes: [[8, 9, 11], []], note: "A list 8, 9, 11. We want to delete 9." },
          { lanes: [[8, 9, 11], []], mark: [8, 9], note: "Walk to the node before it. p is 8, and q is the node to remove, 9." },
          { lanes: [[8, 9, 11], []], mark: [8, 11], note: "Set p.next = q.next. 8 now points past 9 to 11." },
          { lanes: [[8, 11], [9]], done: [9], note: "Nothing points to 9 any more, so it is out of the list." },
          { lanes: [[8, 11], []], note: "In JavaScript the garbage collector frees 9. Only one link changed." },
        ],
      },
    },

    { heading: "How to delete a node in the middle" },
    {
      list: [
        "Put `p` on the head.",
        "Move `p` forward until `p.next` is the node you want to remove. Call that node `q`.",
        "Set `p.next = q.next`.",
        "Nothing points to `q` now, so it is gone from the list.",
        "Treat the head as a special case, because no node comes before it.",
      ],
    },

    { heading: "Syntax" },
    { syntax: `head = { value, next: head };          // insert at the front
p.next = { value, next: p.next };      // insert after p

head = head.next;                      // delete the first node
p.next = p.next.next;                  // delete the node after p` },
    {
      table: [
        ["Part", "What it means"],
        ["`p`", "A reference to the node before the change"],
        ["`p.next`", "The node after `p`"],
        ["`p.next.next`", "The node two steps on. Pointing to it skips one node"],
      ],
    },

    { heading: "Examples" },
    "Insert at an index. Index 0 is a new head.",
    {
      code: `const show = (head) => {
  const values = [];
  for (let n = head; n; n = n.next) values.push(n.value);
  return values.join(" -> ");
};

function insertAt(head, index, value) {
  if (index === 0) return { value, next: head };
  let p = head;
  for (let i = 0; i < index - 1; i++) p = p.next;
  p.next = { value, next: p.next };
  return head;
}

let head = { value: 8, next: { value: 9, next: null } };
head = insertAt(head, 0, 5);
head = insertAt(head, 2, 10);
head = insertAt(head, 4, 12); // at the end

console.log(show(head));`,
      output: "5 -> 8 -> 10 -> 9 -> 12",
    },
    "Delete the first node, then the node at an index.",
    {
      code: `const make = (values) => values.reduceRight((next, value) => ({ value, next }), null);
const show = (head) => {
  const values = [];
  for (let n = head; n; n = n.next) values.push(n.value);
  return values.join(" -> ");
};

let head = make([8, 9, 11, 7, 2]);
head = head.next; // delete the first node
console.log(show(head));

let p = head;
for (let i = 0; i < 1; i++) p = p.next; // stop before index 2
p.next = p.next.next;
console.log(show(head));`,
      output: "9 -> 11 -> 7 -> 2\n9 -> 11 -> 2",
    },
    "Delete the last node. A list with one node becomes empty.",
    {
      code: `const make = (values) => values.reduceRight((next, value) => ({ value, next }), null);

function deleteLast(head) {
  if (!head || !head.next) return null;
  let p = head;
  while (p.next.next) p = p.next;
  p.next = null;
  return head;
}

console.log(deleteLast(make([7, 2])));
console.log(deleteLast(make([5])));`,
      output: `{"value":7,"next":null}
null`,
    },
    "Delete the first node with a value. Check the head, and be ready for a missing value.",
    {
      code: `const make = (values) => values.reduceRight((next, value) => ({ value, next }), null);
const show = (head) => {
  const values = [];
  for (let n = head; n; n = n.next) values.push(n.value);
  return values.join(" -> ");
};

function deleteValue(head, value) {
  if (!head) return null;
  if (head.value === value) return head.next;
  let p = head;
  while (p.next && p.next.value !== value) p = p.next;
  if (p.next) p.next = p.next.next;
  return head;
}

let head = make([8, 11, 7, 11]);
head = deleteValue(head, 11);
console.log(show(head));
head = deleteValue(head, 99);
console.log(show(head));`,
      output: "8 -> 7 -> 11\n8 -> 7 -> 11",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Relinking in the wrong order. When inserting, the new node must take `p.next` before `p.next` changes.",
        "Forgetting the empty list and the list with one node.",
        "Not returning the new head after changing the first node.",
        "Walking one node too far. For a deletion you need the node before the target.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "Write a function that inserts a value at the end of a list.",
        "Write one function for each of the four deletions.",
        "Test every function on an empty list and on a list with one node.",
      ],
    },
    { note: "Draw the arrows before and after on paper. The code is only the arrows that changed." },
  ],
  code: `class LinkedList {
  head = null;

  addFront(value) {
    this.head = { value, next: this.head };
  }

  delete(value) {
    const start = { next: this.head };
    let p = start;
    while (p.next && p.next.value !== value) p = p.next;
    if (p.next) p.next = p.next.next;
    this.head = start.next;
  }

  toString() {
    const values = [];
    for (let n = this.head; n; n = n.next) values.push(n.value);
    return values.join(" -> ");
  }
}

const list = new LinkedList();
[2, 7, 11, 9, 8].forEach((v) => list.addFront(v));
console.log(String(list));

list.delete(8);
list.delete(11);
list.delete(2);
console.log(String(list));`,
  quiz: [
    ask("You are removing the node after `p`. Which line does it?", ["`p.next = p.next.next`", "`p = p.next`", "`p.next = p`"], 0, "`p` skips over the removed node."),
    ask("How do you delete the first node?", ["`head = null`", "`head = head.next`", "`head.next = null`"], 1, "The second node becomes the head."),
    ask("Why is deleting the last node `O(n)` in a one-way list?", ["The list must be sorted", "Every value must be copied", "You must walk to the node before it"], 2, "There is no link backwards."),
    ask("What frees a removed node in JavaScript?", ["The garbage collector", "The `free` function", "The `head` variable"], 0, "It happens once nothing points to the node."),
  ],
};

export default lesson;
