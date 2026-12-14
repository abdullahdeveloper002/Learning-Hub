import { ask } from "@/content/ask";

const lesson = {
  id: "operators",
  title: "Operators",
  minutes: 9,
  body: [
    { definition: "An operator is a symbol that does something with one or more values. The values it works on are called operands." },
    "Operators work with values: `+ - * / %` for maths and `**` for powers.",
    "Compare with `===` (same value and type) and `!==`. Combine conditions with `&&` (and), `||` (or) and `!` (not).",

    "Any piece of code that produces a value is called an expression. `77`, `\"Sam\"` and `7 + 8` are all expressions. In `7 + 8`, the `+` is the operator, `7` and `8` are the operands and `15` is the result.",
    { tree: ["+", "2", ["*", "3", "4"]], caption: "2 + 3 * 4: the lower part is worked out first, so the answer is 14" },

    "Watch the order in which `2 + 3 * 4` is worked out.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["2", "+", "3", "*", "4"], note: "`2 + 3 * 4` has two operators. JavaScript does `*` before `+`." },
          { cells: ["2", "+", "3", "*", "4"], mark: ["3", "*", "4"], note: "First it does `3 * 4`." },
          { cells: ["2", "+", "12"], mark: ["12"], note: "`3 * 4` gives 12. What is left is `2 + 12`." },
          { cells: ["14"], mark: ["14"], note: "`2 + 12` gives 14. To add first, write `(2 + 3) * 4`, which gives 20." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "left operator right\n!value\nname += value;\nname++;" },
    {
      table: [
        ["Part", "What it means"],
        ["`left`, `right`", "The values the operator works on"],
        ["`operator`", "A symbol such as `+`, `===` or `&&`"],
        ["`!value`", "Some operators need only one value"],
        ["`+=`", "Changes a variable and saves the result in it"],
        ["`++`", "Adds 1 to a variable"],
      ],
    },

    { heading: "When to use operators" },
    {
      list: [
        "To calculate prices, totals and averages.",
        "To keep a count or a running total.",
        "To compare values and make decisions.",
        "To give a fallback value when something is missing.",
      ],
    },

    { heading: "Examples" },
    "Multiplication and division happen before addition and subtraction. Brackets change the order.",
    {
      code: `console.log(2 + 3 * 4);
console.log((2 + 3) * 4);`,
      output: "14\n20",
    },
    "Assignment operators are a short way to update a variable.",
    {
      code: `let total = 10;
total += 5;
total *= 2;
total--;
console.log(total);`,
      output: "29",
    },
    "`??` gives the right side only when the left side is `null` or `undefined`. `||` also replaces `0` and empty text.",
    {
      code: `const volume = 0;
console.log(volume ?? 50);
console.log(volume || 50);`,
      output: "0\n50",
    },

    { heading: "Operator reference" },
    {
      table: [
        ["Operator", "Meaning", "Example"],
        ["`+` `-` `*` `/`", "Add, subtract, multiply, divide", "`8 / 2` is `4`"],
        ["`%`", "Remainder after division", "`7 % 2` is `1`"],
        ["`**`", "Power", "`3 ** 2` is `9`"],
        ["`=`", "Store a value", "`x = 5`"],
        ["`+=` `-=` `*=` `/=`", "Update a variable", "`x += 1`"],
        ["`++` `--`", "Add or subtract 1", "`x++`"],
        ["`===` `!==`", "Equal, not equal (no type conversion)", "`1 === \"1\"` is `false`"],
        ["`>` `<` `>=` `<=`", "Compare sizes", "`5 >= 5` is `true`"],
        ["`&&`", "And: both must be true", "`true && false` is `false`"],
        ["`||`", "Or: at least one is true", "`true || false` is `true`"],
        ["`!`", "Not: turns true into false", "`!true` is `false`"],
        ["`??`", "Fallback for `null` or `undefined`", "`null ?? 2` is `2`"],
        ["`? :`", "Choose between two values", "`ok ? \"yes\" : \"no\"`"],
      ],
    },

    { heading: "Assignment operators" },
    {
      table: [
        ["Short form", "Means"],
        ["`x = y`", "Put the value of y into x"],
        ["`x += y`", "`x = x + y`"],
        ["`x -= y`", "`x = x - y`"],
        ["`x *= y`", "`x = x * y`"],
        ["`x /= y`", "`x = x / y`"],
        ["`x %= y`", "`x = x % y`"],
        ["`x **= y`", "`x = x ** y`"],
      ],
    },

    { heading: "Type and bitwise operators" },
    "`typeof` and `instanceof` are type operators: they ask what kind of value you have. Bitwise operators work on the single bits (0s and 1s) of whole numbers. You will rarely need them as a beginner.",
    {
      code: `console.log(typeof 7, [] instanceof Array);

console.log(5 & 3);  // and:  101 & 011 = 001
console.log(5 | 3);  // or:   101 | 011 = 111
console.log(5 ^ 3);  // xor:  101 ^ 011 = 110
console.log(5 << 1); // shift left: 1010`,
      output: "number true\n1\n7\n6\n10",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `=` when you mean `===`. `=` stores a value, `===` compares.",
        "Writing `age > 13 && < 20`. Each side needs the full test: `age > 13 && age < 20`.",
        "Forgetting that `+` joins text: `\"Total: \" + 2 + 3` gives `\"Total: 23\"`.",
      ],
    },
    { note: "Prefer `===` over `==`. `==` converts types and gives surprising results." },
  ],
  code: `console.log(7 % 3);
console.log(2 ** 5);
console.log(5 === "5", 5 == "5");

const age = 20;
const hasTicket = false;
console.log(age >= 18 && hasTicket);
console.log(age >= 18 || hasTicket);`,
  quiz: [
    ask("What is `10 % 3`?", ["`1`", "`3`"], 0, "`%` gives the remainder."),
    ask("Which compares value and type?", ["`==`", "`===`"], 1, "`===` does not convert types."),
    ask("What is `2 + 3 * 2`?", ["`10`", "`7`", "`8`"], 2, "Multiplication happens first."),
    ask("What does `null ?? \"guest\"` give?", ["`null`", "`\"guest\"`", "`true`"], 1, "`??` uses the right side when the left is `null` or `undefined`."),
  ],
};

export default lesson;
