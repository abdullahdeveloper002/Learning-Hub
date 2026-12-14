import { ask } from "@/content/ask";

const lesson = {
  id: "hoisting",
  title: "Hoisting",
  minutes: 6,
  body: [
    { definition: "Hoisting means that JavaScript sets up the names declared in a scope before it runs any line of that scope." },
    "Before the code runs, JavaScript reads through it and notes every function and variable declaration. So the engine already knows a name, even on lines above its declaration.",
    "People often say declarations are moved to the top. Nothing really moves. What you can do with a name early depends on how you declared it.",

    "Watch what JavaScript knows before the first line runs.",
    {
      steps: {
        lanes: ["Known before any line runs", "Output"],
        frames: [
          { lanes: [["function greet", "var a: undefined", "let b: locked"], []], note: "Before a single line runs, JavaScript reads the whole scope. It stores `greet` with its code, gives `var a` the value `undefined`, and knows `let b` exists but keeps it locked." },
          { lanes: [["function greet", "var a: undefined", "let b: locked"], ["hi"]], mark: ["function greet", "hi"], note: "`greet()` works on line 1, because the function was stored first. It prints hi." },
          { lanes: [["function greet", "var a: undefined", "let b: locked"], ["hi", "undefined"]], mark: ["var a: undefined", "undefined"], note: "`console.log(a)` prints `undefined`. The name `a` exists, but it has no value yet." },
          { lanes: [["function greet", "var a: undefined", "let b: locked"], ["hi", "undefined", "ReferenceError"]], mark: ["let b: locked", "ReferenceError"], note: "`console.log(b)` throws a ReferenceError. A `let` name cannot be used before its own line has run." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "greet();               // works\nfunction greet() {}\n\nconsole.log(a);        // undefined\nvar a = 1;\n\nconsole.log(b);        // ReferenceError\nlet b = 2;" },
    {
      table: [
        ["Part", "What it means"],
        ["`function greet() {}`", "A function declaration. The name and the body are ready from the start"],
        ["`var a`", "The name is ready from the start, with the value `undefined`"],
        ["`let b`", "The name is known, but you cannot use it before this line"],
        ["`= 1` and `= 2`", "The values. They are given only when the program reaches the line"],
      ],
    },

    { flow: ["JavaScript reads the scope", "It sets up the names", "It runs line by line"], caption: "Names are known before the first line runs" },

    { heading: "When hoisting matters" },
    {
      list: [
        "When you call a function above the place where you wrote it.",
        "When a variable is `undefined` and you expected a value.",
        "When you see the error `Cannot access 'name' before initialization`.",
        "When you read older code that uses `var`.",
      ],
    },

    { heading: "Examples" },
    "A function declaration can be called before it appears in the file.",
    {
      code: `console.log(double(4));

function double(n) {
  return n * 2;
}`,
      output: "8",
    },
    "A `var` name exists early, but its value does not arrive until its line.",
    {
      code: `console.log(city);
var city = "Lima";
console.log(city);`,
      output: "undefined\nLima",
    },
    "A `let` or `const` name cannot be used early. The time between the start of the scope and the declaration is called the temporal dead zone.",
    {
      code: `try {
  console.log(price);
  const price = 10;
} catch (error) {
  console.log(error.name);
}`,
      output: "ReferenceError",
    },

    { heading: "What happens before the declaration" },
    {
      table: [
        ["You declare it with", "Using the name early"],
        ["`function name() {}`", "Works, you can call it"],
        ["`var name`", "Gives `undefined`"],
        ["`let name` or `const name`", "Throws a `ReferenceError`"],
        ["`class Name {}`", "Throws a `ReferenceError`"],
        ["`var name = function () {}`", "Calling it throws a `TypeError`, because it is still `undefined`"],
        ["`const name = () => {}`", "Throws a `ReferenceError`"],
        ["`const Name = class {}`", "Throws a `ReferenceError`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling a function that is stored in a variable before that line. Only function declarations are ready early.",
        "Expecting `var` to cause an error. It gives `undefined` instead, which can hide a bug.",
        "Thinking `let` is not hoisted at all. An inner `let` hides an outer name from the start of its block, even above its own line.",
        "Forgetting that hoisting stays inside a scope. A `var` in a function is not visible outside it.",
      ],
    },
    { note: "Declare variables with `const` or `let` before you use them. Then you rarely need to think about hoisting." },
  ],
  code: `console.log(sayHello("Muhammad Abdullah"));

function sayHello(name) {
  return "Hello, " + name;
}

console.log(count);
var count = 3;
console.log(count);

try {
  console.log(total);
  let total = 5;
} catch (error) {
  console.log(error.name);
}`,
  quiz: [
    ask("What does `console.log(x)` show on the line above `var x = 5;`?", ["`5`", "`undefined`", "A `ReferenceError`"], 1, "The name is ready, but the value is not given yet."),
    ask("Which of these can be called before its line?", ["A function declaration", "An arrow function in a `const`", "A function expression in a `var`"], 0, "A declaration is set up together with its body."),
    ask("What happens if you read a `let` variable before its declaration?", ["You get `undefined`", "You get `null`", "A `ReferenceError` is thrown"], 2, "It is in the temporal dead zone."),
    ask("Does hoisting move your lines of code?", ["Yes, to the top of the file", "No, JavaScript only sets up the names first", "Only the `var` lines"], 1, "The code stays where it is. Names are registered before it runs."),
  ],
};

export default lesson;
