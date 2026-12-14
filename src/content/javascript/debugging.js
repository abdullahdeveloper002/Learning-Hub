import { ask } from "@/content/ask";

const lesson = {
  id: "debugging",
  title: "Debugging",
  minutes: 8,
  body: [
    { definition: "Debugging is finding the cause of a bug, which is a mistake that makes a program behave wrongly, and then fixing it." },
    "Some bugs stop the program with an error message. Others are quieter: the program runs, but the result is wrong. In both cases, do not guess and change many things. Look at what the program really does.",
    "A good order is: make the bug happen again, read any error, find the first value that is wrong, fix one thing, and test again.",

    {
      flow: [["Reproduce", "make it happen again"], ["Read", "the error message"], ["Find", "the first wrong value"], ["Fix", "one change only"], ["Test", "run it again"]],
      mark: [2],
      caption: "Work through the steps in order. Finding the first wrong value is where most time is saved.",
    },

    "Watch a debugger step through a loop one line at a time.",
    {
      steps: {
        lanes: ["Paused at", "Variables"],
        frames: [
          { lanes: [["line 1"], []], note: "The debugger stops before line 1, `let total = 0`. Nothing exists yet." },
          { lanes: [["line 2"], ["total: 0"]], mark: ["total: 0"], note: "Step over line 1. Now `total` is 0, and the debugger waits at line 2, the `for` loop." },
          { lanes: [["line 3"], ["total: 0", "n: 5"]], mark: ["n: 5"], note: "The loop gives `n` the value 5. The debugger waits at line 3, `total += n`." },
          { lanes: [["line 2"], ["total: 5", "n: 5"]], mark: ["total: 5"], note: "Line 3 ran. `total` is 5. The loop goes back to line 2 to get the next item." },
          { lanes: [["line 3"], ["total: 5", "n: 10"]], mark: ["n: 10"], note: "`n` is now 10. The debugger waits at line 3 again." },
          { lanes: [[], ["total: 15"]], mark: ["total: 15"], note: "Line 3 ran. `total` is 15. The loop is finished, so `n` is gone." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "console.log(\"label:\", value);\nconsole.table(rows);\nconsole.error(\"message\");\n\ndebugger;" },
    {
      table: [
        ["Part", "What it means"],
        ["`console.log`", "Shows values while the program runs"],
        ["`\"label:\"`", "Your own text, so you know which value you are reading"],
        ["`console.table`", "Shows a list of objects as a table in the browser. The playground here shows it as one line"],
        ["`console.error`", "Shows a message marked as an error"],
        ["`debugger`", "Pauses the program at this line when developer tools are open"],
      ],
    },

    { heading: "When to use each tool" },
    {
      list: [
        "Read the error message first. Its name and text often tell you what is wrong.",
        "Use `console.log` for a quick look at a value.",
        "Use a breakpoint or `debugger` when you want to follow the code line by line.",
      ],
    },

    { heading: "Examples" },
    "This total should be 35. The labelled lines show that 5 is never added, because the loop starts at 1 and not at 0.",
    {
      code: `function total(prices) {
  let sum = 0;
  for (let i = 1; i < prices.length; i++) {
    console.log("adding:", prices[i]);
    sum += prices[i];
  }
  return sum;
}

console.log("total:", total([5, 10, 20]));`,
      output: "adding: 10\nadding: 20\ntotal: 30",
    },
    "When a result looks strange, check the types. Here the price is text, so `+` joins instead of adding.",
    {
      code: `const price = "10";
const tax = 2;

console.log("result:", price + tax);
console.log("types:", typeof price, typeof tax);`,
      output: "result: 102\ntypes: string number",
    },
    "In a browser, open the developer tools (often with the F12 key). The program stops at `debugger`, and you can read every variable at that moment.",
    {
      code: `function discount(price, percent) {
  debugger; // pauses here if developer tools are open
  const saved = price * (percent / 100);
  return price - saved;
}

discount(80, 25);`,
    },

    { heading: "Controls while paused" },
    "You can also set a breakpoint without changing your code: open the Sources (or Debugger) panel and click a line number.",
    {
      table: [
        ["Control", "What it does"],
        ["Resume", "Runs on until the next breakpoint"],
        ["Step over", "Runs the current line, including any function it calls"],
        ["Step into", "Goes inside the function on the current line"],
        ["Step out", "Finishes the current function and returns to the caller"],
        ["Watch", "Shows the value of an expression you choose"],
        ["Call stack", "Shows which functions called each other to get here"],
      ],
    },

    { heading: "Common error messages" },
    {
      table: [
        ["Message", "What to check"],
        ["`x is not defined`", "The spelling of the name, and whether it is in scope"],
        ["`x is not a function`", "What `x` really holds, and the method name"],
        ["`Cannot read properties of undefined`", "The value before the dot is missing"],
        ["`Unexpected token`", "A missing or extra bracket, comma or quote"],
        ["`Assignment to constant variable`", "You gave a `const` a new value"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Changing several things at once. You cannot tell which change helped.",
        "Logging a value without a label, then not knowing which line printed it.",
        "Not reading the whole error message and its line number.",
        "Looking at an object in the browser console after the code has changed it. Opening it can show the newer values.",
        "Leaving `debugger` and extra logs in finished code.",
      ],
    },
    { note: "Explain your code out loud, one line at a time. You often hear the mistake while you say it." },
  ],
  code: `// The average should be 20. Read the output, then fix the bug.
function average(numbers) {
  let sum = 0;
  for (let i = 0; i <= numbers.length; i++) {
    console.log("i:", i, "value:", numbers[i]);
    sum += numbers[i];
  }
  console.log("sum:", sum);
  return sum / numbers.length;
}

console.log("average:", average([10, 20, 30]));`,
  quiz: [
    ask("What should you do first when you see an error?", ["Rewrite the function", "Read the message", "Delete the line"], 1, "The message and line number point to the problem."),
    ask("What does `debugger` do when developer tools are open?", ["Pauses the program there", "Fixes the bug", "Deletes all logs"], 0, "You can then look at the variables."),
    ask("What does Step into do?", ["Skips the next line", "Stops the program for good", "Goes inside the function being called"], 2, "Step over runs the function without showing its lines."),
    ask("Why add a label to `console.log`?", ["It makes the code run faster", "It stops errors", "So you know which value you are reading"], 2, "Several bare numbers are easy to mix up."),
  ],
};

export default lesson;
