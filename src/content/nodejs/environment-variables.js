import { ask } from "@/content/ask";

const lesson = {
  id: "environment-variables",
  title: "Environment variables",
  minutes: 8,
  body: [
    { definition: "An environment variable is a named value that lives outside your code. The system that starts your program gives it to the program, and Node puts all of them in the object `process.env`." },
    "Some values must not be written in the code. A secret, such as a database password or an API key, would be seen by everyone who can read the code. Other values change from place to place: the port on your computer is not the port on the server that hosts your app. Environment variables solve both. The code stays the same, and each place gives it its own values.",
    {
      flow: [[".env file", "on your computer"], ["node --env-file", "loads it"], ["process.env", "holds the values"], ["Your code", "reads them"]],
      caption: "The values travel into the program when it starts. They are never part of the code.",
    },

    { heading: "Reading a variable" },
    { syntax: `process.env.NAME
process.env.NAME ?? defaultValue` },
    "Names are written in capital letters with underscores, such as `DATABASE_URL`. A variable that is not set gives `undefined`, so `??` is a good way to add a default value.",
    {
      code: `const port = Number(process.env.PORT ?? 3000);
const school = process.env.SCHOOL_NAME ?? "My school";

console.log(port);
console.log(school);
console.log(process.env.API_KEY);`,
      output: `3000
My school
undefined`,
    },

    { heading: "A .env file" },
    "While you develop, keep the values in a file named `.env` in the project folder. Each line is a name, an equals sign and a value. Node does not read this file by itself. Start the program with the `--env-file` option. Older projects use a package named `dotenv` for the same job.",
    { code: `PORT=4000
SCHOOL_NAME=Lahore Coding School
API_KEY=abc123-not-a-real-key`, language: "text" },
    {
      code: `node --env-file=.env app.js`,
      language: "terminal",
      output: `4000
Lahore Coding School
abc123-not-a-real-key`,
    },
    "The option must come before the file name of your program. Everything after the file name is given to your program as arguments, not to Node.",
    {
      code: `node app.js --env-file=.env`,
      language: "terminal",
      output: `3000
My school
undefined`,
    },

    { heading: "Never commit secrets" },
    "The `.env` file holds your secrets, so it must never go into Git. A secret that was pushed to GitHub once must be treated as stolen, even if you delete it later. Add `.env` to `.gitignore` before your first commit.",
    { code: `node_modules/
.env`, language: "ignore" },
    "Other developers still need to know which variables the app wants. Commit a second file, `.env.example`, with the same names and no real values.",

    { heading: "Stopping when a value is missing" },
    "An app without its API key cannot work. Check at the start and stop with a clear message. That is better than a strange error ten minutes later.",
    {
      code: `const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing. Add it to your .env file.");
  process.exit(1);
}

console.log("API key loaded");`,
      output: `API_KEY is missing. Add it to your .env file.`,
    },

    { heading: "The PORT variable" },
    "`PORT` is the most common variable of all. A hosting service chooses the port for your app and tells you through `PORT`. Read it with `const port = process.env.PORT ?? 3000;` and pass `port` to `app.listen`. On your own computer the app then falls back to `3000`.",
    {
      table: [
        ["Way to set a variable", "Where you use it"],
        ["`node --env-file=.env app.js`", "On your computer, from a `.env` file"],
        ["`PORT=5000 node app.js`", "For one run, in Git Bash, macOS and Linux"],
        ["The settings page of your host", "On the server that runs the real app"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Committing the `.env` file. Check `.gitignore` first.",
        "Forgetting that every value is a string. `process.env.PORT` is `\"4000\"`, and with `DEBUG=false` the test `if (process.env.DEBUG)` is true, because `\"false\"` is a string that is not empty.",
        "Running `node app.js` without `--env-file` and wondering why every value is `undefined`.",
        "Writing a secret in the code \"only for now\". Code gets copied, shared and committed.",
      ],
    },  ],
  quiz: [
    ask("Where does Node keep the environment variables?", ["`process.argv`", "`process.env`", "`package.json`"], 1, "`process.env` is an object with one property for each variable."),
    ask("The `.env` file has `PORT=4000`. What is `typeof process.env.PORT`?", ["`\"string\"`", "`\"number\"`", "`\"undefined\"`"], 0, "Every environment variable is a string."),
    ask("Which file must be listed in `.gitignore`?", ["`.env.example`", "`package.json`", "`.env`"], 2, "`.env` holds real secrets and must never be committed."),
    ask("Which command loads the `.env` file?", ["`node app.js --env-file=.env`", "`node --env-file=.env app.js`", "`node app.js .env`"], 1, "Options for Node come before the file name of the program."),
  ],
};

export default lesson;
