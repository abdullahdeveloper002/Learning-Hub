import { ask } from "@/content/ask";

const lesson = {
  id: "testing",
  title: "Testing with node:test",
  minutes: 9,
  body: [
    { definition: "A test is a small piece of code that runs your code and checks that the result is what you expect. `node:test` is the test runner built into Node: it finds your tests, runs them and reports which ones passed." },
    "After every change you have the same question: did I break something? Checking by hand, with one curl command after another, is slow, and you forget cases. Tests check everything in a second, every time, in the same way. They let you change code without fear.",
    {
      flow: [["Write a function", "cart.js"], ["Write a test", "cart.test.js"], ["node --test", "runs every test"], ["Read the report", "pass or fail"]],
      caption: "A test file sits beside the file it tests.",
    },

    { heading: "Syntax" },
    { syntax: `import test from "node:test";
import assert from "node:assert/strict";

test("what should happen", () => {
  assert.equal(actual, expected);
});` },
    {
      table: [
        ["Part", "What it means"],
        ["`test(name, fn)`", "One test. It passes when `fn` finishes without an error"],
        ["`assert.equal(a, b)`", "Throws an error when `a` and `b` are not the same value"],
        ["`node:assert/strict`", "The strict version of `assert`. It never converts a type before it compares"],
        ["`node --test`", "Runs every test file in the project"],
      ],
    },

    { heading: "Testing a function" },
    "Take the `cartTotal` function from the lesson on debugging, in `cart.js`. Save this test beside it as `cart.test.js`. `node --test` looks for files whose names end in `.test.js`, and for files in a folder named `test`. In its report, each line with a tick is a test that passed. The times will differ on your computer.",
    {
      code: `import test from "node:test";
import assert from "node:assert/strict";
import { cartTotal } from "./cart.js";

test("adds up the price of every item", () => {
  const items = [
    { price: 200, quantity: 2 },
    { price: 50, quantity: 1 },
  ];
  assert.equal(cartTotal(items), 450);
});

test("an empty cart costs 0", () => {
  assert.equal(cartTotal([]), 0);
});`,
    },
    {
      code: `node --test`,
      language: "terminal",
      output: `✔ adds up the price of every item (1.4733ms)
✔ an empty cart costs 0 (0.3047ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 221.1302`,
    },

    { heading: "A failing test" },
    "This function should take a percentage off a total. It has a bug, and the test finds it.",
    {
      code: `export function applyDiscount(total, percent) {
  if (percent < 0 || percent > 100) {
    throw new Error("percent must be between 0 and 100");
  }
  return total - total * percent;
}`,
    },
    {
      code: `import test from "node:test";
import assert from "node:assert/strict";
import { applyDiscount } from "./discount.js";

test("takes 10 percent off", () => {
  assert.equal(applyDiscount(200, 10), 180);
});`,
    },
    {
      code: `node --test discount.test.js`,
      language: "terminal",
      output: `✖ takes 10 percent off (1.6907ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 134.3032

✖ failing tests:

test at discount.test.js:5:1
✖ takes 10 percent off (1.6907ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  -1800 !== 180`,
    },
    "Node prints a stack trace after these lines. The line that matters is `-1800 !== 180`: the function gave `-1800` and the test expected `180`. The code forgot to divide by 100. Change the last line to `return total - (total * percent) / 100;` and the test passes.",

    { heading: "Testing an async function" },
    "Give `test` an `async` function and use `await` inside it. Node waits for the promise before it decides whether the test passed. This function reads a list of students from a JSON file. Both tests below pass when `students.json` holds two students and `missing.json` does not exist.",
    {
      code: `import { readFile } from "node:fs/promises";

export async function loadStudents(file) {
  const text = await readFile(file, "utf8");
  return JSON.parse(text);
}`,
    },
    {
      code: `import test from "node:test";
import assert from "node:assert/strict";
import { loadStudents } from "./students.js";

test("loads the students from a file", async () => {
  const students = await loadStudents("students.json");
  assert.equal(students.length, 2);
  assert.deepEqual(students[0], { name: "Sara Khan", city: "Karachi" });
});

test("fails when the file is missing", async () => {
  await assert.rejects(loadStudents("missing.json"));
});`,
    },
    {
      table: [
        ["Check", "Passes when"],
        ["`assert.equal(a, b)`", "`a` and `b` are the same value, as with `===`"],
        ["`assert.deepEqual(a, b)`", "Two objects or arrays have the same content"],
        ["`assert.ok(value)`", "The value is truthy"],
        ["`assert.throws(fn)`", "Calling `fn` throws an error"],
        ["`await assert.rejects(promise)`", "The promise is rejected"],
      ],
    },

    { heading: "Running tests with npm" },
    "Add `\"test\": \"node --test\"` to the `scripts` in `package.json`. Then `npm test` runs all the tests. Every Node project uses this same command, whatever test tool it has. While you work, `node --test --watch` runs the tests again each time you save a file.",

    { heading: "Common mistakes" },
    {
      list: [
        "Comparing objects with `assert.equal`. Two objects with the same content are still two different objects. Use `assert.deepEqual`.",
        "Forgetting `await` in an async test. The test ends before the check runs, so it passes even when the code is wrong.",
        "Giving the file a name such as `carttest.js`. `node --test` does not find it. End the name with `.test.js`.",
        "Testing only the normal case. Also test the empty list, the missing file and the wrong input. Bugs live there.",
      ],
    },
  ],
  quiz: [
    ask("When does a test pass?", ["When it prints something", "When its function finishes without an error", "When it returns `true`"], 1, "A failed `assert` throws an error, and that makes the test fail."),
    ask("Which check compares the content of two arrays?", ["`assert.deepEqual`", "`assert.equal`", "`assert.ok`"], 0, "`deepEqual` looks inside objects and arrays."),
    ask("Which file does `node --test` find by itself?", ["`cart.js`", "`cart-check.js`", "`cart.test.js`"], 2, "It looks for names that end in `.test.js`, and for files in a `test` folder."),
    ask("An async test calls `assert.rejects(...)` without `await`. What is the risk?", ["The test runs twice", "The test can pass even when the check fails", "Node refuses to start"], 1, "Without `await`, the test is over before the check has finished."),
  ],
};

export default lesson;
