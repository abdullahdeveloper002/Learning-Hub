import { ask } from "@/content/ask";

const lesson = {
  id: "npm-tooling",
  title: "npm and project tools",
  minutes: 10,
  body: [
    { definition: "npm is the tool that installs and manages code written by other people. A project describes what it needs in a file called `package.json`." },
    "Real projects use code from others: a date helper, a web framework, a test tool. This code comes in packages. npm downloads a package, puts it in your project, and remembers it in `package.json`.",
    "npm comes with Node.js. If you can run `node --version`, you can also run `npm --version`.",

    {
      flow: [
        ["package.json", "the shopping list"],
        ["npm install", "downloads the packages"],
        ["node_modules", "where they are saved"],
        ["Your code", "imports and uses them"],
      ],
      via: ["read by", "creates", "import"],
      mark: [1],
      caption: "From a list of packages to code you can import",
    },

    { heading: "A project folder" },
    {
      tree: ["my-app", "package.json", "package-lock.json", ["node_modules", "express", "..."], ["src", "index.js", "math.js"]],
      mark: ["package.json"],
      caption: "You write `src` and `package.json`. npm creates the rest.",
    },
    {
      table: [
        ["File or folder", "What it is for"],
        ["`package.json`", "The name, scripts and list of packages of your project"],
        ["`package-lock.json`", "The exact versions that were installed, so everyone gets the same"],
        ["`node_modules`", "The downloaded packages. Large. Never edit it, never share it"],
        ["`src`", "Your own code"],
      ],
    },

    "Watch what `npm install express` changes.",
    {
      steps: {
        lanes: ["package.json", "package-lock.json", "node_modules"],
        frames: [
          { lanes: [[], [], []], note: "A new project has no packages." },
          { lanes: [["express"], [], []], mark: ["express"], note: "`npm install express` first writes the name `express` in `package.json`, the list of what the project needs." },
          { lanes: [["express"], ["exact versions"], []], mark: ["exact versions"], note: "npm works out which versions to use and saves them in `package-lock.json`, so everyone gets the same ones." },
          { lanes: [["express"], ["exact versions"], ["express", "its helpers"]], mark: ["express", "its helpers"], note: "Then npm downloads `express` and the packages it needs into `node_modules`." },
        ],
      },
    },
    { heading: "Syntax" },
    { code: "npm init -y\nnpm install express\nnpm install --save-dev vite\nnpm run start\nnpm uninstall express", language: "terminal" },
    {
      table: [
        ["Command", "What it does"],
        ["`npm init -y`", "Creates a new `package.json`"],
        ["`npm install name`", "Adds a package to `dependencies`"],
        ["`npm install --save-dev name`", "Adds a tool you need only while you build, to `devDependencies`"],
        ["`npm install`", "Installs everything listed in `package.json`"],
        ["`npm run name`", "Runs a script from `package.json`"],
        ["`npm uninstall name`", "Removes a package"],
      ],
    },

    { heading: "Inside package.json" },
    "A `package.json` is a JSON file. The most useful parts are the scripts and the dependencies.",
    {
      list: [
        "`scripts` are short names for commands. `npm run build` runs whatever you wrote under `build`.",
        "`dependencies` are packages your app needs to run.",
        "`devDependencies` are tools for building and testing only.",
        "A version such as `^4.19.0` means: version 4.19.0 or a newer 4.x release. The caret allows safe updates.",
      ],
    },

    { heading: "What is a bundler?" },
    "A browser can load modules, but a big app may have hundreds of files. A bundler reads your files, follows every `import`, and builds a few small files for the browser. Vite, webpack and esbuild are bundlers. Many also change new syntax so older browsers understand it.",
    {
      flow: [
        ["Many files", "src/*.js, CSS, images"],
        ["Bundler", "Vite, webpack"],
        ["Small bundle", "ready for the browser"],
      ],
      via: ["follows imports", "builds"],
      mark: [1],
      caption: "A bundler turns your project into files the browser can load fast",
    },

    { heading: "Modules in practice" },
    "In a project with npm, you import a package by its name, and your own files by a path.",
    {
      code: `import express from "express";   // a package from node_modules
import { add } from "./math.js";     // your own file

console.log(add(2, 3));`,
    },
    "For `import` to work in Node.js, add `\"type\": \"module\"` to your `package.json`, or name the file `index.mjs`.",

    { heading: "Examples" },
    "A `package.json` is just data. Here is one as an object, printed as JSON, and the scripts listed.",
    {
      code: `const pkg = {
  name: "my-app",
  version: "1.0.0",
  scripts: { start: "node index.js", test: "node --test" },
  dependencies: { express: "^4.19.0" },
};

console.log(JSON.stringify(pkg, null, 2));

for (const [name, command] of Object.entries(pkg.scripts)) {
  console.log("npm run " + name + " runs: " + command);
}`,
      output: "{\n  \"name\": \"my-app\",\n  \"version\": \"1.0.0\",\n  \"scripts\": {\n    \"start\": \"node index.js\",\n    \"test\": \"node --test\"\n  },\n  \"dependencies\": {\n    \"express\": \"^4.19.0\"\n  }\n}\nnpm run start runs: node index.js\nnpm run test runs: node --test",
    },

    { heading: "Staying safe" },
    {
      list: [
        "Install packages you trust. Check the name, the download count and the last update.",
        "Watch for names that look almost like a famous package.",
        "Keep `package-lock.json` in your project, and `node_modules` out of it.",
        "Run `npm audit` now and then to see known problems.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Putting `node_modules` into Git. Add it to `.gitignore` and run `npm install` instead.",
        "Editing files inside `node_modules`. Your changes are lost on the next install.",
        "Installing a tool as a dependency when it belongs in `devDependencies`.",
        "Deleting `package-lock.json` to fix a problem, and then getting different versions.",
      ],
    },
    { note: "Your project says what it needs in `package.json`. Anyone can run `npm install` and get the same setup." },
  ],
  code: `const pkg = {
  name: "my-app",
  version: "1.0.0",
  scripts: { start: "node index.js", test: "node --test" },
  dependencies: { express: "^4.19.0" },
};

console.log(JSON.stringify(pkg, null, 2));

for (const [name, command] of Object.entries(pkg.scripts)) {
  console.log("npm run " + name + " runs: " + command);
}`,
  quiz: [
    ask("Which file lists the packages your project needs?", ["`package.json`", "`index.html`", "`node_modules`"], 0, "`npm install` reads it."),
    ask("What does `npm install` do with no name?", ["Installs everything in `package.json`", "Deletes packages", "Starts the app"], 0, "It installs the whole list."),
    ask("What goes in `devDependencies`?", ["Code your app needs to run", "Tools for building and testing", "Your own files"], 1, "They are not needed when the app runs."),
    ask("What does a bundler do?", ["Joins your files into small ones for the browser", "Writes code for you", "Runs your tests"], 0, "It follows every `import`."),
    ask("Should `node_modules` be in Git?", ["Yes, always", "No, add it to `.gitignore`", "Only on Fridays"], 1, "`npm install` can recreate it from `package.json`."),
  ],
};

export default lesson;
