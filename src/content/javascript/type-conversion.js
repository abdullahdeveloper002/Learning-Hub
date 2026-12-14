import { ask } from "@/content/ask";

const lesson = {
  id: "type-conversion",
  title: "Type conversion",
  minutes: 7,
  body: [
    { definition: "Type conversion means turning a value of one type into another type, such as the text `\"5\"` into the number `5`." },
    "There are two kinds. In explicit conversion, you ask for it with `Number()`, `String()` or `Boolean()`. In implicit conversion, JavaScript converts a value by itself, because an operator needs another type.",
    "Conversion does not change the original value. It gives you a new one, so save the result in a variable.",

    {
      compare: [
        { title: "Explicit: you ask", lines: ["`Number(\"42\")` gives `42`", "`String(42)` gives `\"42\"`", "`Boolean(\"\")` gives `false`"] },
        { title: "Implicit: JavaScript decides", lines: ["`\"5\" + 1` gives `\"51\"`", "`\"5\" - 1` gives `4`", "`if (\"hi\")` treats the text as `true`"] },
      ],
      caption: "Explicit conversion is a call you write. Implicit conversion happens by itself when two types meet.",
    },

    "Watch JavaScript change the type of a value to make an operation work.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["'5' + 2", "'5' - 2", "true + 1", "'3' * '4'"], mark: ["'5' + 2"], note: "`'5' + 2`: when one side is text, `+` joins. The number 2 becomes \"2\", so the result is the text \"52\"." },
          { cells: ["'5' + 2", "'5' - 2", "true + 1", "'3' * '4'"], mark: ["'5' - 2"], done: ["'5' + 2"], note: "`'5' - 2`: `-` only works with numbers. The text \"5\" becomes the number 5. The result is 3." },
          { cells: ["'5' + 2", "'5' - 2", "true + 1", "'3' * '4'"], mark: ["true + 1"], done: ["'5' + 2", "'5' - 2"], note: "`true + 1`: `true` becomes 1. The result is 2." },
          { cells: ["'5' + 2", "'5' - 2", "true + 1", "'3' * '4'"], mark: ["'3' * '4'"], done: ["'5' + 2", "'5' - 2", "true + 1"], note: "`'3' * '4'`: both texts become numbers. The result is 12." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "Number(value)\nString(value)\nBoolean(value)\n\nparseInt(text, 10)\nparseFloat(text)\nvalue.toString()" },
    {
      table: [
        ["Part", "What it means"],
        ["`Number(value)`", "Turns the whole value into a number, or `NaN` if it cannot"],
        ["`String(value)`", "Turns any value into text"],
        ["`Boolean(value)`", "Turns a value into `true` or `false`"],
        ["`parseInt(text, 10)`", "Reads a whole number from the start of some text. `10` means normal decimal numbers"],
        ["`parseFloat(text)`", "Reads a number with decimals from the start of some text"],
        ["`value.toString()`", "Turns a value into text. It fails on `null` and `undefined`"],
      ],
    },

    { heading: "When to convert a value" },
    {
      list: [
        "Text from a form field or a prompt must become a number before you do maths with it.",
        "Text such as `\"40px\"` holds a number that you want to use.",
        "A number must become text so you can use string methods on it.",
        "You want a clear `true` or `false` from a value.",
      ],
    },

    { heading: "Examples" },
    "`Number` is strict: the whole text must look like a number. Spaces at the ends are ignored, and empty text becomes `0`.",
    {
      code: `console.log(Number("12.5") + 1);
console.log(Number("  8  "));
console.log(Number(""));
console.log(Number(true));
console.log(Number("12kg"));`,
      output: "13.5\n8\n0\n1\nNaN",
    },
    "`parseInt` and `parseFloat` read digits from the start and stop at the first character that does not fit.",
    {
      code: `console.log(parseInt("40px", 10));
console.log(parseFloat("2.5 hours"));
console.log(parseInt("px40", 10));`,
      output: "40\n2.5\nNaN",
    },
    "Implicit conversion: `+` joins text if either side is a string. `-`, `*` and `/` turn text into numbers. The work goes from left to right.",
    {
      code: `console.log("3" + 4);
console.log("3" * "4");
console.log(1 + 2 + "3");
console.log("1" + 2 + 3);`,
      output: "34\n12\n33\n123",
    },

    { heading: "Conversion results" },
    {
      table: [
        ["Value", "As a number", "As text", "As true or false"],
        ["`\"7\"`", "`7`", "`\"7\"`", "`true`"],
        ["`\"\"`", "`0`", "`\"\"`", "`false`"],
        ["`\"hi\"`", "`NaN`", "`\"hi\"`", "`true`"],
        ["`0`", "`0`", "`\"0\"`", "`false`"],
        ["`true`", "`1`", "`\"true\"`", "`true`"],
        ["`null`", "`0`", "`\"null\"`", "`false`"],
        ["`undefined`", "`NaN`", "`\"undefined\"`", "`false`"],
        ["`[]`", "`0`", "`\"\"`", "`true`"],
        ["`{}`", "`NaN`", "`\"[object Object]\"`", "`true`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Adding two values from form fields without converting them. `\"2\" + \"3\"` is `\"23\"`.",
        "Thinking `Boolean(\"false\")` is `false`. Any text that is not empty is `true`.",
        "Forgetting that `Number(\"\")` is `0`. An empty field can look like a real zero.",
        "Checking for a failed conversion with `result === NaN`. It is always `false`. Use `Number.isNaN(result)`.",
        "Forgetting that `toFixed` returns text, not a number.",
      ],
    },
    { note: "Convert values yourself, as soon as they arrive. Code is easier to trust when you do not depend on implicit conversion." },
  ],
  code: `const input = "25";

console.log(input + 5);
console.log(Number(input) + 5);

console.log(parseInt("100 points", 10));
console.log(Number("100 points"));

console.log(String(99).length);
console.log(Boolean(""), Boolean("0"));`,
  quiz: [
    ask("What does `\"5\" + 2` give?", ["`7`", "`\"52\"`", "`NaN`"], 1, "`+` joins when one side is text."),
    ask("What does `\"5\" - 2` give?", ["`3`", "`\"52\"`", "`NaN`"], 0, "`-` only works with numbers, so the text is converted."),
    ask("Which one reads the number from `\"15em\"`?", ["`Number(\"15em\")`", "`Boolean(\"15em\")`", "`parseInt(\"15em\", 10)`"], 2, "`parseInt` stops at the first letter. `Number` gives `NaN`."),
    ask("What is `Boolean(\"0\")`?", ["`false`", "`true`", "`0`"], 1, "The text is not empty, so it counts as true."),
    ask("How do you check whether a conversion failed?", ["`value === NaN`", "`value === null`", "`Number.isNaN(value)`"], 2, "`NaN` is not equal to anything, not even itself."),
  ],
};

export default lesson;
