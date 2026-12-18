import { ask } from "@/content/ask";

const lesson = {
  id: "installing",
  title: "Installing Node.js",
  minutes: 6,
  body: [
    { definition: "Installing Node.js puts two programs on your computer: `node`, which runs JavaScript files, and `npm`, which downloads code that other people have shared." },
    "You install Node.js once. The official site is nodejs.org. It offers two kinds of version, and the choice matters.",

    { heading: "Choose the LTS version" },
    {
      compare: [
        { title: "LTS", tone: "good", lines: ["LTS means Long Term Support.", "It gets fixes for years.", "The right choice for learning and for real projects."] },
        { title: "Current", lines: ["Has the newest features.", "It changes more often and is supported for a shorter time.", "For people who want to try what comes next."] },
      ],
      caption: "Pick LTS. The download page marks it clearly.",
    },
    "This course works with Node.js 22 and every later version.",

    { heading: "Install on your system" },
    {
      table: [
        ["System", "How to install"],
        ["Windows", "Download the LTS installer from nodejs.org and accept the default options, or use `winget`"],
        ["macOS", "Download the LTS installer from nodejs.org, or use Homebrew"],
        ["Linux", "Follow the commands that nodejs.org shows for your system. The version in your package manager can be old"],
      ],
    },
    "On Windows with `winget`:",
    { code: "winget install OpenJS.NodeJS.LTS", language: "terminal" },
    "On macOS with Homebrew. It installs the newest version, which also works for this course:",
    { code: "brew install node", language: "terminal" },

    { heading: "Check that it worked" },
    {
      flow: ["Download LTS", "Run the installer", "New terminal", "node -v"],
      caption: "The terminal must be opened after the install, so it knows about the new programs.",
    },
    "Ask both programs for their version. `-v` is short for version.",
    { code: "node -v\nnpm -v", language: "terminal", output: "v26.13.1\n11.20.0" },
    "Your numbers will differ. If you see two version numbers, Node.js is ready.",

    { heading: "The REPL" },
    "Type `node` with nothing after it and press Enter. Node.js starts the REPL: a prompt where you type one line of JavaScript and see its value at once. REPL stands for read, evaluate, print, loop. A session looks like this. The lines that start with `>` are the ones you type.",
    {
      code: `Welcome to Node.js v26.13.1.
Type ".help" for more information.
> 2 + 3
5
> "node".toUpperCase()
'NODE'
> const name = "Sara"
undefined
> name.length
4
> .exit`,
      language: "text",
    },
    "`const name = \"Sara\"` shows `undefined` because a declaration has no value of its own. That is normal. The variable is saved, as the next line proves.",
    {
      table: [
        ["Type this", "What it does"],
        ["`node`", "Starts the REPL"],
        ["`.exit`", "Leaves the REPL. Pressing `Ctrl + D` does the same"],
        ["`.help`", "Lists the REPL commands"],
        ["Up arrow", "Brings back the line you typed before"],
      ],
    },
    "The REPL is good for a quick test, such as checking what a string method returns. Real programs live in files. That is the next lesson.",

    { heading: "Common mistakes" },
    {
      list: [
        "Testing `node -v` in a terminal that was open before the install. Close it and open a new one.",
        "Typing `node -v` inside the REPL. The REPL reads it as JavaScript and answers `Uncaught ReferenceError: node is not defined`. Type `.exit` first.",
        "Typing JavaScript in the normal terminal. The terminal does not know JavaScript. Start the REPL with `node`, or put the code in a file.",
        "Downloading Node.js from a site other than nodejs.org. Use the official site or your package manager.",
      ],
    },
    { note: "Later, when you work on several projects, a version manager such as `nvm` or `fnm` lets you keep more than one Node.js version and switch between them. You do not need one for this course." },
  ],
  quiz: [
    ask("Which version should a beginner install?", ["Current", "The oldest one", "LTS"], 2, "LTS means Long Term Support. It is the stable choice."),
    ask("Which command shows the installed Node.js version?", ["`node -v`", "`node start`", "`npm node`"], 0, "`node -v` prints the version, for example `v26.13.1`."),
    ask("What is the REPL?", ["A file that holds your project settings", "A prompt that runs JavaScript one line at a time", "A program that installs packages"], 1, "It reads a line, evaluates it, prints the value and loops."),
    ask("How do you leave the REPL?", ["Type `quit()`", "Type `node -v`", "Type `.exit`"], 2, "`.exit` ends the REPL. `Ctrl + D` works too."),
  ],
};

export default lesson;
