import { ask } from "@/content/ask";

const lesson = {
  id: "recursion",
  title: "Recursion",
  minutes: 8,
  body: [
    { definition: "Recursion is when a function calls itself to solve a smaller piece of the same problem." },
    "Some problems are built from smaller copies of themselves. The factorial of 4 is `4 × 3 × 2 × 1`, which is `4 ×` the factorial of 3.",

    { heading: "Syntax" },
    { syntax: "def name(n):\n    if base_case:\n        return simple_answer\n    return n * name(n - 1)" },
    {
      table: [
        ["Part", "What it means"],
        ["`base_case`", "A test for the smallest problem. The function does not call itself here"],
        ["`return simple_answer`", "The answer you know without more work"],
        ["`name(n - 1)`", "The function calls itself with a smaller value"],
      ],
    },

    { heading: "When to use recursion" },
    {
      list: [
        "When a rule is defined with itself, such as the factorial.",
        "For things that contain things of the same kind, such as folders inside folders.",
        "When it makes the idea clearer than a loop would.",
      ],
    },

    { heading: "Examples" },
    "The factorial function stops when `n` is 1 or less.",
    {
      code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(4))
print(factorial(0))`,
      output: "24\n1",
    },
    { layers: ["factorial(4) = 4 × factorial(3)", "factorial(3) = 3 × factorial(2)", "factorial(2) = 2 × factorial(1)", "factorial(1) = 1"], caption: "Each call waits for the call inside it. Then the answers come back: 1, 2, 6, 24." },
    "Watch the call stack while `factorial(4)` runs. Each call is a box on the stack, and a call can only finish when the call above it has finished.",
    {
      steps: {
        stack: true,
        frames: [
          { cells: [], note: "The program is about to run `print(factorial(4))`. The call stack is empty." },
          { cells: ["factorial(4)"], mark: ["factorial(4)"], note: "`factorial(4)` is called. It needs `factorial(3)`, so it waits." },
          { cells: ["factorial(4)", "factorial(3)"], mark: ["factorial(3)"], note: "`factorial(3)` is called on top. It waits for `factorial(2)`." },
          { cells: ["factorial(4)", "factorial(3)", "factorial(2)"], mark: ["factorial(2)"], note: "`factorial(2)` is called. It waits for `factorial(1)`." },
          { cells: ["factorial(4)", "factorial(3)", "factorial(2)", "factorial(1)"], mark: ["factorial(1)"], note: "`factorial(1)` is called. Here `n <= 1` is true. This is the base case, so it answers 1 without another call." },
          { cells: ["factorial(4)", "factorial(3)", "factorial(2)"], mark: ["factorial(2)"], note: "`factorial(1)` returns 1 and leaves the stack. Now `factorial(2)` can finish: 2 × 1 = 2." },
          { cells: ["factorial(4)", "factorial(3)"], mark: ["factorial(3)"], note: "`factorial(2)` returns 2. Now `factorial(3)` can finish: 3 × 2 = 6." },
          { cells: ["factorial(4)"], mark: ["factorial(4)"], note: "`factorial(3)` returns 6. Now `factorial(4)` can finish: 4 × 6 = 24." },
          { cells: [], note: "`factorial(4)` returns 24 and the stack is empty. `print` shows 24." },
        ],
      },
    },
    "This version prints each step, so you can watch the calls go down and come back.",
    {
      code: `def factorial(n):
    print("call", n)
    if n <= 1:
        return 1
    answer = n * factorial(n - 1)
    print("return", answer)
    return answer

factorial(3)`,
      output: "call 3\ncall 2\ncall 1\nreturn 2\nreturn 6",
    },
    "Adding the first `n` numbers works the same way.",
    {
      code: `def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)

print(total(5))`,
      output: "15",
    },

    { heading: "Recursion or a loop" },
    {
      table: [
        ["Question", "Recursion", "Loop"],
        ["How it repeats", "The function calls itself", "`for` or `while`"],
        ["How it stops", "The base case", "The condition becomes false"],
        ["Memory", "Every waiting call uses some", "Uses very little"],
        ["Very large input", "Can fail with `RecursionError`", "Keeps working"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the base case. The calls never stop and Python gives a `RecursionError`.",
        "Not moving towards the base case, such as calling `factorial(n)` again with the same `n`.",
        "Forgetting `return` before the recursive call. The answer is lost and you get `None`.",
      ],
    },
    { note: "Write the base case first. Then ask: how do I use the answer of a slightly smaller problem?" },

    { heading: "Practice" },
    {
      list: [
        "Write a recursive function that adds the first `n` natural numbers.",
        "Write a recursive function that prints `n` stars, then `n - 1` stars, down to one star.",
      ],
    },
  ],
  code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

for number in range(1, 7):
    print(f"{number}! = {factorial(number)}")`,
  quiz: [
    ask("What is recursion?", ["A function that calls itself", "A loop inside a loop", "A function with no name"], 0, "The function solves a problem by calling itself on a smaller one."),
    ask("What is the base case for?", ["Starting the program", "Stopping the calls", "Printing the result"], 1, "Without it the function would call itself forever."),
    ask("What is `factorial(3)`?", ["`3`", "`9`", "`6`"], 2, "3 × 2 × 1 = 6."),
    ask("What error does endless recursion give?", ["`RecursionError`", "`LoopError`", "`NameError`"], 0, "Python limits how deep the calls can go."),
  ],
};

export default lesson;
