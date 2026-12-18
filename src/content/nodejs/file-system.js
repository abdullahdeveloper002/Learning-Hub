import { ask } from "@/content/ask";

const lesson = {
  id: "file-system",
  title: "Reading and writing files",
  minutes: 9,
  body: [
    { definition: "`node:fs/promises` is the built-in module for working with files and folders. Each of its functions returns a promise, so you call it with `await`." },
    "Programs keep data in files: notes, settings, logs, uploaded pictures. A web page may not open the files on your disk by itself. Node.js can. The name `fs` is short for file system.",
    {
      flow: ["Text in your code", "notes.txt on disk", "Text in a variable"],
      via: ["writeFile", "readFile"],
      caption: "`writeFile` saves text to the disk. `readFile` brings it back.",
    },

    { heading: "Write a file, then read it" },
    { syntax: `await writeFile(path, text);
const text = await readFile(path, "utf8");` },
    {
      table: [
        ["Part", "What it means"],
        ["`path`", "Where the file is. A relative path starts at the folder where you run `node`"],
        ["`text`", "What to put in the file. It replaces everything that was there"],
        ["`\"utf8\"`", "The encoding: read the bytes as text. Without it you get raw bytes"],
        ["`await`", "Waits for the result. An ES module allows `await` at the top of a file, outside any function. The lesson on `async` and `await` comes back to this"],
      ],
    },
    {
      code: `import { readFile, writeFile } from "node:fs/promises";

await writeFile("notes.txt", "Buy milk");

const text = await readFile("notes.txt", "utf8");
console.log(text);`,
      output: "Buy milk",
    },

    { heading: "Add to a file" },
    "`writeFile` replaces the whole file. `appendFile` adds to the end, and creates the file when it is missing. `\\n` starts a new line.",
    {
      code: `import { appendFile, readFile } from "node:fs/promises";

await appendFile("notes.txt", "\\nCall Omar");
await appendFile("notes.txt", "\\nPay the bill");

console.log(await readFile("notes.txt", "utf8"));`,
      output: "Buy milk\nCall Omar\nPay the bill",
    },

    { heading: "Folders" },
    {
      code: `import { mkdir, readdir, rm, writeFile } from "node:fs/promises";

await mkdir("reports/2026", { recursive: true });
await writeFile("reports/2026/march.txt", "Sales: 120");
await writeFile("reports/2026/april.txt", "Sales: 95");

console.log(await readdir("reports/2026"));

await rm("reports", { recursive: true });`,
      output: "[ 'april.txt', 'march.txt' ]",
    },
    "`mkdir` makes a folder, `readdir` lists the names inside one, and `rm` removes a file or a folder. `recursive: true` tells `mkdir` to create `reports` and `2026` in one go. It tells `rm` to delete a folder with everything in it. `rm` does not use a recycle bin: what it removes is gone.",

    { heading: "When the file is missing" },
    "A file function that fails throws an error. The error has a `code` that says what went wrong. `ENOENT` means there is no such file or folder.",
    {
      code: `import { readFile } from "node:fs/promises";

try {
  const text = await readFile("missing.txt", "utf8");
  console.log(text);
} catch (error) {
  if (error.code === "ENOENT") {
    console.log("The file does not exist yet.");
  } else {
    throw error;
  }
}`,
      output: "The file does not exist yet.",
    },
    {
      table: [
        ["Code", "What happened"],
        ["`ENOENT`", "No such file or folder"],
        ["`EEXIST`", "It is already there, for example `mkdir` on a folder that exists"],
        ["`EISDIR`", "You asked for a file, but the path is a folder"],
        ["`EACCES` or `EPERM`", "You do not have permission"],
      ],
    },

    { heading: "The sync versions" },
    "The plain `node:fs` module has functions that end in `Sync`, such as `readFileSync`. They return the result directly, with no promise and no `await`. They also block: nothing else in your program runs until the disk has answered.",
    {
      code: `import { readFileSync, writeFileSync } from "node:fs";

writeFileSync("config.json", JSON.stringify({ port: 3000 }));

const config = JSON.parse(readFileSync("config.json", "utf8"));
console.log(config.port);`,
      output: "3000",
    },
    "The example also shows how to keep an object in a file: `JSON.stringify` turns it into text, and `JSON.parse` turns the text back. Sync functions are fine in a small script, and at the start of a program to load settings once. Inside a server they are a problem, because every user waits. When in doubt, use the promise version.",

    { heading: "File functions" },
    {
      table: [
        ["Function", "What it does"],
        ["`readFile(path, \"utf8\")`", "Gives the text of a file"],
        ["`writeFile(path, text)`", "Creates the file, or replaces its contents"],
        ["`appendFile(path, text)`", "Adds text to the end"],
        ["`readdir(path)`", "Gives an array of the names in a folder"],
        ["`mkdir(path, { recursive: true })`", "Creates a folder, and missing folders above it"],
        ["`rm(path, { recursive: true })`", "Removes a file, or a folder with its contents"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `await`. You get `Promise { <pending> }` in place of the text.",
        "Forgetting `\"utf8\"`. You get raw bytes, shown as `<Buffer 42 75 79 ...>`.",
        "Using `writeFile` to add one line. It erases the rest of the file. Use `appendFile`.",
        "Writing a file into a folder that does not exist. That fails with `ENOENT`. Create the folder with `mkdir` first.",
      ],
    },
  ],
  quiz: [
    ask("What does `readFile(\"notes.txt\", \"utf8\")` return?", ["The text itself", "A promise for the text", "An array of lines"], 1, "Functions from `node:fs/promises` return promises. Use `await` to get the text."),
    ask("Which function adds text to the end of a file and keeps what was there?", ["`writeFile`", "`readdir`", "`appendFile`"], 2, "`writeFile` replaces the contents. `appendFile` adds to them."),
    ask("What does the error code `ENOENT` mean?", ["The file or folder does not exist", "The disk is full", "The file is too large"], 0, "It is the code you get when the path points at nothing."),
    ask("When is `readFileSync` a bad choice?", ["In a short script", "When loading settings as the program starts", "Inside a server that handles many users"], 2, "A sync function blocks the thread, so every other user has to wait."),
  ],
};

export default lesson;
