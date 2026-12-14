import { ask } from "@/content/ask";

const lesson = {
  id: "variables",
  title: "Variables",
  minutes: 9,
  body: [
    { definition: "A variable is a named place that holds a value, so you can use the value again later by its name." },
    "A variable is like a named box. Use `const` when the name will not be reassigned and `let` when it will.",

    "Watch what `let` and `const` allow.",
    {
      steps: {
        lanes: ["Variables", "Output"],
        frames: [
          { lanes: [["score: 1"], []], mark: ["score: 1"], note: "`let score = 1` makes a variable named `score` with the value 1." },
          { lanes: [["score: 2"], []], mark: ["score: 2"], note: "`score = 2` puts a new value in the same variable. A `let` variable can change." },
          { lanes: [["score: 2", "max: 5"], []], mark: ["max: 5"], note: "`const max = 5` makes a variable that can never get a new value." },
          { lanes: [["score: 2", "max: 5"], ["TypeError"]], mark: ["max: 5", "TypeError"], note: "`max = 6` throws a TypeError. The value of `max` stays 5." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const name = value;\nlet name = value;" },
    {
      table: [
        ["Part", "What it means"],
        ["`const` or `let`", "The keyword that creates the variable"],
        ["`name`", "What you call it. You choose this"],
        ["`=`", "Puts the value on the right into the name on the left"],
        ["`value`", "A number, text, list or any other value"],
      ],
    },

    { cells: ["\"Sam\"", "7", "true"], under: ["user", "score", "isOn"], caption: "Each variable is a name attached to a value" },
    "The rules for writing code correctly are called the syntax of the language. In `let score = 7;` the name `score` is the identifier, `=` is the assignment operator and `7` is a literal, which means a value written directly in the code. The whole line is a declaration.",

    { heading: "When to use variables" },
    {
      list: [
        "To use the same value in more than one place.",
        "To keep a result, such as a total, so you can work with it later.",
        "To give a value a meaningful name, so the code is easier to read.",
      ],
    },

    { heading: "Examples" },
    "`let` lets you give the variable a new value later. Do not write `let` a second time.",
    {
      code: `let score = 10;
score = score + 5;
console.log(score);`,
      output: "15",
    },
    "`const` is for a name that keeps the same value.",
    {
      code: `const price = 4;
const quantity = 3;
console.log(price * quantity);`,
      output: "12",
    },
    "A template literal, written with backtick quotes, puts variables inside text.",
    {
      code: `const user = "Muhammad Abdullah";
console.log(\`Hello, \${user}!\`);`,
      output: "Hello, Muhammad Abdullah!",
    },

    { heading: "let, const and var" },
    {
      table: [
        ["Keyword", "Can be reassigned", "Where it exists", "Use it"],
        ["`const`", "No", "Inside its block `{ }`", "By default"],
        ["`let`", "Yes", "Inside its block `{ }`", "When the value changes"],
        ["`var`", "Yes", "Inside its whole function", "Only in old code"],
      ],
    },

    {
      table: [
        ["Question", "`var`", "`let`", "`const`"],
        ["Where does it live?", "Function", "Block", "Block"],
        ["New value allowed?", "Yes", "Yes", "No"],
        ["Declare it twice in one scope?", "Yes", "No", "No"],
        ["Needs a value at once?", "No", "No", "Yes"],
        ["Read before its line", "`undefined`", "Error", "Error"],
      ],
    },
    "A `var` made outside every function is global. Inside a function it stays inside that function.",
    "`const` locks the name, not the contents. You cannot give the name a new object, but you can still change or add properties of the object.",
    {
      code: `const item = { name: "LED bulb" };
item.price = 150;
console.log(item);

try {
  item = 5;
} catch (error) {
  console.log(error.name);
}`,
      output: `{"name":"LED bulb","price":150}
TypeError`,
    },

    { heading: "Naming rules" },
    {
      list: [
        "Use letters, digits, `_` and `$`. A name cannot start with a digit.",
        "Capital letters matter: `age` and `Age` are two different variables.",
        "Keywords such as `let` or `return` cannot be used as names.",
        "Write long names in camelCase, like `firstName`.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Giving a `const` a new value. This stops the program with a `TypeError`.",
        "Using a `let` or `const` variable before the line that declares it.",
        "Writing quotes around a name: `\"score\"` is just text, `score` is the variable.",
      ],
    },
    { note: "Start with `const`. Change it to `let` only when you need to give the variable a new value." },
  ],
  code: `const name = "Muhammad Abdullah";
let score = 10;

score = score + 5;

console.log(name);
console.log(score);
console.log(\`\${name} has \${score} points\`);`,
  quiz: [
    ask("Which keyword allows reassigning?", ["`const`", "`let`", "`fixed`"], 1, "`const` cannot be reassigned."),
    ask("What are backtick strings good for?", ["Putting values inside text with `${}`", "Making text bold", "Comments"], 0, "They are called template literals."),
    ask("Which is a valid variable name?", ["`2fast`", "`first-name`", "`firstName`"], 2, "A name cannot start with a digit or contain `-`."),
    ask("What happens if you give a `const` a new value?", ["The value changes", "The program stops with an error", "Nothing happens"], 1, "A `const` name cannot be reassigned."),
  ],
};

export default lesson;
