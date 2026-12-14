import { ask } from "@/content/ask";

const lesson = {
  id: "testing-intro",
  title: "Testing your code",
  minutes: 9,
  body: [
    { definition: "A test is a small piece of code that runs your code and checks that the result is what you expect. It tells you at once when something breaks." },
    "Without tests, you check your code by hand: run it, look, and hope. That gets slow, and you forget cases. A test does the check for you, in a second, every time.",
    "A good test is small. It checks one thing, and its name says what that thing is.",

    {
      flow: [
        ["Arrange", "prepare the input"],
        ["Act", "call your function"],
        ["Assert", "check the result"],
      ],
      via: ["then", "then"],
      mark: [2],
      caption: "Most tests have three steps: arrange, act, assert",
    },

    "Watch a test pass, and then catch a bug.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["Arrange", "Act", "Assert", "PASS"], mark: ["Arrange"], note: "Arrange: prepare the input. For `add`, the input is 2 and 3." },
          { cells: ["Arrange", "Act", "Assert", "PASS"], mark: ["Act"], done: ["Arrange"], note: "Act: call the code. `add(2, 3)` returns 5." },
          { cells: ["Arrange", "Act", "Assert", "PASS"], mark: ["Assert"], done: ["Arrange", "Act"], note: "Assert: compare the result with what you expect. 5 is what we expected." },
          { cells: ["Arrange", "Act", "Assert", "PASS"], mark: ["PASS"], done: ["Arrange", "Act", "Assert"], note: "They match, so the test passes." },
          { cells: ["Arrange", "Act", "Assert", "FAIL"], mark: ["Act"], done: ["Arrange"], note: "Now someone breaks `add` by mistake, and `add(2, 3)` returns 4. The test runs again." },
          { cells: ["Arrange", "Act", "Assert", "FAIL"], mark: ["FAIL"], done: ["Arrange", "Act", "Assert"], note: "The assert compares 4 with the expected 5. They are different, so the test fails and shows you the bug at once." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "test(\"name of the test\", () => {\n  const result = add(2, 3);\n  expect(result).toBe(5);\n});" },
    {
      table: [
        ["Part", "What it means"],
        ["`test(name, fn)`", "One test. The name says what it checks"],
        ["`expect(value)`", "Starts a check on a value"],
        ["`toBe(expected)`", "Passes if the value equals the expected one"],
        ["Pass", "The check was true, and nothing was thrown"],
        ["Fail", "The check was false, and the test reports an error"],
      ],
    },
    "A test fails when it throws an error. An assertion is a function that throws if something is wrong.",

    { heading: "When to write tests" },
    {
      list: [
        "For functions that calculate something, such as prices or dates.",
        "After you fix a bug. Write a test that fails with the bug, then make it pass.",
        "Before you change code that already works. The tests tell you if you broke it.",
        "For quick throwaway pages, a test may not be worth the time.",
      ],
    },

    { heading: "Examples" },
    "This small test tool is only 10 lines. Real tools, such as Jest, Vitest and the one built into Node.js, do the same and add much more. The last test is wrong on purpose, so you can see a failure.",
    {
      code: `function test(name, fn) {
  try {
    fn();
    console.log("pass:", name);
  } catch (error) {
    console.log("FAIL:", name, "-", error.message);
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error("expected " + expected + " but got " + actual);
      }
    },
  };
}

const add = (a, b) => a + b;

test("adds two numbers", () => expect(add(2, 3)).toBe(5));
test("adds two negatives", () => expect(add(-1, -1)).toBe(-2));
test("this one is wrong", () => expect(add(2, 2)).toBe(5));`,
      output: "pass: adds two numbers\npass: adds two negatives\nFAIL: this one is wrong - expected 5 but got 4",
    },
    {
      sequence: {
        actors: ["Test runner", "Your function"],
        steps: [
          ["Test runner", "Your function", "add(2, 3)"],
          ["Your function", "Test runner", "5", "reply"],
        ],
      },
      caption: "The runner calls your function. Then it compares the answer (5) with the one you expect",
    },
    "You can also check that a function fails in the right way.",
    {
      code: `function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

try {
  divide(1, 0);
  console.log("FAIL: no error");
} catch (error) {
  console.log(error.message === "Cannot divide by zero" ? "pass: throws on zero" : "FAIL");
}`,
      output: "pass: throws on zero",
    },

    { heading: "With a real tool" },
    "In a project, you install a test tool and put tests in files such as `math.test.js`. Then one command runs them all.",
    {
      code: `import { add } from "./math.js";

test("adds two numbers", () => {
  expect(add(2, 3)).toBe(5);
});

test("adds a negative number", () => {
  expect(add(5, -2)).toBe(3);
});`,
    },
    { code: "npm install --save-dev vitest\nnpx vitest", language: "terminal" },
    {
      table: [
        ["Tool", "Good to know"],
        ["Node test runner", "Built into Node.js. Run `node --test`"],
        ["Vitest", "Fast and works well with Vite projects"],
        ["Jest", "Very common. Many examples online"],
        ["Playwright", "Tests the whole app in a real browser"],
      ],
    },

    { heading: "What makes a good test" },
    {
      list: [
        "It has a clear name, such as \"adds two negatives\".",
        "It checks one idea.",
        "It does not depend on other tests or on the order they run.",
        "It covers the normal case, the edge cases (zero, empty, very large) and the error case.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "A test with no assertion. It always passes and proves nothing.",
        "Writing tests that copy the code they test. If both are wrong in the same way, nothing is caught.",
        "A test that depends on the time or on random numbers. It passes one day and fails the next.",
        "Ignoring a failing test. A red test is a message that something is wrong.",
      ],
    },
    { note: "A green test does not prove your code is perfect. It proves that the cases you wrote still work." },
  ],
  code: `function test(name, fn) {
  try {
    fn();
    console.log("pass:", name);
  } catch (error) {
    console.log("FAIL:", name, "-", error.message);
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error("expected " + expected + " but got " + actual);
      }
    },
  };
}

const add = (a, b) => a + b;

test("adds two numbers", () => expect(add(2, 3)).toBe(5));
test("adds two negatives", () => expect(add(-1, -1)).toBe(-2));
test("this one is wrong", () => expect(add(2, 2)).toBe(5));`,
  quiz: [
    ask("What is a test?", ["Code that checks your code", "A comment", "A kind of loop"], 0, "It runs your code and compares the result."),
    ask("What are the three steps of a test?", ["Read, write, save", "Arrange, act, assert", "Start, stop, restart"], 1, "Prepare, run, check."),
    ask("When does a test fail?", ["When it takes long", "When an error is thrown", "When it has a name"], 1, "A failed assertion throws an error."),
    ask("Why write a test after you fix a bug?", ["To make the page faster", "So the bug cannot come back unseen", "To remove old code"], 1, "The test fails if the bug returns."),
    ask("Which is a test tool?", ["Vitest", "CSS", "HTML"], 0, "Vitest, Jest and the Node test runner run your tests."),
  ],
};

export default lesson;
