import { ask } from "@/content/ask";

const lesson = {
  id: "conditions",
  title: "Conditions",
  minutes: 9,
  body: [
    { definition: "A condition is a test that is true or false. A conditional statement runs some code only when its condition is true." },
    "`if`, `else if` and `else` run code only when something is true. JavaScript checks the tests from top to bottom and runs only the first block that matches.",
    "For a short either-or, the ternary operator `condition ? a : b` fits on one line.",
    "`&&` means and, `||` means or, `!` means not.",

    "Watch the chain run for `score = 72`.",
    {
      steps: {
        frames: [
          { cells: ["score >= 90", "score >= 70", "else"], labels: { test: 0 }, mark: ["score >= 90"], note: "`score` is 72. The first test, `72 >= 90`, is false. So JavaScript skips this block." },
          { cells: ["score >= 90", "score >= 70", "else"], labels: { test: 1 }, mark: ["score >= 70"], done: ["score >= 90"], note: "The next test, `72 >= 70`, is true. This block runs, and `grade` becomes \"B\"." },
          { cells: ["score >= 90", "score >= 70", "else"], mark: ["score >= 70"], done: ["score >= 90", "else"], note: "JavaScript stops here. The rest of the chain, including `else`, is skipped. Only one block runs." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "if (condition) {\n  // runs when condition is true\n} else if (otherCondition) {\n  // runs when only the second test is true\n} else {\n  // runs when no test is true\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`if`", "Starts the first test"],
        ["`( condition )`", "The test, written in round brackets"],
        ["`{ }`", "The code that belongs to that test"],
        ["`else if`", "Another test. It is optional and can be repeated"],
        ["`else`", "Runs when nothing above matched. It is optional"],
      ],
    },

    { heading: "When to use conditions" },
    {
      list: [
        "To show a different message for different users.",
        "To check input before using it.",
        "To stop an action that is not allowed, such as buying with too little money.",
        "To choose between several cases, such as the days of the week.",
      ],
    },

    { heading: "Examples" },
    "Only the first matching block runs, so put the strictest test first.",
    {
      code: `const score = 85;

if (score >= 90) {
  console.log("Excellent");
} else if (score >= 50) {
  console.log("Passed");
} else {
  console.log("Try again");
}`,
      output: "Passed",
    },
    "A `switch` compares one value with many cases. `break` stops it from running into the next case.",
    {
      code: `const day = "Sat";

switch (day) {
  case "Sat":
  case "Sun":
    console.log("Weekend");
    break;
  default:
    console.log("Weekday");
}`,
      output: "Weekend",
    },
    "A ternary picks one of two values.",
    {
      code: `const items = 1;
console.log(items + (items === 1 ? " item" : " items"));`,
      output: "1 item",
    },

    "In an `else if` chain the order matters. A very wide test placed first catches everything, and the tests below it never get a chance.",
    { tree: ["age < 0?", "Not valid", ["age < 18?", "Child", "Adult"]], caption: "Left branch means yes, right branch means no" },
    {
      code: `const age = 12;

if (age < 0) {
  console.log("Not a valid age");
} else if (age < 18) {
  console.log("Child");
} else {
  console.log("Adult");
}`,
      output: "Child",
    },

    { heading: "Ways to make a decision" },
    {
      table: [
        ["Form", "Best for"],
        ["`if`", "Doing something only in one case"],
        ["`if ... else`", "Two possible paths"],
        ["`else if`", "Several tests in order"],
        ["`switch`", "One value compared with many exact options"],
        ["`a ? b : c`", "Choosing one of two values"],
        ["`&&`, `||`, `!`", "Joining or reversing tests"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `if (x = 5)`. This stores `5` in `x`. Use `===` to compare.",
        "Writing `;` right after `if (...)`. The block then runs every time.",
        "Forgetting `break` in a `switch`, so the next case runs too.",
        "Writing `if (x === 1 || 2)`. Write `x === 1 || x === 2`.",
        "Putting a wide test such as `age > 0` before a narrow one such as `age > 18`. The narrow block then never runs.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Use logical operators to check whether an age is between 10 and 20.",
        "Write a `switch` that prints the day name for a number from 1 to 7.",
        "Check whether a number can be divided by 2 and by 3.",
        "Check whether a number can be divided by 2 or by 3.",
        "With a ternary, print `You can drive` for an age of 18 or more, and `You cannot drive` otherwise.",
      ],
    },
    { note: "A condition does not have to be a comparison. `if (name)` is true when `name` is not empty, because an empty string counts as false." },
  ],
  code: `const hour = 14;

if (hour < 12) {
  console.log("Good morning");
} else if (hour < 18) {
  console.log("Good afternoon");
} else {
  console.log("Good evening");
}

const open = hour >= 9 && hour < 17;
console.log(open ? "Open" : "Closed");`,
  quiz: [
    ask("What does `&&` mean?", ["or", "and", "not"], 1, "Both sides must be true."),
    ask("What is `3 > 2 ? \"yes\" : \"no\"`?", ["`\"yes\"`", "`\"no\"`", "`true`"], 0, "The condition is true, so the first value."),
    ask("What happens in a `switch` case without `break`?", ["The program stops with an error", "The `switch` starts again", "The code of the next case also runs"], 2, "This is called falling through."),
    ask("In an `if` / `else if` chain, how many blocks can run?", ["Every block with a true test", "At most one", "Always two"], 1, "JavaScript stops after the first true test."),
  ],
};

export default lesson;
