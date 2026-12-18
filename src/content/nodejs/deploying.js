import { ask } from "@/content/ask";

const lesson = {
  id: "deploying",
  title: "Deploying a Node app",
  minutes: 9,
  body: [
    { definition: "Deploying means putting your app on a computer that is always on and connected to the internet, so that anyone can use it. That computer is called a host." },
    "Your server on `localhost` can be reached only by you, and it stops when you close the laptop. A hosting service, such as Render or Railway, runs your app on its own machines. It gives the app a public address with HTTPS and starts it again when it crashes. The services differ in their screens, but they all expect the same few things from a Node app.",
    {
      flow: [["Your code", "on your computer"], ["GitHub", "git push"], ["Host", "npm install"], ["npm start", "the app runs"], ["Public URL", "for everyone"]],
      caption: "Most hosts take the code from your GitHub repository and deploy again after every push.",
    },

    { heading: "The start script" },
    "The host does not know which file starts your app. By agreement it runs `npm start`, so `package.json` needs a `start` script.",
    { code: `{
  "name": "school-api",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "node --env-file=.env --watch server.js",
    "test": "node --test"
  },
  "engines": {
    "node": ">=22"
  },
  "dependencies": {
    "express": "^5.1.0"
  }
}`, language: "js" },
    {
      table: [
        ["Part", "What it is for"],
        ["`start`", "For the host. Plain `node`, with no `--watch` and no `.env` file"],
        ["`dev`", "For you, on your computer: `npm run dev`"],
        ["`engines`", "Tells the host which version of Node the app needs"],
        ["`dependencies`", "The packages the host must install"],
      ],
    },

    { heading: "Listening on process.env.PORT" },
    "The host chooses a port for your app and puts it in the environment variable `PORT`. Then it sends the requests from the public address to that port. An app that listens on a fixed port cannot be reached, and the deploy fails.",
    {
      code: `import express from "express";

const app = express();
const port = process.env.PORT ?? 3000;

app.get("/health", (req, res) => {
  res.send("ok");
});

app.listen(port, (error) => {
  if (error) throw error;
  console.log(\`Listening on port \${port}\`);
});`,
    },
    "Many hosts ask a small route such as `/health` every few seconds. When it stops answering, they know the app is in trouble.",

    { heading: "What the host does" },
    {
      table: [
        ["Step", "What happens"],
        ["Gets the code", "From your repository. `node_modules` and `.env` are not in it"],
        ["Installs", "Runs `npm install`, which reads `package.json`"],
        ["Sets the variables", "From the values you typed on its settings page"],
        ["Starts", "Runs `npm start`"],
        ["Sends traffic", "From the public HTTPS address to your `PORT`"],
        ["Watches", "Starts the app again when it crashes"],
      ],
    },

    { heading: "Logs" },
    "There is no terminal to look at on a host. Everything your app prints with `console.log` and `console.error` goes to the log page of the hosting service. That page is the first place to look when something fails. Never print passwords or keys, because logs are kept and read by many people.",

    { heading: "Keeping the app running" },
    "An error that nobody catches ends the Node process, and an ended process answers no requests. A hosting service starts it again by itself. On a plain rented server, where you install everything yourself, a tool called a process manager does that job. PM2 and systemd are two common ones.",

    { heading: "Data on a host" },
    "Many hosting services give the app a fresh disk on every deploy. A file your app wrote, such as `school.db` or an uploaded picture, is then gone. Keep real data in a database service, which most hosts also offer. The app receives the address of that database in an environment variable, often named `DATABASE_URL`.",

    { heading: "Before you deploy" },
    {
      list: [
        "`npm start` works on your own computer.",
        "The port comes from `process.env.PORT`.",
        "Every secret is an environment variable, and `.env` and `node_modules` are in `.gitignore`.",
        "Every package the app needs when it runs is in `dependencies`.",
        "`npm test` passes.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Listening on a fixed port such as `3000`. Read `process.env.PORT`.",
        "Putting a package the app needs in `devDependencies`. Many hosts do not install those, and the app stops with `Cannot find package`.",
        "Expecting the `.env` file on the host. It is not in Git. Type the values into the settings page of the host.",
        "Using `--watch` or `--inspect` in the `start` script. They are tools for your own computer.",
      ],
    },
    { note: "Many hosts set the variable `NODE_ENV` to `production`. Express then leaves the stack trace out of its own error pages. Your error middleware should hide those details in any case." },
  ],
  quiz: [
    ask("Which command does a host run to start a Node app?", ["`npm start`", "`npm run dev`", "`node --watch server.js`"], 0, "By agreement the host runs the `start` script from `package.json`."),
    ask("Why must the app listen on `process.env.PORT`?", ["Port 3000 is not allowed in Node", "The host chooses the port and sends requests there", "It makes the app faster"], 1, "The host passes its choice in the `PORT` variable."),
    ask("Where do you find what `console.error` printed on a host?", ["In the `.env` file", "In the browser of the visitor", "On the log page of the hosting service"], 2, "Everything the app prints goes to the logs of the host."),
    ask("How do secrets reach the app on the host?", ["Through the settings page of the host, as environment variables", "Through the `.env` file in the repository", "Through `package.json`"], 0, "The `.env` file is never committed, so the host needs the values typed in."),
  ],
};

export default lesson;
