import { ask } from "@/content/ask";

const lesson = {
  id: "space-complexity",
  title: "Space complexity",
  minutes: 9,
  body: [
    { definition: "Space complexity describes how much extra memory an algorithm needs as its input gets bigger." },
    "Space complexity is written with Big-O, just like time.",
    "A few variables is `O(1)`. A new array as long as the input is `O(n)`.",
    "Extra memory means memory used on top of the input itself. Function calls that are still waiting also use memory, on a part called the call stack.",

    { heading: "How to work out space complexity" },
    {
      list: [
        "Ignore the input, because it is there before your code starts.",
        "Look at single variables, such as a counter or a total. A fixed number of them is `O(1)`.",
        "Look for new arrays, objects, `Map`s and `Set`s, and ask how big each one can get.",
        "For a recursive function, count how many calls can be waiting at the same time.",
        "Keep the biggest of these costs.",
      ],
    },

    { heading: "Syntax" },
    { syntax: `// O(1): a fixed number of variables
let total = 0;

// O(n): a new collection that grows with the input
const copy = [...list];

// O(n²): a grid of n rows with n cells each
const grid = list.map(() => new Array(list.length).fill(0));

// O(n): n recursive calls waiting on the call stack
function walk(n) {
  if (n > 0) walk(n - 1);
}` },
    {
      table: [
        ["Part", "Memory it uses"],
        ["`total`", "One number, whatever the size of the list"],
        ["`copy`", "One slot for each item of the list"],
        ["`grid`", "`n × n` cells"],
        ["`walk(n - 1)`", "One waiting call for each level of recursion"],
      ],
    },

    { heading: "When to think about space" },
    {
      list: [
        "When the input is large and memory is limited, such as on a phone.",
        "When choosing between changing an array in place and building a new one.",
        "When a recursive function can go very deep.",
      ],
    },

    { heading: "Examples" },
    "Reversing in place swaps items inside the same array. It needs only two position variables, so the extra space is `O(1)`.",
    {
      code: `const list = [1, 2, 3, 4];
let left = 0;
let right = list.length - 1;

while (left < right) {
  [list[left], list[right]] = [list[right], list[left]];
  left++;
  right--;
}

console.log(list);`,
      output: "[4,3,2,1]",
    },
    "Building a reversed copy keeps the original safe, but the new array takes `O(n)` extra space.",
    {
      code: `const original = [1, 2, 3];
const copy = [];

for (let i = original.length - 1; i >= 0; i--) copy.push(original[i]);

console.log(copy, original);`,
      output: "[3,2,1] [1,2,3]",
    },
    "This function makes no array, yet it uses `O(n)` space, because every call waits for the next one to finish.",
    {
      code: `function sumTo(n) {
  if (n === 0) return 0;
  return n + sumTo(n - 1);
}

console.log(sumTo(100));`,
      output: "5050",
    },

    { heading: "Seeing the difference" },
    {
      bars: [
        ["Reverse in place", 2],
        ["Reversed copy", 1000],
        ["Grid of n × n", 1000000],
      ],
      unit: "slots",
      caption: "Extra memory slots needed when the list has 1,000 items.",
    },
    "For recursion, what counts is how deep the calls go, which means how many are waiting at once. Calls that finish before the next one starts do not pile up.",
    "A loop and a recursion can give the same answer with different memory.",
    {
      code: `function withLoop(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function withRecursion(n) {
  if (n <= 1) return 1;
  return n * withRecursion(n - 1);
}

console.log(withLoop(5), withRecursion(5));`,
      output: "120 120",
    },
    { cells: ["f(1)", "f(2)", "f(3)", "f(4)", "f(5)"], vertical: true, under: ["", "", "", "", ""], labels: { 0: "top" }, mark: [0], caption: "The recursion keeps 5 calls waiting at once." },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Task", "Time", "Extra space"],
        ["Add up a list with a loop", "`O(n)`", "`O(1)`"],
        ["Reverse in place", "`O(n)`", "`O(1)`"],
        ["Make a new list with `map`", "`O(n)`", "`O(n)`"],
        ["Add up 1 to n with recursion", "`O(n)`", "`O(n)`"],
        ["Fill an n by n grid", "`O(n²)`", "`O(n²)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting that `map`, `filter`, `slice` and `[...list]` all build new arrays.",
        "Forgetting the call stack when a function is recursive.",
        "Mixing up time and space. A loop that runs `n` times but keeps only one number is `O(1)` space.",
        "Changing the input in place to save memory when the caller still needs the original.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "What is the space complexity of a recursive function that calculates the factorial of `n`?",
        "What is it when a loop does the same job?",
      ],
    },
    "Answers: `O(n)` for the recursion, because `n` calls wait on the stack, and `O(1)` for the loop.",
    { note: "Often you can trade memory for speed: store results to avoid doing work twice." },
  ],
  code: `// O(1) space: only one extra variable
function sum(list) {
  let total = 0;
  for (const n of list) total += n;
  return total;
}

// O(n) space: builds a new list
const doubled = (list) => list.map((n) => n * 2);

console.log(sum([1, 2, 3]));
console.log(doubled([1, 2, 3]));`,
  quiz: [
    ask("What space does one counter use?", ["`O(1)`", "`O(n)`"], 0, "It does not grow with the input."),
    ask("Copying an array of n items needs...", ["`O(1)`", "`O(n)`"], 1, "The copy is as long as the input."),
    ask("A recursive function goes n calls deep. How much call stack space does it use?", ["`O(1)`", "`O(log n)`", "`O(n)`"], 2, "All n calls are waiting at the same time."),
    ask("Which reverses an array without making a new one?", ["`list.toReversed()`", "`list.reverse()`", "`[...list]`"], 1, "`reverse` changes the array itself. `toReversed` returns a new one."),
  ],
};

export default lesson;
