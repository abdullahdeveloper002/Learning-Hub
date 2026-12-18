import { ask } from "@/content/ask";

const lesson = {
  id: "packages",
  title: "Using packages",
  minutes: 8,
  body: [
    { definition: "A package is a folder of code that someone published on npm. You install it into your project, and then you import it by its name." },
    "Good packages save days of work: dates, colours in the terminal, web servers, tests. To use them well you need to know where they are stored, which ones your project really needs and what their version numbers allow.",
    {
      tree: ["my-app", "app.js", "package.json", "package-lock.json", ["node_modules", "ms"]],
      mark: ["node_modules"],
      caption: "A project after `npm install ms`. Every installed package gets a folder inside `node_modules`.",
    },

    { heading: "Import a package" },
    "Node.js sees a name with no `./` and no `node:` in front, so it looks for a folder with that name inside `node_modules`.",
    {
      code: `import ms from "ms";

const timeout = ms("30s");
console.log(timeout);
console.log(ms(timeout, { long: true }));`,
      output: "30000\n30 seconds",
    },

    { heading: "dependencies and devDependencies" },
    {
      compare: [
        { title: "dependencies", lines: ["Needed when the program runs.", "Example: a package that works with dates.", "`npm install ms`"] },
        { title: "devDependencies", lines: ["Needed only while you write the code.", "Example: a tool that tidies or tests your code.", "`npm install --save-dev prettier`"] },
      ],
      caption: "Both lists are in `package.json`. `--save-dev` can be shortened to `-D`.",
    },
    "Prettier is a tool that tidies the layout of your code. Your program does not need it to run, so it belongs in `devDependencies`. A server can skip those packages with `npm install --omit=dev`.",

    { heading: "Keep node_modules out of Git" },
    "Packages need other packages, so `node_modules` can grow to thousands of files. Never save it in Git. Anyone can build it again with `npm install`, because `package.json` and `package-lock.json` say exactly what to download. Put this line in a file named `.gitignore` in the project folder.",
    { code: "node_modules/", language: "ignore" },

    { heading: "Version numbers" },
    "A version has three numbers. The patch number goes up when a bug is fixed. The minor number goes up when a feature is added and old code still works. The major number goes up when something changed in a way that can break your code.",
    { cells: [2, 1, 3], under: ["major", "minor", "patch"], caption: "The version `2.1.3`." },
    "The sign in front of a version in `package.json` says which newer versions npm may install. npm writes `^` by default.",
    {
      table: [
        ["In package.json", "npm may install", "Example"],
        ["`^4.18.2`", "Newer minor and patch versions, the same major", "`4.19.0` yes, `5.0.0` no"],
        ["`~4.18.2`", "Newer patch versions only", "`4.18.9` yes, `4.19.0` no"],
        ["`4.18.2`", "Exactly this version", "`4.18.3` no"],
      ],
    },

    { heading: "npx and global installs" },
    "Some packages are tools that you run from the terminal, not code that you import. `npx` runs such a tool. If the tool is in the `node_modules` of your project, npx uses that copy. If it is not, npx offers to download it for this one run.",
    { code: `# the Prettier installed in this project
npx prettier --check .

# a tool you do not have, for one run
npx cowsay hello`, language: "terminal" },

    "`npm install -g` installs a tool for the whole computer, not for one project. Its command then works in every folder. Use this rarely. A global tool is not listed in `package.json`, so other people on the project do not get it, and your version can differ from theirs. A dev dependency that you run with `npx` is the safer habit.",
    {
      table: [
        ["Command", "What it does"],
        ["`npm install <name>`", "Adds a package to `dependencies`"],
        ["`npm install -D <name>`", "Adds a package to `devDependencies`"],
        ["`npm install -g <name>`", "Installs a tool for the whole computer"],
        ["`npx <tool>`", "Runs a tool from a package"],
        ["`npm outdated`", "Lists packages that have a newer version"],
        ["`npm update`", "Updates packages, inside the ranges in `package.json`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Saving `node_modules` in Git. Add it to `.gitignore` before the first commit.",
        "Installing the tools of a project globally. Other people then miss them, or run another version.",
        "Importing a package that is not installed. The program stops with `Cannot find package 'ms'`. Run `npm install` and try again.",
        "Reading `^2.1.3` as exactly 2.1.3. It allows any 2.x version from 2.1.3 up.",
      ],
    },
    { note: "Before you install a package, open its page on npmjs.com. Look at the weekly downloads and the date of the last release. A package that many people use and that was updated recently is the safer choice." },
  ],
  quiz: [
    ask("Where does npm store installed packages?", ["In `package.json`", "In the `node_modules` folder", "In the `.gitignore` file"], 1, "`package.json` only lists them. The code itself is in `node_modules`."),
    ask("A tool that tidies your code is needed only while you develop. Where does it belong?", ["`devDependencies`", "`dependencies`", "`scripts`"], 0, "Install it with `npm install --save-dev`, or `-D` for short."),
    ask("`package.json` says `\"^4.18.2\"`. Which version may npm NOT install?", ["`4.18.5`", "`4.20.0`", "`5.0.0`"], 2, "`^` keeps the major number. 5.0.0 could break your code."),
    ask("Why do you keep `node_modules` out of Git?", ["Git cannot store JavaScript files", "It is large, and `npm install` can build it again", "It holds your passwords"], 1, "`package.json` and `package-lock.json` are enough to download it again."),
  ],
};

export default lesson;
