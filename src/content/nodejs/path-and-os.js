import { ask } from "@/content/ask";

const lesson = {
  id: "path-and-os",
  title: "path and os",
  minutes: 8,
  body: [
    { definition: "`node:path` is the built-in module for building and reading file paths. `node:os` is the built-in module that tells you about the computer your program runs on." },
    "A path is the address of a file, such as `/home/sara/notes/todo.txt`. macOS and Linux write paths with `/`. Windows writes them with `\\`. If you glue the parts together by hand, your program works on one system and breaks on another. `path` does the gluing correctly on each.",
    {
      cells: ["/home/sara/notes", "/", "todo", ".txt"],
      under: ["", "", "", ""],
      braces: [[0, 0, "dirname"], [2, 3, "basename"], [3, 3, "extname"]],
      caption: "The parts of the path `/home/sara/notes/todo.txt`, with the function that gives each one.",
    },

    { heading: "Joining parts: path.join" },
    "`path.join` glues the parts with the right separator. It also tidies the result: `..` means one folder up, and a doubled separator is removed.",
    {
      code: `import path from "node:path";

console.log(path.join("data", "users", "sara.json"));
console.log(path.join("data", "..", "logs", "app.log"));
console.log(path.join("data/", "/users.json"));`,
      output: "data/users/sara.json\nlogs/app.log\ndata/users.json",
    },
    "This is the output on macOS and Linux. On Windows the same code prints `data\\users\\sara.json`. You write the code once, and each system gets its own separator.",

    { heading: "Taking a path apart" },
    {
      code: `import path from "node:path";

const file = "/home/sara/notes/todo.txt";

console.log(path.dirname(file));
console.log(path.basename(file));
console.log(path.basename(file, ".txt"));
console.log(path.extname(file));`,
      output: "/home/sara/notes\ntodo.txt\ntodo\n.txt",
    },

    { heading: "Relative and absolute paths" },
    "An absolute path starts at the top of the disk: `/home/sara/my-app/data.json`, or `C:\\Users\\Sara\\my-app\\data.json` on Windows. A relative path, such as `data/users.json`, starts at the current working directory. That is the folder your terminal was in when you typed `node`.",
    "`path.resolve` turns a relative path into an absolute one. It starts from the current working directory, which `process.cwd()` shows. The output below is an example. Yours shows the folders of your own computer.",
    {
      code: `import path from "node:path";

console.log(process.cwd());
console.log(path.resolve("data", "users.json"));`,
      output: "/home/sara/my-app\n/home/sara/my-app/data/users.json",
    },

    { heading: "The folder of the current file" },
    "A relative path depends on where you run `node`. Start the same program from another folder, and it looks for `data/users.json` in the wrong place. `import.meta.dirname` is the absolute path of the folder that holds the current file. It does not change with the terminal.",
    {
      compare: [
        { title: "Depends on the terminal", tone: "bad", lines: ["`\"data/users.json\"`", "Found only when you run `node` from the project folder."] },
        { title: "Always the same", tone: "good", lines: ["`path.join(import.meta.dirname, \"data\", \"users.json\")`", "Found from every folder."] },
      ],
    },
    {
      code: `import path from "node:path";

const file = path.join(import.meta.dirname, "data", "users.json");
console.log(file);`,
      output: "/home/sara/my-app/data/users.json",
    },
    "`import.meta.filename` is the path of the file itself. In CommonJS files the same two values are named `__dirname` and `__filename`.",

    { heading: "path reference" },
    {
      table: [
        ["Write this", "What it gives"],
        ["`path.join(a, b)`", "The parts glued into one tidy path"],
        ["`path.resolve(a, b)`", "An absolute path, starting from the current working directory"],
        ["`path.dirname(p)`", "The folder part"],
        ["`path.basename(p)`", "The last part: the file name"],
        ["`path.extname(p)`", "The ending, with its dot"],
        ["`import.meta.dirname`", "The folder of the current file"],
      ],
    },

    { heading: "A few os facts" },
    "`node:os` answers questions about the machine. `os.platform()` names the operating system: `linux`, `win32` for Windows or `darwin` for macOS. `os.homedir()` is the home folder of the user, `os.tmpdir()` is the folder for temporary files, and `os.cpus().length` is the number of processor cores. The output below is a typical result on Linux. Yours will differ.",
    {
      code: `import os from "node:os";

console.log(os.platform());
console.log(os.homedir());
console.log(os.tmpdir());
console.log(os.cpus().length);`,
      output: "linux\n/home/sara\n/tmp\n8",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Gluing paths with `+ \"/\" +`. Use `path.join`, so the separator is right on every system.",
        "Expecting `extname` without the dot. It gives `.txt`, and for `backup.tar.gz` it gives only `.gz`.",
        "Believing that a relative path starts at the file. It starts at the folder where you ran `node`.",
        "Mixing up `join` and `resolve`. `join` only glues. `resolve` always returns an absolute path.",
      ],
    },
  ],
  quiz: [
    ask("Why use `path.join` instead of gluing strings with `/`?", ["It is faster", "It uses the right separator on every operating system", "It checks that the file exists"], 1, "Windows uses `\\` and other systems use `/`. `path.join` picks the right one."),
    ask("What does `path.extname(\"report.pdf\")` give?", ["`pdf`", "`report`", "`.pdf`"], 2, "The ending comes with its dot."),
    ask("What is `import.meta.dirname`?", ["The folder that holds the current file", "The folder where the terminal is", "The home folder of the user"], 0, "It stays the same from whatever folder you start the program."),
    ask("Which function always returns an absolute path?", ["`path.join`", "`path.resolve`", "`path.basename`"], 1, "`resolve` starts from the current working directory and builds a full path."),
  ],
};

export default lesson;
