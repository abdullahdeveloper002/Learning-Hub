import { ask } from "@/content/ask";

const lesson = {
  id: "npm-basics",
  title: "npm and package.json",
  minutes: 8,
  body: [
    { definition: "npm is the package manager that is installed together with Node.js. It downloads packages, which are pieces of code that other people have published, and it records them in a file named `package.json`." },
    "`package.json` is the identity card of a project. It holds the project name, the commands that run it and the list of packages it needs. With this one file, anyone can set up your project with a single command.",

    { heading: "Create package.json" },
    "Run `npm init` inside the project folder. The `-y` answers yes to every question, so npm does not stop to ask. npm then writes a `package.json` like the one below. The name comes from the folder.",
    { code: "mkdir my-app\ncd my-app\nnpm init -y", language: "terminal" },
    {
      code: `{
  "name": "my-app",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \\"Error: no test specified\\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs"
}`,
      language: "js",
    },
    {
      table: [
        ["Field", "What it is for"],
        ["`name`", "The name of the project. Small letters, no spaces"],
        ["`version`", "The version of your own project"],
        ["`scripts`", "Named commands that you run with `npm run`"],
        ["`type`", "`commonjs` or `module`. Change it to `module` for this course"],
        ["`main`", "The file other code gets when it imports your project"],
        ["`description`, `keywords`, `author`, `license`", "Information for people, used when a package is published"],
      ],
    },

    { heading: "Scripts" },
    "A script is a short name for a longer command. Edit `package.json` so it looks like this. Fields you do not need can go.",
    {
      code: `{
  "name": "my-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node app.js",
    "dev": "node --watch app.js"
  }
}`,
      language: "js",
    },
    "Create `app.js` with the line `console.log(\"Hello from my app\");`. Then run the `start` script.",
    {
      code: "npm run start",
      language: "terminal",
      output: `> my-app@1.0.0 start
> node app.js

Hello from my app`,
    },
    "npm first shows which command it runs, then the output of your program. `npm run dev` works the same way. Two script names, `start` and `test`, are so common that you may leave out `run`: `npm start` does the same as `npm run start`.",

    { heading: "Install a package" },
    "`npm install` and a name downloads that package from the npm registry, the public store of packages at npmjs.com. Here the package is `ms`, a tiny one that turns text such as `\"2 days\"` into milliseconds.",
    { code: "npm install ms", language: "terminal" },
    {
      list: [
        "The package is saved in a new folder named `node_modules`.",
        "Its name and version are added to `package.json`, under `dependencies`. The new line reads `\"ms\": \"^2.1.3\"`.",
        "A file named `package-lock.json` is written.",
      ],
    },
    "Now your code can import the package by its name. There is no `./` and no `node:` in front.",
    {
      code: `import ms from "ms";

console.log(ms("2 days"));
console.log(ms("10m"));
console.log(ms(60000));`,
      output: "172800000\n600000\n1m",
    },

    { heading: "package-lock.json" },
    {
      compare: [
        { title: "package.json", lines: ["You write and read it.", "Lists the packages you asked for.", "Allows a range of versions."] },
        { title: "package-lock.json", lines: ["npm writes it.", "Lists every package that was installed.", "Records one exact version of each."] },
      ],
      caption: "The lock file makes every computer install exactly the same code. Never edit it by hand, and save it in Git with the rest of the project.",
    },

    { heading: "npm commands" },
    {
      table: [
        ["Command", "What it does"],
        ["`npm init -y`", "Creates `package.json`"],
        ["`npm install <name>`", "Downloads a package and adds it to `dependencies`"],
        ["`npm install`", "Downloads everything listed in `package.json`. Run it first in a project you downloaded"],
        ["`npm uninstall <name>`", "Removes a package"],
        ["`npm run <script>`", "Runs a script from `package.json`"],
        ["`npm start`", "Short for `npm run start`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Running npm in the wrong folder. npm works on the `package.json` of the current folder. Without one, `npm run` fails with `Could not read package.json`.",
        "Breaking the JSON. `package.json` allows no comments, no single quotes and no comma after the last item.",
        "Deleting `package-lock.json` when something goes wrong. You lose the record of the exact versions.",
        "Mistyping a package name. A wrong name can be a different package, so check it on npmjs.com before you install.",
      ],
    },
  ],
  quiz: [
    ask("What does `npm init -y` do?", ["Installs Node.js", "Creates a `package.json` file", "Deletes `node_modules`"], 1, "It writes a starting `package.json` and accepts every default answer."),
    ask("`package.json` has the script `\"dev\": \"node --watch app.js\"`. How do you run it?", ["`npm run dev`", "`node dev`", "`npm install dev`"], 0, "`npm run` and the script name runs the command stored under that name."),
    ask("What is `package-lock.json` for?", ["It holds your passwords", "It stops other people from installing the project", "It records the exact version of every installed package"], 2, "With the lock file, every computer installs the same versions."),
    ask("You downloaded a project that has a `package.json` but no `node_modules`. What do you run first?", ["`npm init -y`", "`npm install`", "`npm start`"], 1, "`npm install` with no name downloads everything the project lists."),
  ],
};

export default lesson;
