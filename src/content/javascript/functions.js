import { ask } from "@/content/ask";

const lesson = {
  id: "functions",
  title: "Functions",
  minutes: 10,
  body: [
    { definition: "A function is a named block of code that does one job. You write it once and run it, or call it, whenever you need it." },
    "A function is a reusable piece of code. It takes parameters and can `return` a result.",
    "Arrow functions are a shorter way to write them: `(a, b) => a + b`.",

    "Watch the call stack while `total = add(2, 3)` and `console.log(total)` run.",
    {
      steps: {
        lanes: ["Call stack", "Output"],
        stack: [0],
        frames: [
          { lanes: [["script"], []], note: "The script starts. It is the first box on the call stack." },
          { lanes: [["script", "add(2, 3)"], []], mark: ["add(2, 3)"], note: "The script calls `add(2, 3)`. A new box goes on top of the stack. Inside it, `a` is 2 and `b` is 3." },
          { lanes: [["script", "add(2, 3)"], []], mark: ["add(2, 3)"], note: "`add` runs `return a + b`. The result is 5." },
          { lanes: [["script"], []], note: "`add` returns 5 and leaves the stack. `total` is now 5." },
          { lanes: [["script", "log(5)"], []], mark: ["log(5)"], note: "`console.log(total)` is called. It goes on top of the stack." },
          { lanes: [["script"], ["5"]], mark: ["5"], note: "`log` prints 5 and leaves the stack." },
          { lanes: [[], ["5"]], note: "The script ends. The call stack is empty." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "function name(parameter1, parameter2) {\n  return result;\n}\n\nconst name = (parameter1, parameter2) => result;\n\nname(argument1, argument2);" },
    {
      table: [
        ["Part", "What it means"],
        ["`function`", "The keyword that creates a function"],
        ["`name`", "What you call the function. You choose this"],
        ["`parameter`", "A name that receives a value inside the function"],
        ["`argument`", "The real value you send when you call it"],
        ["`return`", "Sends a result back and ends the function"],
        ["`=>`", "The arrow of an arrow function"],
      ],
    },

    { flow: ["add(7, 8)", "a is 7, b is 8", "return a + b", "You get 15"], caption: "What happens when a function is called" },
    "Calling a function is also named invoking it. Parameters, and variables declared inside the function, are local: they exist only inside it.",

    { heading: "When to use functions" },
    {
      list: [
        "When you would otherwise write the same code twice.",
        "To split a big program into small, clear steps.",
        "To give a task a name, so the code explains itself.",
        "To run code later, for example when a button is clicked.",
      ],
    },

    { heading: "Examples" },
    "Writing a function does not run it. Calling it with `( )` does.",
    {
      code: `function area(width, height) {
  return width * height;
}

console.log(area(3, 4));
console.log(area(5, 5));`,
      output: "12\n25",
    },
    "A function without `return` gives back `undefined`.",
    {
      code: `function sayHi(name) {
  console.log("Hi, " + name);
}

const result = sayHi("Mina");
console.log(result);`,
      output: "Hi, Mina\nundefined",
    },
    "A rest parameter, written with `...`, collects any number of arguments into an array.",
    {
      code: `const sum = (...numbers) => {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
};

console.log(sum(1, 2, 3));
console.log(sum());`,
      output: "6\n0",
    },

    {
      code: `function add(a, b) {
  const sum = a + b;
  return sum;
}

console.log(add(7, 8));
console.log(typeof sum); // sum does not exist outside`,
      output: "15\nundefined",
    },

    { heading: "IIFE: run at once" },
    "An IIFE (immediately invoked function expression) is a function that runs as soon as it is created. Wrap the function in brackets, then call it with `()`. Its variables stay inside, so they do not fill up the global scope.",
    {
      code: `(function () {
  const secret = "only inside";
  console.log("Runs at once");
})();

console.log(typeof secret);`,
      output: "Runs at once\nundefined",
    },
    "It is also a handy way to use `await` where you are not already inside an `async` function.",
    {
      code: `(async () => {
  const value = await Promise.resolve("done");
  console.log(value);
})();`,
      output: "done",
    },

    { heading: "Ways to write a function" },
    {
      table: [
        ["Form", "Example", "Good to know"],
        ["Declaration", "`function double(n) { return n * 2; }`", "Can be called before the line where it is written"],
        ["Expression", "`const double = function (n) { return n * 2; };`", "Usable only after that line"],
        ["Arrow", "`const double = (n) => n * 2;`", "Short, with no `this` of its own"],
        ["Default value", "`(name = \"friend\") => name`", "Used when the argument is missing or `undefined`"],
        ["Rest parameter", "`(...items) => items.length`", "Must be the last parameter"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `( )`. `greet` is the function itself, `greet()` runs it.",
        "Confusing `console.log` with `return`. Printing a value does not give it back to your code.",
        "Using `{ }` in an arrow function and forgetting `return`.",
        "Putting the value on the line after `return`. The function then returns `undefined`.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Write a function that returns the mean (average) of five numbers.",
        "Write a simple interest calculator: `principal * rate * years / 100`.",
        "Write both again as arrow functions.",
      ],
    },
    { note: "Give a function a name that says what it does, such as `getTotal` or `showMessage`." },
  ],
  code: `function greet(name = "friend") {
  return "Hello, " + name;
}

const add = (a, b) => a + b;

console.log(greet("Sam"));
console.log(greet());
console.log(add(4, 6));`,
  quiz: [
    ask("What does `return` do?", ["Prints a value", "Sends a value back and stops the function", "Restarts the function"], 1, "Code after `return` does not run."),
    ask("What does `(x) => x * 2` return for `4`?", ["`4`", "`6`", "`8`"], 2, "It doubles the input."),
    ask("In `function add(a, b)`, what are `a` and `b`?", ["Parameters", "Return values", "Strings"], 0, "They receive the arguments of each call."),
    ask("What does a function return if it has no `return`?", ["`0`", "`null`", "`undefined`"], 2, "No result was given, so it is `undefined`."),
  ],
};

export default lesson;
