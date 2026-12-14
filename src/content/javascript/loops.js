import { ask } from "@/content/ask";

const lesson = {
  id: "loops",
  title: "Loops",
  minutes: 9,
  body: [
    { definition: "A loop is code that runs again and again, as long as a condition is true or once for each item in a list." },
    "A loop repeats code. A `for` loop has a start, a condition and a step. `for...of` walks through a list.",
    "Each run of the loop is called an iteration.",
    "Watch `i` walk through `nums = [10, 20, 30, 40]` in `for (let i = 0; i < nums.length; i++)`.",
    {
      steps: {
        frames: [
          { cells: [10, 20, 30, 40], labels: { i: 0 }, mark: [10], note: "`i` is 0. The check `0 < 4` is true, so the loop body runs with `nums[0]`, which is 10." },
          { cells: [10, 20, 30, 40], labels: { i: 1 }, mark: [20], done: [10], note: "`i++` makes `i` equal to 1. `1 < 4` is true, so the body runs with 20." },
          { cells: [10, 20, 30, 40], labels: { i: 2 }, mark: [30], done: [10, 20], note: "`i` is 2. `2 < 4` is true, so the body runs with 30." },
          { cells: [10, 20, 30, 40], labels: { i: 3 }, mark: [40], done: [10, 20, 30], note: "`i` is 3. `3 < 4` is true, so the body runs with 40." },
          { cells: [10, 20, 30, 40], done: [10, 20, 30, 40], note: "`i` becomes 4. `4 < 4` is false, so the loop stops. The body ran 4 times." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "for (start; condition; step) {\n  // code to repeat\n}\n\nfor (const item of list) { }\n\nwhile (condition) { }\n\ndo { } while (condition);" },
    {
      table: [
        ["Part", "What it means"],
        ["`start`", "Runs once, before the loop. Often `let i = 0`"],
        ["`condition`", "Checked before each run. The loop stops when it is false"],
        ["`step`", "Runs after each time. Often `i++`"],
        ["`item`", "The current value from the list"],
      ],
    },

    { flow: ["let i = 1", "Is i <= 4?", "Run the body", "i++, then test again"], caption: "A for loop ends when the test is false" },

    { heading: "When to use loops" },
    {
      list: [
        "To do the same thing for every item in a list.",
        "To add up numbers or count things.",
        "To search for a value and stop when you find it.",
        "To keep trying until something succeeds.",
      ],
    },

    { heading: "Examples" },
    "A `for` loop is a good choice when you know how many times to repeat.",
    {
      code: `let total = 0;
for (let i = 1; i <= 4; i++) {
  total += i;
}
console.log(total);`,
      output: "10",
    },
    "`continue` skips to the next run, and `break` ends the loop.",
    {
      code: `for (let i = 1; i <= 10; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  console.log(i);
}`,
      output: "1\n3\n4",
    },
    "A `do...while` loop checks the condition at the end, so it always runs at least once.",
    {
      code: `let n = 10;
do {
  console.log("n is", n);
  n++;
} while (n < 5);`,
      output: "n is 10",
    },

    "`for...in` gives the keys of an object, one at a time.",
    {
      code: `const marks = { Ali: 98, Sara: 70, Omar: 75 };

for (const name in marks) {
  console.log(name + ": " + marks[name]);
}`,
      output: "Ali: 98\nSara: 70\nOmar: 75",
    },
    "`for...of` gives the values of something that can be walked through in order, such as a string or an array.",
    {
      code: `for (const letter of "web") {
  console.log(letter);
}`,
      output: "w\ne\nb",
    },
    "A `while` loop is useful when you do not know how many tries you will need.",
    {
      code: `const guesses = [3, 9, 7];
const secret = 7;
let i = 0;

while (guesses[i] !== secret) {
  console.log(guesses[i] + ": try again");
  i++;
}
console.log("Correct!");`,
      output: "3: try again\n9: try again\nCorrect!",
    },

    { heading: "Loop reference" },
    {
      table: [
        ["Loop or keyword", "What it does"],
        ["`for`", "Repeats with a counter"],
        ["`for...of`", "Goes through the values of an array or string"],
        ["`for...in`", "Goes through the keys of an object"],
        ["`while`", "Repeats while a condition is true"],
        ["`do...while`", "Like `while`, but runs once first"],
        ["`break`", "Leaves the loop"],
        ["`continue`", "Skips to the next run"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `i <= list.length`. The last index is `length - 1`, so use `<`.",
        "Forgetting to change the variable in a `while` loop, so it never ends.",
        "Using `for...in` on an array. It gives the index as text, not the value.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Print the marks in `const marks = { ali: 98, sara: 70, omar: 75 };` with a `for` loop. Hint: `Object.keys`.",
        "Do the same with a `for...in` loop.",
        "Keep printing `try again` until the right number is entered. On a web page you can ask with `prompt`.",
        "Write one small example of your own for `for`, `for...of`, `while` and `do...while`.",
      ],
    },
    { note: "Make sure the condition eventually becomes false. An endless loop is stopped here after a few seconds." },
  ],
  code: `for (let i = 1; i <= 5; i++) {
  console.log("Count", i);
}

const fruits = ["apple", "banana", "mango"];
for (const fruit of fruits) {
  console.log(fruit);
}

let n = 3;
while (n > 0) {
  console.log("n is", n);
  n--;
}`,
  quiz: [
    ask("How many times does `i < 3` run, starting at 0?", ["2", "3", "4"], 1, "For `i` = 0, 1 and 2."),
    ask("Which loop walks through a list's values?", ["`for...of`", "`for...in`", "`do...if`"], 0, "`for...in` walks through keys instead."),
    ask("What does `break` do inside a loop?", ["Skips one run", "Restarts the loop", "Ends the loop"], 2, "Code continues after the loop."),
    ask("Which loop always runs at least once?", ["`while`", "`do...while`", "`for`"], 1, "Its condition is checked after the first run."),
  ],
};

export default lesson;
