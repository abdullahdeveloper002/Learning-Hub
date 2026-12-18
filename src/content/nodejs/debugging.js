import { ask } from "@/content/ask";

const lesson = {
  id: "debugging",
  title: "Debugging",
  minutes: 9,
  body: [
    { definition: "Debugging is finding out why a program does something other than what you expected, and then fixing the cause. The mistake itself is called a bug." },
    "Every programmer writes bugs, every day. What separates a beginner from an experienced developer is the method. Do not change code at random and hope. Read the error, find the line, look at the real values, fix one thing and run the program again.",
    {
      flow: ["Read the error", "Find the line", "Look at values", "Fix one thing", "Run again"],
      caption: "The loop of debugging. Most bugs give up in one or two rounds.",
    },

    { heading: "Reading a stack trace" },
    "When an error is not caught, Node stops and prints a stack trace: the error, followed by the list of function calls that led to it. Here are two small files with a bug. The first is `cart.js`. The second is `app.js`, which calls the function with an order.",
    {
      code: `export function cartTotal(items) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.quantity;
  }
  return total;
}`,
    },
    {
      code: `import { cartTotal } from "./cart.js";

const order = { customer: "Sara Khan" };

console.log(cartTotal(order.items));`,
    },
    {
      code: `node app.js`,
      language: "terminal",
      output: `file:///C:/projects/shop/cart.js:3
  for (const item of items) {
                     ^

TypeError: items is not iterable
    at cartTotal (file:///C:/projects/shop/cart.js:3:22)
    at file:///C:/projects/shop/app.js:5:13
    at ModuleJob.run (node:internal/modules/esm/module_job:569:25)
    at async node:internal/modules/esm/loader:650:26
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:105:5)

Node.js v26.13.1`,
    },
    {
      table: [
        ["Part of the trace", "What it tells you"],
        ["`TypeError: items is not iterable`", "The kind of error and the message. Read this first"],
        ["`cart.js:3` and the `^`", "The file, the line and the exact place where it happened"],
        ["`at cartTotal (...cart.js:3:22)`", "The function that was running: line 3, column 22"],
        ["`at ...app.js:5:13`", "The code that called that function"],
        ["Lines with `node:internal`", "Node's own code. Skip them"],
      ],
    },
    "The error happened in `cart.js`, but the mistake is one line lower in the trace, in `app.js`: the order has no `items`, so the function received `undefined`. Walk down the trace until you reach the line where the wrong value came from.",

    { heading: "Printing values" },
    "When there is no error but the result is wrong, look at the values. Put the variables in braces, and `console.log` prints each name beside its value.",
    {
      code: `const price = "250";
const quantity = 2;
const total = price + quantity;

console.log(total);
console.log({ price, quantity, total });
console.log(typeof price);`,
      output: `2502
{ price: '250', quantity: 2, total: '2502' }
string`,
    },
    "The quotes in the second line give the bug away. `price` is a string, so `+` joined the two values. It did not add them.",
    "For a problem, use `console.error`. It prints through a separate channel that is meant for errors. Many hosting services mark these lines as errors in their logs, and the lines stay on the screen when the normal output is sent to a file.",

    { heading: "Restarting on every save" },
    "Start the program with `node --watch server.js`, and Node runs it again each time you save a file it uses. You no longer stop and start the server by hand after every change.",

    { heading: "Pausing the program" },
    "Printing shows a few values. A debugger stops the program on a line and lets you look at every variable. Start Node with `node --inspect server.js`. It prints a line that begins with `Debugger listening on`. Then connect the developer tools of your browser.",
    {
      list: [
        "Open the Chrome browser and go to `chrome://inspect`. In Edge, the address is `edge://inspect`.",
        "Your program is listed there. Click `inspect` under it. The developer tools open.",
        "In the Sources tab, open your file and click a line number. The blue mark is a breakpoint.",
        "Send a request to your server. The program stops on that line. Move the mouse over a variable to see its value.",
        "Use the buttons at the top to go on, or to run one line at a time.",
      ],
    },
    "A short script ends before you can connect. Use `node --inspect-brk app.js`, which pauses on the first line and waits for you. You can also write the statement `debugger;` in your code. The program stops there while the developer tools are connected.",
    {
      table: [
        ["Tool", "Use it when"],
        ["`console.log({ value })`", "You want a quick look at a value"],
        ["`console.error(error)`", "Something failed and it must show up in the logs"],
        ["`node --watch file.js`", "You change code often and want a restart on save"],
        ["`node --inspect file.js`", "You want to pause a server and look around"],
        ["`node --inspect-brk file.js`", "You want to pause a script on its first line"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Reading only the top line of a stack trace. Find the message, then the first line that names one of your own files.",
        "Changing several things at once. When the bug goes away, you do not know which change fixed it.",
        "Guessing what a variable holds. Print it or pause on it. The real value is often a surprise.",
        "Using `--inspect` on a server that the internet can reach. Anyone who connects to the debugger can run code inside your app.",
      ],
    },
    { note: "The editor VS Code has the same debugger built in. Open a JavaScript Debug Terminal, run `node server.js` in it, and click beside a line number to set a breakpoint." },
  ],
  quiz: [
    ask("What should you read first in a stack trace?", ["The lines with `node:internal`", "The error type and message", "The Node version at the bottom"], 1, "The message says what went wrong. The lines under it say where."),
    ask("In `at cartTotal (file:///C:/projects/shop/cart.js:3:22)`, what is `3`?", ["The line number", "The number of errors", "The column"], 0, "The format is file, then line, then column."),
    ask("What does `node --watch server.js` do?", ["It prints every variable", "It opens the browser", "It restarts the program when you save a file"], 2, "Watch mode runs the program again after each change."),
    ask("What is a breakpoint?", ["A line where the debugger pauses the program", "An error that stops the server", "A comment that Node ignores"], 0, "At a breakpoint you can look at every variable before going on."),
  ],
};

export default lesson;
