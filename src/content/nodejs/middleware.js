import { ask } from "@/content/ask";

const lesson = {
  id: "middleware",
  title: "Middleware",
  minutes: 9,
  body: [
    { definition: "Middleware is a function that runs between the arrival of a request and the route that answers it. It can read the request, change it, answer it, or pass it on by calling `next()`." },
    "Some work is the same for every route: writing a line to the log, reading a JSON body, checking that the client is allowed in. You do not want to repeat that in each route. Write it once as middleware, and Express runs it before your routes.",
    {
      flow: ["Request", "Logger", "express.json()", "Route", "Response"],
      via: ["", "next()", "next()", ""],
      caption: "The request passes through each middleware in order. Each one calls `next()` to hand it on.",
    },
    { syntax: `app.use((req, res, next) => {
  // work that every request needs
  next();
});` },
    {
      table: [
        ["Part", "What it means"],
        ["`app.use(fn)`", "Runs `fn` for every request, whatever the method or path"],
        ["`req` and `res`", "The same objects the route will get"],
        ["`next`", "A function. Call it to pass the request to the next middleware or route"],
      ],
    },

    { heading: "A logger of your own" },
    {
      code: `import express from "express";

const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.get("/", (req, res) => {
  res.send("Home");
});

app.get("/students", (req, res) => {
  res.json([]);
});

app.listen(3000);`,
    },
    "Ask for `/` and then for `/students`. The terminal of the server shows `GET /` and then `GET /students`, and no route had to print anything.",

    { heading: "Reading JSON bodies" },
    "`express.json()` makes a middleware that reads a JSON body and puts the result in `req.body`. It replaces the `readBody` helper and the `JSON.parse` from the lesson on request bodies. It reads the body only when the `Content-Type` header says `application/json`. For any other request, `req.body` is `undefined`. When the JSON is broken, Express answers with status `400` by itself.",
    {
      code: `app.use(express.json());

app.post("/students", (req, res) => {
  res.status(201).json({ received: req.body });
});`,
    },
    {
      code: `curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d '{"name":"Sara Khan","city":"Karachi"}'`,
      language: "terminal",
      output: `{"received":{"name":"Sara Khan","city":"Karachi"}}`,
    },

    { heading: "Order matters" },
    "Express runs middleware and routes from top to bottom, in the order you wrote them. A middleware placed below a route does not run for that route.",
    {
      compare: [
        { title: "Wrong order", tone: "bad", code: true, lines: ["app.post(\"/students\", ...)", "app.use(express.json())"] },
        { title: "Right order", tone: "good", code: true, lines: ["app.use(express.json())", "app.post(\"/students\", ...)"] },
      ],
      caption: "On the left, the route runs before the body is read, so `req.body` is `undefined`.",
    },

    { heading: "Middleware for one route" },
    "A middleware does not have to run for everything. Put it between the path and the handler, and it guards only that route. This one answers by itself when the key is wrong, so it does not call `next()`. `req.get` reads a request header. Status `401` means the client has not shown who it is. The key is written in the code only to keep the example short. The lesson on environment variables shows where a secret belongs.",
    {
      code: `function requireKey(req, res, next) {
  if (req.get("x-api-key") !== "school-123") {
    return res.status(401).json({ error: "Missing or wrong key" });
  }
  next();
}

app.get("/report", requireKey, (req, res) => {
  res.json({ students: 3 });
});`,
    },
    {
      code: `curl http://localhost:3000/report
curl http://localhost:3000/report -H "x-api-key: school-123"`,
      language: "terminal",
      output: `{"error":"Missing or wrong key"}
{"students":3}`,
    },

    { heading: "Serving files with express.static" },
    "`express.static` makes a middleware that sends the files of a folder. This line replaces the whole file server from the lesson on serving files. It sets the content types, answers `/` with `index.html` and keeps requests inside the folder.",
    {
      code: `import path from "node:path";

app.use(express.static(path.join(import.meta.dirname, "public")));`,
    },
    {
      table: [
        ["Middleware", "What it does"],
        ["`express.json()`", "Reads a JSON body into `req.body`"],
        ["`express.urlencoded()`", "Reads the body of an HTML form into `req.body`"],
        ["`express.static(folder)`", "Sends the files of a folder"],
        ["A function of your own", "Anything: logging, checking a key, measuring time"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `next()`. The request stops in the middleware and the client waits forever.",
        "Writing `app.use(express.json)` without the brackets. `express.json()` must be called, because it makes the middleware.",
        "Adding `app.use(express.json())` below the routes. They then see `req.body` as `undefined`.",
        "Answering and also calling `next()`. The route tries to answer a second time and Express reports an error.",
      ],
    },
  ],
  quiz: [
    ask("What does calling `next()` do in a middleware?", ["It sends the response", "It passes the request to the next middleware or route", "It restarts the server"], 1, "Without `next()` the request goes no further."),
    ask("Where does `express.json()` put the data it read?", ["`req.query`", "`req.params`", "`req.body`"], 2, "The parsed JSON body is in `req.body`."),
    ask("`app.use(express.json())` is written below all the routes. What do the routes see in `req.body`?", ["`undefined`", "The parsed body", "An empty string"], 0, "Middleware runs in order, so the body is not read before the routes run."),
    ask("Which middleware sends the files of a folder?", ["`express.files()`", "`express.static()`", "`express.send()`"], 1, "`express.static(folder)` serves the files in that folder."),
  ],
};

export default lesson;
