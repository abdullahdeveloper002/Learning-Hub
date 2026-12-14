import { ask } from "@/content/ask";

const lesson = {
  id: "queues",
  title: "Queues",
  minutes: 7,
  body: [
    { definition: "A queue is a collection where the item added first is the first one removed. This rule is called FIFO: first in, first out." },
    "A queue is first in, first out, like a line at a shop. You add at the back and remove from the front.",
    "Adding is often called enqueue, and removing is called dequeue. A JavaScript array can be used as a queue.",

    { cells: ["Sara", "Ali", "Hina"], under: ["", "", ""], labels: { 0: "front", 2: "back" }, mark: [0], caption: "Sara has waited longest, so Sara leaves next. New people join at the back." },

    { heading: "How it works" },
    {
      list: [
        "Enqueue: add the new item at the back.",
        "Dequeue: take the item at the front, which has waited longest.",
        "To make removing fast, do not move the other items. Keep a `head` index that points to the front.",
        "Each time you remove an item, move `head` one step forward.",
        "The queue is empty when `head` reaches the end of the array.",
      ],
    },

    {
      steps: {
        indexes: false,
        frames: [
          { cells: [], note: "The queue is empty." },
          { cells: ["Sara"], mark: ["Sara"], labels: { "front/back": 0 }, note: "Enqueue Sara. Sara joins at the back." },
          { cells: ["Sara", "Ali"], mark: ["Ali"], labels: { front: 0, back: 1 }, note: "Enqueue Ali. Ali joins at the back." },
          { cells: ["Sara", "Ali", "Hina"], mark: ["Hina"], labels: { front: 0, back: 2 }, note: "Enqueue Hina. Hina joins at the back." },
          { cells: ["Sara", "Ali", "Hina"], mark: ["Sara"], labels: { front: 0, back: 2 }, note: "Sara has waited longest, so Sara is at the front and will leave first." },
          { cells: ["Ali", "Hina"], labels: { front: 0, back: 1 }, note: "Dequeue. Sara leaves from the front. Everyone moves up one place." },
          { cells: ["Ali", "Hina", "Omar"], mark: ["Omar"], labels: { front: 0, back: 2 }, note: "Enqueue Omar. Omar joins at the back." },
          { cells: ["Hina", "Omar"], labels: { front: 0, back: 1 }, note: "Dequeue. Ali leaves from the front. Hina is next." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `// Simple queue
const queue = [];
queue.push(item);              // add at the back
const first = queue.shift();   // remove from the front

// Faster queue for lots of items
let head = 0;
const next = queue[head++];    // read the front, then move on
const size = queue.length - head;` },
    {
      table: [
        ["Part", "What it means"],
        ["`push(item)`", "Adds to the back of the line"],
        ["`shift()`", "Removes and returns the front item"],
        ["`head`", "Index of the next item to leave"],
        ["`queue.length - head`", "How many items are still waiting"],
      ],
    },

    { heading: "When to use a queue" },
    {
      list: [
        "Jobs that must be handled in the order they arrive, such as print jobs.",
        "Messages or requests waiting to be processed.",
        "Breadth-first search in a graph or tree.",
      ],
    },

    { heading: "Examples" },
    "With `push` and `shift`, people are served in the order they joined.",
    {
      code: `const line = [];
line.push("Ana");
line.push("Ben");
line.push("Cai");

console.log(line.shift());
console.log(line);`,
      output: `Ana
["Ben","Cai"]`,
    },
    "To take turns, remove the front player and add them again at the back.",
    {
      code: `const players = ["Ana", "Ben", "Cai"];

for (let turn = 0; turn < 4; turn++) {
  players.push(players.shift());
}

console.log(players);`,
      output: `["Ben","Cai","Ana"]`,
    },
    "Here each task needs a number of turns. An unfinished task joins the back of the queue again.",
    {
      code: `const queue = [["A", 2], ["B", 1], ["C", 3]];
const ran = [];

for (let head = 0; head < queue.length; head++) {
  const [name, left] = queue[head];
  ran.push(name);
  if (left > 1) queue.push([name, left - 1]);
}

console.log(ran.join(" "));`,
      output: "A B C A C C",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Operation", "Time", "Note"],
        ["Add with `push`", "`O(1)` on average", "Adds at the end"],
        ["Remove with `shift`", "`O(n)` in the worst case", "The other items may have to move"],
        ["Remove with a `head` index", "`O(1)`", "Nothing moves"],
        ["Look at the front", "`O(1)`", "Read one index"],
      ],
    },
    "A queue takes `O(n)` space. With a `head` index, removed items stay in the array until you clear them out, so a long-running queue should trim the array now and then.",

    { heading: "Common mistakes" },
    {
      list: [
        "Removing with `pop`. That takes the newest item, so it behaves like a stack.",
        "Calling `shift` again and again on a very large array, which can be slow.",
        "Using `items.length` as the size when there is a `head` index. The size is `items.length - head`.",
        "Not checking for an empty queue before using the item you removed.",
      ],
    },
    { note: "`shift()` on a large array can be slow because the other items have to move. Keeping a `head` position avoids that." },
  ],
  code: `class Queue {
  items = [];
  head = 0;

  add(item) { this.items.push(item); }
  next() {
    if (this.head === this.items.length) return undefined;
    return this.items[this.head++];
  }
  get size() { return this.items.length - this.head; }
}

const line = new Queue();
line.add("Ana");
line.add("Ben");
line.add("Cai");

console.log(line.next());
console.log(line.next());
console.log("Still waiting:", line.size);`,
  quiz: [
    ask("Who leaves a queue first?", ["The newest", "The one who waited longest", "A random one"], 1, "First in, first out."),
    ask("Which uses a queue?", ["A printer's job list", "Undo", "Matching brackets"], 0, "Jobs print in the order they arrived."),
    ask("Which pair of array methods works as a queue?", ["`push` and `pop`", "`push` and `shift`", "`unshift` and `shift`"], 1, "Add at one end and remove from the other."),
    ask("In the `Queue` class in the editor, what does `head` point to?", ["The next item to leave", "The newest item", "The number of items"], 0, "It moves forward each time `next` returns an item."),
  ],
};

export default lesson;
