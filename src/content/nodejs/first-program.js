import { ask } from "@/content/ask";

const lesson = {
  id: "first-program",
  title: "Your first program",
  minutes: 8,
  body: [
    { definition: "A Node.js program is a JavaScript file. You run it by typing `node` and the file name in a terminal." },
    "The REPL forgets everything when you close it. A file stays. You can run it again, change it and share it.",

    { heading: "Make a file and run it" },
    "Make a folder for your practice files and move into it.",
    { code: "mkdir hello-node\ncd hello-node", language: "terminal" },
    "Open the folder in your code editor, for example VS Code. Create a file named `app.js` with this code and save it. Then run it. The terminal must be in the same folder as the file.",
    {
      code: `console.log("Hello from Node.js");

const price = 250;
const quantity = 4;
console.log("Total:", price * quantity);`,
    },
    { code: "node app.js", language: "terminal", output: "Hello from Node.js\nTotal: 1000" },

    { heading: "Arguments: process.argv" },
    "You can type extra words after the file name. They are called arguments, and they let one program work with different input. Node.js gives every program an object named `process`, and `process.argv` is an array of everything on the command line.",
    "Save the single line `console.log(process.argv);` as `args.js` and run it with two arguments.",
    {
      code: "node args.js Sara 20",
      language: "terminal",
      output: `[
  '/usr/local/bin/node',
  '/home/sara/hello-node/args.js',
  'Sara',
  '20'
]`,
    },
    {
      cells: ["node", "file", "Sara", "20"],
      mark: [2, 3],
      caption: "`process.argv`: the path of `node`, the path of your file, then your arguments. Yours start at index 2.",
    },
    "The first two paths will be different on your computer. Because your own arguments start at index 2, `process.argv.slice(2)` gives only those. Save the next example as `greet.js` and run `node greet.js Sara Lahore`.",
    {
      code: `const [name, city] = process.argv.slice(2);

console.log(\`Hello, \${name} from \${city}\`);`,
      output: "Hello, Sara from Lahore",
    },
    "An argument with a space needs quotes: `node greet.js \"Sara Khan\" Lahore`. Arguments are always strings, even when they look like numbers. Convert them with `Number()` before you calculate. This is `add.js`, run with `node add.js 4 6`.",
    {
      code: `const [a, b] = process.argv.slice(2);

console.log(a + b);
console.log(Number(a) + Number(b));`,
      output: "46\n10",
    },

    { heading: "Stopping: process.exit and exit codes" },
    "A program ends by itself when it has nothing left to do. `process.exit()` stops it at once. The number you pass is the exit code. `0` means success. Any other number means something went wrong. Other programs read this code to know if yours worked.",
    "Save this as `check.js` and run `node check.js` with no name. It prints a help line and stops with exit code 1. `console.error` prints like `console.log`, but marks the text as an error message.",
    {
      code: `const name = process.argv[2];

if (!name) {
  console.error("Usage: node check.js <name>");
  process.exit(1);
}

console.log(\`Hello, \${name}\`);`,
      output: "Usage: node check.js <name>",
    },
    {
      table: [
        ["Terminal", "Type this to see the last exit code"],
        ["macOS, Linux, Git Bash", "`echo $?`"],
        ["PowerShell", "`echo $LASTEXITCODE`"],
        ["Command Prompt", "`echo %errorlevel%`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Running `node app.js` from another folder. Node.js answers `Error: Cannot find module` with the path it tried. Use `cd` to move into the folder first.",
        "Forgetting to save the file. Node.js runs what is on the disk, not what is on your screen.",
        "Reading `process.argv[0]` for the first argument. Index 0 and 1 are paths. Your arguments start at index 2.",
        "Calculating with arguments without `Number()`. `\"4\" + \"6\"` is `\"46\"`.",
      ],
    },
    { note: "`node --watch app.js` runs the file again every time you save it. Press `Ctrl + C` to stop watching." },
  ],
  quiz: [
    ask("How do you run a file named `app.js`?", ["`run app.js`", "`node app.js`", "`npm app.js`"], 1, "Type `node`, a space and the file name."),
    ask("You run `node greet.js Omar`. Where is `\"Omar\"`?", ["`process.argv[0]`", "`process.argv[1]`", "`process.argv[2]`"], 2, "Index 0 is the path of `node` and index 1 is the path of the file."),
    ask("What does exit code `0` mean?", ["The program worked", "The program crashed", "The program is still running"], 0, "`0` means success. Any other number reports a problem."),
    ask("You run `node add.js 4 6`. What type are the two arguments?", ["Numbers", "Strings", "Booleans"], 1, "Everything in `process.argv` is a string. Use `Number()` to convert."),
  ],
};

export default lesson;
