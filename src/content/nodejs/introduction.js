import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "What is Node.js?",
  minutes: 6,
  body: [
    { definition: "Node.js is a free program that runs JavaScript outside the browser: on your own computer or on a server." },
    "In the JavaScript course your code ran inside a web page. The browser was the place that ran it. Node.js is another place that runs the same language. A place that runs code is called a runtime.",
    {
      flow: ["app.js", "Node.js", "Terminal"],
      via: ["node app.js", "console.log"],
      caption: "You give Node.js a file. It runs the code and prints the result in the terminal, the window where you type commands.",
    },
    "Node.js was first released in 2009. Inside it is V8, the engine that runs JavaScript in Chrome. Node.js adds what a browser does not give you: tools to read files, to talk over the network and to start a server.",

    { heading: "What people build with it" },
    {
      list: [
        "Web servers and APIs: the part of a site that runs on a server, checks passwords and talks to the database.",
        "Command-line tools: programs you start by typing a command in the terminal.",
        "Build tools. The tools that prepare React and Next.js sites for the browser run on Node.js.",
        "Small scripts for boring jobs, such as renaming 500 photos or cleaning a data file.",
        "Live apps, such as chat and notifications.",
      ],
    },
    "A team that knows JavaScript can write both the page and the server in one language. That is the main reason Node.js became popular.",

    { heading: "Browser and Node.js side by side" },
    {
      compare: [
        { title: "In the browser", lines: ["Runs inside a web page.", "Has `document` and `window` to change the page.", "May not open files on your disk by itself."] },
        { title: "In Node.js", lines: ["Runs from a terminal or on a server.", "Has no page, so there is no `document`.", "Can read and write files and start servers."] },
      ],
      caption: "The language is the same. What surrounds it is different.",
    },
    {
      table: [
        ["You want to", "Browser", "Node.js"],
        ["Print a message", "`console.log`, shown in the browser console", "`console.log`, shown in the terminal"],
        ["Change the page", "`document`", "Not there"],
        ["Show a popup", "`alert`", "Not there"],
        ["Read a file on the disk", "Only a file the user picks", "Any file, with the `node:fs` module"],
        ["Call a web address", "`fetch`", "`fetch`"],
        ["Know about the running program", "Not there", "The `process` object"],
      ],
    },
    "This small program asks which of these names exist. `typeof` gives `\"undefined\"` for a name that does not exist.",
    {
      code: `console.log(typeof document);
console.log(typeof process);
console.log(typeof fetch);`,
      output: "undefined\nobject\nfunction",
    },
    "`process` is an object that only Node.js has. It describes the program that is running. You will use it in the lesson on your first program.",

    { heading: "What stays the same" },
    "Variables, functions, arrays, objects, classes and promises all work the way you learned them. So do `console.log`, `setTimeout` and `JSON`.",
    {
      code: `const students = ["Sara Khan", "Omar Ali", "Ayesha Malik"];
const firstNames = students.map((name) => name.split(" ")[0]);

console.log(firstNames);
console.log(\`There are \${students.length} students\`);`,
      output: "[ 'Sara', 'Omar', 'Ayesha' ]\nThere are 3 students",
    },
    "Node.js prints arrays and objects in its own style, with single quotes around text. The values are the same as in the browser.",

    { heading: "Common mistakes" },
    {
      list: [
        "Calling Node.js a programming language. The language is JavaScript. Node.js is the program that runs it.",
        "Calling Node.js a framework. A framework is code you add on top of Node.js to build something faster.",
        "Using `document`, `window` or `alert` in a Node.js program. They belong to the browser, so you get a `ReferenceError`.",
        "Thinking Node.js is only for servers. Many people use it every day for scripts and tools that never leave their own computer.",
      ],
    },
    { note: "This course has no code editor on the page, because Node.js runs on your own computer. The next lesson installs it. After that, type and run every example yourself." },
  ],
  quiz: [
    ask("What is Node.js?", ["A new programming language", "A program that runs JavaScript outside the browser", "A database"], 1, "The language is still JavaScript. Node.js is the runtime that runs it."),
    ask("Which of these does NOT exist in Node.js?", ["`document`", "`console.log`", "`setTimeout`"], 0, "There is no web page in Node.js, so there is no `document`."),
    ask("What can Node.js do that JavaScript in a browser may not?", ["Use arrays and objects", "Run functions", "Read and write any file on the disk"], 2, "Node.js has built-in modules for files. A web page reaches only a file the user picks."),
    ask("Where does `console.log` print in Node.js?", ["In the terminal", "In a popup", "In a web page"], 0, "A Node.js program has no page. Its output goes to the terminal."),
  ],
};

export default lesson;
