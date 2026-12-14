import { ask } from "@/content/ask";

const lesson = {
  id: "numbers",
  title: "Numbers and maths",
  minutes: 7,
  body: [
    { definition: "Python has two everyday number types: `int` for whole numbers and `float` for numbers with a decimal point." },
    "You can calculate with them directly. Python follows the normal order of maths: powers first, then multiply and divide, then add and subtract.",

    "Watch the same two numbers go through four different operators.",
    {
      steps: {
        lanes: ["Calculation", "Result"],
        frames: [
          { lanes: [["7 / 2", "7 // 2", "7 % 2", "2 ** 3"], []], note: "Four calculations. The first three use the numbers 7 and 2." },
          { lanes: [["7 / 2", "7 // 2", "7 % 2", "2 ** 3"], ["3.5"]], mark: ["7 / 2", "3.5"], note: "`/` divides, and always gives a float." },
          { lanes: [["7 / 2", "7 // 2", "7 % 2", "2 ** 3"], ["3.5", "3"]], mark: ["7 // 2", "3"], note: "`//` divides and drops everything after the decimal point." },
          { lanes: [["7 / 2", "7 // 2", "7 % 2", "2 ** 3"], ["3.5", "3", "1"]], mark: ["7 % 2", "1"], note: "`%` gives the remainder. 7 is 2 × 3, with 1 left over." },
          { lanes: [["7 / 2", "7 // 2", "7 % 2", "2 ** 3"], ["3.5", "3", "1", "8"]], mark: ["2 ** 3", "8"], note: "`**` is the power: 2 × 2 × 2 is 8." },
          { lanes: [["0.1 + 0.2"], ["0.30000000000000004"]], mark: ["0.30000000000000004"], note: "Floats are stored in binary, so a tiny error can show. `round(0.1 + 0.2, 2)` gives 0.3." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "a + b\nround(number, places)\nimport math\nmath.sqrt(number)" },
    {
      table: [
        ["Part", "What it means"],
        ["`a + b`", "Two numbers with an operator between them"],
        ["`round(number, places)`", "Rounds a number to some decimal places"],
        ["`import math`", "Loads extra maths tools"],
        ["`math.sqrt(number)`", "Uses one of those tools: the square root"],
      ],
    },

    { heading: "When to use number tools" },
    {
      list: [
        "To work out prices, totals and averages.",
        "To split things into equal groups and find what is left over.",
        "To round a long decimal result before you show it.",
      ],
    },

    { heading: "Examples" },
    "`/` always gives a `float`. `//` divides and rounds down, and `%` gives the remainder.",
    {
      code: `print(17 / 5)
print(17 // 5)
print(17 % 5)
print(10 / 2)`,
      output: "3.4\n3\n2\n5.0",
    },
    {
      cells: ["5", "5", "5", "2"],
      under: ["group 1", "group 2", "group 3", "left over"],
      mark: [3],
      braces: [[0, 2, "3 full groups: 17 // 5 = 3"], [3, 3, "17 % 5 = 2"]],
      caption: "17 split into groups of 5: three full groups (`//`) and 2 left over (`%`).",
    },
    "Decimal numbers are stored with tiny errors. Round them before showing them.",
    {
      code: `total = 0.1 + 0.2
print(total)
print(round(total, 2))`,
      output: "0.30000000000000004\n0.3",
    },
    "The `math` module has more tools.",
    {
      code: `import math

print(math.sqrt(81))
print(math.floor(4.9))
print(math.ceil(4.1))`,
      output: "9.0\n4\n5",
    },

    { heading: "Operators and tools" },
    {
      table: [
        ["Code", "Meaning", "Result"],
        ["`7 + 2`", "Add", "`9`"],
        ["`7 - 2`", "Subtract", "`5`"],
        ["`7 * 2`", "Multiply", "`14`"],
        ["`7 / 2`", "Divide", "`3.5`"],
        ["`7 // 2`", "Divide and round down", "`3`"],
        ["`7 % 2`", "Remainder", "`1`"],
        ["`7 ** 2`", "Power", "`49`"],
        ["`abs(-7)`", "Size without the sign", "`7`"],
        ["`min(7, 2)`", "Smallest", "`2`"],
        ["`max(7, 2)`", "Biggest", "`7`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `^` for powers. In Python a power is `**`.",
        "Dividing by zero. This stops the program with a `ZeroDivisionError`.",
        "Comparing two decimal results with `==`. Use `math.isclose()` instead.",
        "Expecting `round(2.5)` to give `3`. It gives `2`, because a half goes to the even neighbour.",
      ],
    },
    { note: "You can write `1_000_000` instead of `1000000`. The underscores only help you read it." },

    { heading: "Practice" },
    {
      list: [
        "Add two numbers and print the result.",
        "Find the remainder when a number is divided by 2. What does it tell you about the number?",
        "Print the square of a number.",
      ],
    },
  ],
  code: `import math

slices = 23
people = 4

print("Each gets", slices // people)
print("Left over", slices % people)
print("Average", slices / people)
print("Square root of 144:", math.sqrt(144))`,
  quiz: [
    ask("What does `9 // 2` give?", ["`4.5`", "`4`", "`5`"], 1, "`//` divides and rounds down."),
    ask("What does `9 % 4` give?", ["`1`", "`2`", "`5`"], 0, "4 goes into 9 twice, and 1 is left over."),
    ask("How do you write 5 to the power of 2?", ["`5 ^ 2`", "`pow 5 2`", "`5 ** 2`"], 2, "`**` is the power operator."),
    ask("What type is the result of `8 / 4`?", ["`int`", "`float`", "`str`"], 1, "`/` always gives a `float`, so the result is `2.0`."),
    ask("Which line must come before using `math.sqrt()`?", ["`import math`", "`use math`", "`include math`"], 0, "A module has to be imported first."),
  ],
};

export default lesson;
