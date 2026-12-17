import { ask } from "@/content/ask";

const lesson = {
  id: "big-o",
  title: "Big-O notation",
  minutes: 14,
  body: [
    { definition: "Big-O notation describes how the number of steps (or the amount of memory) an algorithm needs grows as its input gets bigger." },
    "Big-O ignores small details and keeps the shape of the growth.",
    "The letter `n` stands for the size of the input, such as the number of items in an array. Big-O does not measure seconds, because seconds depend on the computer.",
    "Time complexity is the study of how the running time of an algorithm grows with the size of its input. Big-O is the usual way to write it.",
    "The same algorithm can be lucky or unlucky. Searching a list can find the item first (best case) or last (worst case). When nothing else is said, a Big-O for an algorithm usually means the worst case.",

    { heading: "Why not just count seconds?" },
    "A fast computer and a slow one give different times for the same code. So we count steps and watch how the count grows.",
    "Imagine two ways to do a job. Method A takes `n²` steps. Method B takes `20n` steps.",
    {
      chart: {
        x: [10, 20, 30, 40, 50],
        series: [
          ["A: n²", [100, 400, 900, 1600, 2500]],
          ["B: 20n", [200, 400, 600, 800, 1000]],
        ],
        xLabel: "n",
        yLabel: "Steps",
      },
      caption: "A is cheaper for 10 items. They tie at 20. From then on B wins by more and more.",
    },
    "A method that looks good on small inputs can lose badly on large ones.",
    "Here is an everyday picture. Sending photos to a friend over the internet takes longer when there are more of them: `O(n)`. Walking to their house with a memory stick is the same walk for one photo or a thousand: `O(1)`. This counts only the walk, not the copying.",

    { heading: "How to work out Big-O" },
    {
      list: [
        "Decide what `n` is. It is usually the number of items in the input.",
        "See how many times the main steps run when `n` grows. One loop over all the items runs them `n` times.",
        "Add the costs of parts that run one after another. Multiply the costs of parts that are inside each other.",
        "Remove constant numbers: `2n` steps is written `O(n)`.",
        "Keep only the fastest growing part: `n² + n` steps is written `O(n²)`.",
        "Keep every separate input. Painting a wall of `m` rows and `n` columns of tiles is `O(m × n)`.",
      ],
    },

    { heading: "Syntax" },
    { syntax: `// O(1): the same work for any size
const first = list[0];

// O(n): one loop
for (const item of list) { }

// O(n²): a loop inside a loop
for (const a of list) {
  for (const b of list) { }
}

// O(log n): cut the size in half each time
while (n > 1) n = Math.floor(n / 2);` },
    {
      table: [
        ["Part", "What it means"],
        ["`O( )`", "Read it as order of. It describes growth, not an exact count"],
        ["`n`", "The size of the input"],
        ["The text inside", "How the work grows when `n` grows"],
      ],
    },

    {
      table: [
        ["Steps counted", "Big-O", "Rule used"],
        ["`3n`", "`O(n)`", "Drop the constant"],
        ["`5n² + 2n + 36`", "`O(n²)`", "Keep the biggest term"],
        ["`500`", "`O(1)`", "No `n` at all"],
        ["`m + n`", "`O(m + n)`", "Two inputs, one after the other"],
        ["`m × n`", "`O(m × n)`", "Two inputs, one inside the other"],
      ],
    },

    { heading: "What is log n?" },
    "`log n` is the number of times you can cut `n` in half until 1 is left.",
    { flow: ["8", "4", "2", "1"], caption: "Three halvings take 8 down to 1, so `log 8 = 3`. In the same way `log 4 = 2`." },

    { heading: "When to use Big-O" },
    {
      list: [
        "To compare two ways of solving the same problem.",
        "To check whether code will still be fast when the data is large.",
        "To explain the cost of your solution, for example in a job interview.",
      ],
    },

    { heading: "Examples" },
    "One loop does `n` steps, but a loop inside a loop does `n × n` steps.",
    {
      code: `const n = 10;
let one = 0;
let nested = 0;

for (let i = 0; i < n; i++) one++;

for (let i = 0; i < n; i++)
  for (let j = 0; j < n; j++) nested++;

console.log(one, nested);`,
      output: "10 100",
    },
    "Halving is very fast. Even a million can only be halved a few times, which is why `O(log n)` grows so slowly.",
    {
      code: `function halvings(n) {
  let count = 0;
  while (n > 1) {
    n = Math.floor(n / 2);
    count++;
  }
  return count;
}

console.log(halvings(1000));
console.log(halvings(1000000));`,
      output: "9\n19",
    },
    "With two inputs, keep both letters. This paints every tile of a wall.",
    {
      code: `const rows = 3;
const columns = 4;
let painted = 0;

for (let r = 0; r < rows; r++)
  for (let c = 0; c < columns; c++) painted++;

console.log(painted);`,
      output: "12",
    },
    "Two loops one after the other do `2n` steps. That is still `O(n)`, not `O(n²)`.",
    {
      code: `const list = [4, 8, 2, 6];
let total = 0;
let biggest = list[0];

for (const n of list) total += n;
for (const n of list) if (n > biggest) biggest = n;

console.log(total, biggest);`,
      output: "20 8",
    },

    { heading: "Time and space complexity" },
    "The table lists common growth rates from slowest growing (best) to fastest growing (worst). The step counts are rough.",
    {
      chart: {
        x: [2, 4, 6, 8, 10],
        series: [
          ["O(n²)", [4, 16, 36, 64, 100]],
          ["O(n log n)", [2, 8, 15.5, 24, 33.2]],
          ["O(n)", [2, 4, 6, 8, 10]],
          ["O(log n)", [1, 2, 2.6, 3, 3.3]],
          ["O(1)", [1, 1, 1, 1, 1]],
        ],
        xLabel: "n",
        yLabel: "Steps",
      },
      caption: "The higher a line climbs, the slower the algorithm gets as `n` grows. `O(2^n)` would leave this chart almost at once.",
    },
    {
      table: [
        ["Big-O", "Name", "Steps for n = 10", "Steps for n = 1000", "Example"],
        ["`O(1)`", "Constant", "1", "1", "Reading `arr[0]`"],
        ["`O(log n)`", "Logarithmic", "3", "10", "Binary search"],
        ["`O(n)`", "Linear", "10", "1,000", "One loop"],
        ["`O(n log n)`", "Linearithmic", "33", "10,000", "Merge sort"],
        ["`O(n²)`", "Quadratic", "100", "1,000,000", "A loop inside a loop"],
        ["`O(2^n)`", "Exponential", "1,024", "Far too many to finish", "Trying every subset"],
        ["`O(n!)`", "Factorial", "3,628,800", "Far too many to finish", "Trying every order"],
      ],
    },

    "From best to worst: `1 < log n < n < n log n < n² < n³ < 2^n < n! < n^n`.",

    { heading: "Common mistakes" },
    {
      list: [
        "Calling two separate loops `O(n²)`. Loops that are not nested are added, so the result is `O(n)`.",
        "Forgetting hidden loops. `includes`, `indexOf`, `slice` and `[...list]` can each go through the whole array.",
        "Thinking `O(1)` means instant. It means the cost does not grow with the input.",
        "Using `n` for two different inputs. A loop over one list inside a loop over another is `O(n × m)`.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Method A takes `n²` steps and method B takes `20n`. Which is better for 10 items? Which for 1,000 items?",
        "Write `4n + 10`, `n³ + n²` and `7` in Big-O.",
      ],
    },
    "Answers: A for 10 items (100 steps against 200), and B for 1,000 items (20,000 against 1,000,000). Then `O(n)`, `O(n³)` and `O(1)`.",
    { note: "Run the example in the editor and compare how fast the two step counts grow." },
  ],
  code: `function steps(n) {
  let one = 0;
  for (let i = 0; i < n; i++) one++;

  let nested = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) nested++;

  console.log(\`n=\${n}  one loop: \${one}  two loops: \${nested}\`);
}

steps(10);
steps(100);
steps(1000);`,
  quiz: [
    ask("What is the Big-O of one loop over n items?", ["`O(1)`", "`O(n)`", "`O(n²)`"], 1, "The work grows in step with n."),
    ask("Which grows the slowest?", ["`O(n)`", "`O(n²)`", "`O(log n)`"], 2, "`log n` barely grows even for huge inputs."),
    ask("A loop over n items is followed by a second loop over n items. What is the total?", ["`O(n)`", "`O(n²)`", "`O(log n)`"], 0, "Loops one after another are added: `2n`, which is `O(n)`."),
    ask("What can `list.includes(x)` cost for an array of n items?", ["`O(1)`", "`O(log n)`", "`O(n)`"], 2, "In the worst case it checks every item."),
  ],
};

export default lesson;
