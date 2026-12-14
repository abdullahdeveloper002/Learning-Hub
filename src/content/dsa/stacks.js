import { ask } from "@/content/ask";

const lesson = {
  id: "stacks",
  title: "Stacks",
  minutes: 10,
  body: [
    { definition: "A stack is a collection where the item added last is the first one removed. This rule is called LIFO: last in, first out." },
    "A stack is last in, first out, like a pile of plates. You push onto the top and pop from the top.",
    "Stacks power undo buttons, the browser's back button and function calls. In JavaScript an array works well as a stack.",

    { cells: [3, 2, 1], vertical: true, under: ["", "", "bottom"], labels: { 0: "top" }, mark: [0], caption: "Items go in and out at the top only. 3 came last, so it leaves first." },

    { heading: "The operations of a stack" },
    "A list of what a structure can do, without saying how it is built, is called an abstract data type (ADT).",
    {
      table: [
        ["Operation", "What it does"],
        ["`push(x)`", "Put `x` on the top"],
        ["`pop()`", "Remove the top item and return it"],
        ["`peek()`", "Return the top item without removing it"],
        ["`peekAt(i)`", "Return the item at position `i`, counting from the top, which is 1"],
        ["`isEmpty()`", "Is there nothing on the stack?"],
        ["`isFull()`", "Is there no room left? Only for a stack with a fixed size"],
      ],
    },
    "You can build a stack with an array or with a linked list.",

    { heading: "How it works" },
    {
      list: [
        "Start with an empty stack.",
        "Push: put a new item on the top.",
        "Peek: look at the top item without removing it.",
        "Pop: remove the top item and get it back.",
        "Before you pop or peek, check whether the stack is empty.",
      ],
    },
    {
      steps: {
        stack: true,
        frames: [
          { cells: [], note: "The stack starts empty." },
          { cells: [1], mark: [1], note: "Push 1. It goes on the top, which is also the bottom for now." },
          { cells: [1, 2], mark: [2], note: "Push 2. It lands on top of 1." },
          { cells: [1, 2, 3], mark: [3], note: "Push 3. The newest item is always on the top." },
          { cells: [1, 2, 3], mark: [3], note: "Peek: look at the top item, 3, without taking it off." },
          { cells: [1, 2], note: "Pop: 3 leaves and is given back to you. It came last, so it leaves first." },
          { cells: [1], note: "Pop again: now 2 leaves. Only the top is ever touched." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const stack = [];

stack.push(item);
const top = stack.at(-1);
const removed = stack.pop();
const empty = stack.length === 0;` },
    {
      table: [
        ["Part", "What it means"],
        ["`push(item)`", "Adds `item` to the top, which is the end of the array"],
        ["`at(-1)`", "Reads the top item and leaves it there"],
        ["`pop()`", "Removes the top item and returns it"],
        ["`length === 0`", "True when the stack is empty"],
      ],
    },

    { heading: "When to use a stack" },
    {
      list: [
        "To undo actions, newest first.",
        "To match pairs, such as brackets or HTML tags.",
        "To go back to where you were, as in a maze or a browser history.",
        "To replace recursion with a loop.",
      ],
    },

    { heading: "Examples" },
    "The last item pushed is the first one popped.",
    {
      code: `const stack = [];
stack.push("a");
stack.push("b");
stack.push("c");

console.log(stack.pop());
console.log(stack.at(-1));
console.log(stack);`,
      output: `c
b
["a","b"]`,
    },
    "A stack reverses order, so it can reverse a word.",
    {
      code: `const stack = [..."stack"];
let reversed = "";

while (stack.length > 0) reversed += stack.pop();

console.log(reversed);`,
      output: "kcats",
    },
    "For undo, save the old text before each change.",
    {
      code: `const history = [];
let text = "Hi";

history.push(text);
text = "Hi there";
history.push(text);
text = "Hi there, Muhammad Abdullah";

text = history.pop(); // undo
console.log(text);
text = history.pop(); // undo again
console.log(text);`,
      output: "Hi there\nHi",
    },

    "A stack with a fixed size, built on an array. `top` is the index of the newest item.",
    {
      code: `class Stack {
  constructor(size) {
    this.items = new Array(size);
    this.top = -1;
  }
  isEmpty() { return this.top === -1; }
  isFull() { return this.top === this.items.length - 1; }
  push(x) {
    if (this.isFull()) return false;
    this.items[++this.top] = x;
    return true;
  }
  pop() {
    return this.isEmpty() ? undefined : this.items[this.top--];
  }
  peekAt(position) {
    return this.items[this.top - position + 1];
  }
}

const stack = new Stack(2);
console.log(stack.push(10), stack.push(20), stack.push(30));
console.log(stack.peekAt(1), stack.peekAt(2));
console.log(stack.pop(), stack.pop(), stack.isEmpty());`,
      output: "true true false\n20 10\n20 10 true",
    },
    "A stack built from a linked list. The head of the list is the top, so it never gets full.",
    {
      code: `let top = null;

const push = (value) => { top = { value, next: top }; };
const pop = () => {
  if (!top) return undefined;
  const value = top.value;
  top = top.next;
  return value;
};

push("a");
push("b");

console.log(pop());
console.log(pop());
console.log(pop() === undefined);`,
      output: "b\na\ntrue",
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Operation", "Time", "Note"],
        ["`push`", "`O(1)` on average", "Now and then the array has to grow"],
        ["`pop`", "`O(1)`", "Only the end changes"],
        ["Peek", "`O(1)`", "Read the last index"],
        ["Search for a value", "`O(n)`", "May check every item"],
      ],
    },
    "A stack with `n` items takes `O(n)` space.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using `shift` to remove an item. That takes the oldest one, which is not a stack.",
        "Expecting an error from an empty stack. `pop` just returns `undefined`.",
        "Reading `stack[stack.length]` for the top. The top is `stack[stack.length - 1]`.",
        "In bracket checking, forgetting to check at the end that nothing is left on the stack.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Add a `size()` method to the fixed size stack.",
        "Reverse the numbers `[1, 2, 3, 4]` using only `push` and `pop`.",
      ],
    },
    { note: "When the newest thing must be handled first, think of a stack." },
  ],
  code: `// Are the brackets balanced?
function isBalanced(text) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };

  for (const char of text) {
    if ("([{".includes(char)) stack.push(char);
    else if (char in pairs && stack.pop() !== pairs[char]) return false;
  }
  return stack.length === 0;
}

console.log(isBalanced("{[()]}"));
console.log(isBalanced("(]"));
console.log(isBalanced("(("));`,
  quiz: [
    ask("What order does a stack use?", ["First in, first out", "Last in, first out", "Sorted"], 1, "The newest item leaves first."),
    ask("Which removes the top item?", ["`pop`", "`push`", "`shift`"], 0, "`shift` removes from the other end."),
    ask("After `push(1)`, `push(2)` and `push(3)`, what does `pop()` return?", ["`1`", "`2`", "`3`"], 2, "The last item pushed comes out first."),
    ask("What does `pop()` return on an empty array?", ["`undefined`", "It throws an error", "`0`"], 0, "No error happens, so check `length` yourself."),
  ],
};

export default lesson;
