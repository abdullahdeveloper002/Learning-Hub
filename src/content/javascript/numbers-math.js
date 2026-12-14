import { ask } from "@/content/ask";

const lesson = {
  id: "numbers-math",
  title: "Numbers and Math",
  minutes: 7,
  body: [
    { definition: "A number is a value you can calculate with. `Math` is a built-in object with tools for common calculations." },
    "JavaScript has one `number` type for both whole numbers and decimals. A separate type, `bigint`, exists for very large whole numbers.",
    "The `Math` object has useful helpers for rounding, finding the largest value and making random numbers.",

    {
      cells: [3, 4, 5, 6],
      mark: [1, 2],
      labels: { 1: "floor", 2: "round, ceil" },
      under: ["", "", "", ""],
      caption: "`4.6` sits between 4 and 5. `Math.floor` goes down to 4. `Math.round` and `Math.ceil` go to 5.",
    },

    "Watch four ways to turn 4.6 into a whole number.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["4", "4.6", "5"], mark: ["4.6"], note: "`x` is 4.6. It sits between 4 and 5." },
          { cells: ["4", "4.6", "5"], labels: { floor: 0 }, mark: ["4"], note: "`Math.floor(4.6)` goes down to 4." },
          { cells: ["4", "4.6", "5"], labels: { ceil: 2 }, mark: ["5"], note: "`Math.ceil(4.6)` goes up to 5." },
          { cells: ["4", "4.6", "5"], labels: { round: 2 }, mark: ["5"], note: "`Math.round(4.6)` goes to the nearest whole number. 4.6 is nearer to 5." },
          { cells: ["4", "4.6", "5"], labels: { trunc: 0 }, mark: ["4"], note: "`Math.trunc(4.6)` cuts off the decimals and gives 4. For a negative number, `trunc` and `floor` give different answers." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "Math.method(value)\nNumber(text)\nnumber.toFixed(digits)" },
    {
      table: [
        ["Part", "What it means"],
        ["`Math`", "The built-in object that holds the tools"],
        ["`method`", "The tool to use, such as `round` or `max`"],
        ["`Number(text)`", "Turns text into a number"],
        ["`toFixed(digits)`", "Gives a string with that many decimal places"],
      ],
    },

    { heading: "When to use numbers and Math" },
    {
      list: [
        "To work out prices, scores and percentages.",
        "To round a result before showing it.",
        "To find the highest or lowest value.",
        "To pick something at random, as in a game.",
      ],
    },

    { heading: "Examples" },
    "`round` goes to the nearest whole number, `floor` goes down and `ceil` goes up.",
    {
      code: `const average = 17 / 4;
console.log(average);
console.log(Math.round(average));
console.log(Math.floor(average));
console.log(Math.ceil(average));`,
      output: "4.25\n4\n4\n5",
    },
    "`Number` needs the whole text to be a number. `parseInt` reads a whole number from the start of the text.",
    {
      code: `console.log(Number("42px"));
console.log(parseInt("42px", 10));
console.log(Number.isNaN(Number("hello")));`,
      output: "NaN\n42\ntrue",
    },
    "`Math.random()` gives a number from 0 up to, but not including, 1. This makes a whole number from 1 to 10, so the result changes each time.",
    {
      code: `const pick = Math.floor(Math.random() * 10) + 1;
console.log(pick);`,
    },

    { heading: "Number and Math reference" },
    {
      table: [
        ["Name", "What it does"],
        ["`Math.round(x)`", "Nearest whole number"],
        ["`Math.floor(x)` / `Math.ceil(x)`", "Round down or up"],
        ["`Math.trunc(x)`", "Removes the decimal part"],
        ["`Math.max(...)` / `Math.min(...)`", "Largest or smallest value"],
        ["`Math.abs(x)`", "The value without a minus sign"],
        ["`Math.sqrt(x)`", "Square root"],
        ["`Math.random()`", "A random number from 0 up to, but not including, 1"],
        ["`toFixed(2)`", "A string with 2 decimal places"],
        ["`Number.isInteger(x)`", "`true` for a whole number"],
        ["`Number.isNaN(x)`", "`true` only for `NaN`"],
        ["`Number.MAX_SAFE_INTEGER`", "The largest whole number that is still exact"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Testing `x === NaN`. It is always `false`. Use `Number.isNaN(x)`.",
        "Adding the result of `toFixed` to a number. It is a string, so `+` joins it.",
        "Writing `Math.max(list)` for an array. Write `Math.max(...list)`.",
        "Comparing decimal results with `===`. Small rounding errors can make them differ.",
      ],
    },
    { note: "`0.1 + 0.2` is not exactly `0.3`, because computers store most decimals only approximately. Use `toFixed(2)` to show money, or count in cents." },
  ],
  code: `console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(2));
console.log(Math.round(4.6), Math.floor(4.6), Math.ceil(4.2));
console.log(Math.max(3, 9, 1), Math.abs(-5), Math.sqrt(16));
console.log(Math.floor(Math.random() * 6) + 1);
console.log(Number("42") + 1, Number("hello"));`,
  quiz: [
    ask("What does `Math.floor(4.9)` return?", ["`4`", "`5`"], 0, "`floor` always rounds down."),
    ask("What is `Number(\"abc\")`?", ["`0`", "`NaN`"], 1, "`NaN` means \"not a number\"."),
    ask("What does `(5).toFixed(2)` give?", ["The number `5`", "The number `5.2`", "The string `\"5.00\"`"], 2, "`toFixed` always returns a string."),
    ask("Which gives the largest of several numbers?", ["`Math.top()`", "`Math.max()`", "`Math.ceil()`"], 1, "`Math.max(3, 9, 1)` is `9`."),
  ],
};

export default lesson;
