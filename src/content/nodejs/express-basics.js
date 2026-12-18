import { ask } from "@/content/ask";

const lesson = {
  id: "express-basics",
  title: "Express basics",
  minutes: 8,
  body: [
    { definition: "Express is a web framework for Node.js. A framework is a package that does the repeated work of a program for you. Express handles routes, request bodies, JSON answers and files, so you write only what is special about your app." },
    "In the last four lessons you wrote a chain of `if` statements for routes, a helper to send JSON, a helper to read a body and a file server. Every web server needs these. Express gives them to you, tested by many years of use. It is the most used web framework for Node.js, and it is built on the same `node:http` module.",
    {
      compare: [
        { title: "With node:http", lines: ["`if (req.method === ...)`", "`res.writeHead(200, ...)`", "`JSON.stringify(data)`", "`res.end(text)`"] },
        { title: "With Express", tone: "good", lines: ["`app.get(path, handler)`", "`res.json(data)`"] },
      ],
      caption: "The same route. Express does the checks and sets the headers.",
    },

    { heading: "Installing Express" },
    "Express is a package from npm. Make a project folder, create a `package.json` and install it. Then set `\"type\"` to `\"module\"` in `package.json`, as in the lesson on ES modules.",
    { code: `mkdir school-api
cd school-api
npm init -y
npm install express`, language: "terminal" },
    "This course uses Express 5, the version that `npm install express` gives you.",

    { heading: "Your first app" },
    "Save this as `server.js` and run it with `node server.js`.",
    {
      code: `import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express");
});

app.listen(3000, (error) => {
  if (error) throw error;
  console.log("Server running at http://localhost:3000");
});`,
      output: "Server running at http://localhost:3000",
    },
    {
      table: [
        ["Part", "What it means"],
        ["`express()`", "Makes the app, which holds all your routes"],
        ["`app.get(path, handler)`", "Adds a route for `GET` requests to that path"],
        ["`req` and `res`", "The request and response you know, with extra tools from Express"],
        ["`res.send(text)`", "Sends text or HTML and finishes the response"],
        ["`app.listen(port, fn)`", "Starts the server, then calls `fn`"],
        ["`error`", "Set when the server could not start, for example when the port is in use"],
      ],
    },
    { code: `curl http://localhost:3000`, language: "terminal", output: "Hello from Express" },

    { heading: "Sending JSON and a status" },
    "`res.json` turns a value into JSON text and sets the `Content-Type` header for you. `res.status` sets the status code. It gives back `res`, so you can add `.json` or `.send` right after it.",
    {
      code: `app.get("/api/students", (req, res) => {
  res.json([{ id: 1, name: "Sara Khan" }]);
});

app.get("/api/grades", (req, res) => {
  res.status(403).json({ error: "Only teachers can see grades" });
});`,
    },
    { code: `curl http://localhost:3000/api/students`, language: "terminal", output: `[{"id":1,"name":"Sara Khan"}]` },
    { code: `curl http://localhost:3000/api/grades`, language: "terminal", output: `{"error":"Only teachers can see grades"}` },
    {
      table: [
        ["Write this", "What it does"],
        ["`res.send(\"text\")`", "Sends text or HTML with status `200`"],
        ["`res.json(value)`", "Sends the value as JSON"],
        ["`res.status(404)`", "Sets the status code. Follow it with `.send` or `.json`"],
        ["`res.sendStatus(404)`", "Sends only the status, with its name as the body"],
      ],
    },

    { heading: "What Express does without being asked" },
    {
      list: [
        "A request that matches no route gets status `404` and a short page that says, for example, `Cannot GET /teachers`.",
        "An error thrown inside a route does not stop the program. Express catches it and answers with status `500`.",
        "`res.send` and `res.json` set the `Content-Type` and finish the response, so you do not call `res.end`.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Answering twice in one route, such as `res.send` followed by `res.json`. The second call fails with `Cannot set headers after they are sent to the client`.",
        "Writing a route that never answers. The client waits, as with a missing `res.end`.",
        "Seeing `Cannot find package 'express'`. Express is not installed in this project. Run `npm install express` in the folder that holds `package.json`.",
        "Leaving out the `error` check in `app.listen`. In Express 5 the function is also called when the server could not start, with the error as its argument. Without the check you never see that error.",
      ],
    },
    { note: "Many tutorials online use Express 4 and write `const express = require(\"express\")`. The routes look the same. Only the import line and a few details differ." },
  ],
  quiz: [
    ask("What is Express?", ["A newer version of Node.js", "A web framework that you install from npm", "A database"], 1, "It is a package that does the common work of a web server."),
    ask("Which line sends `{ ok: true }` as JSON?", ["`res.json({ ok: true })`", "`res.end({ ok: true })`", "`res.write(ok)`"], 0, "`res.json` turns the value into JSON and sets the header."),
    ask("How do you answer with status 404 and a JSON message?", ["`res.json(404, { error: \"Not found\" })`", "`res.send(404)`", "`res.status(404).json({ error: \"Not found\" })`"], 2, "`res.status` sets the code and gives back `res` for the next call."),
    ask("A request matches none of your routes. What does Express do?", ["It stops the server", "It answers with status `404`", "It waits forever"], 1, "Express sends a `404` answer by itself."),
  ],
};

export default lesson;
