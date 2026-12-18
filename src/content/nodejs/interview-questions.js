import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "Node.js interview questions",
  minutes: 10,
  body: [
    "These are questions that junior developers are often asked about Node.js. Cover the answer, say your own answer out loud, then compare. An answer in your own words, with a small example, is better than a sentence you learned by heart.",

    { heading: "Basics" },
    {
      qa: [
        ["What is Node.js?", "A runtime: a program that runs JavaScript outside the browser. It is built on V8, the JavaScript engine of Chrome, and adds tools for files, networks and servers. It is not a language and not a framework. The language is JavaScript."],
        ["What does it mean that Node.js is single-threaded?", "Your JavaScript runs on one thread, so it does one thing at a time. Slow work, such as reading a file or waiting for the network, is handed to the system, and the thread stays free for other requests."],
        ["What is the event loop?", "The part of Node.js that waits for jobs to finish, such as a timer, a file read or a new request. When the thread is free, it runs the callback of the next finished job."],
        ["What is the difference between blocking and non-blocking code?", "Blocking code makes the thread wait, so nothing else can run. `readFileSync` is an example. Non-blocking code starts the job and goes on. The result arrives later through a callback or a promise."],
      ],
    },
    "Interviewers like to ask what a short program prints. This one tests the event loop.",
    {
      code: `console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");`,
      output: `A
C
B`,
    },
    "A timer callback runs only after the current code has finished, even with a delay of 0.",

    { heading: "Modules and packages" },
    {
      qa: [
        ["What is the difference between CommonJS and ES modules?", "CommonJS is the older system of Node.js, with `require` and `module.exports`. ES modules are the JavaScript standard, with `import` and `export`. A project chooses ES modules with `\"type\": \"module\"` in `package.json`."],
        ["What is the difference between `dependencies` and `devDependencies`?", "`dependencies` are packages the app needs when it runs, such as Express. `devDependencies` are needed only while you develop, such as a code formatter."],
        ["What does the `^` in `\"^5.1.0\"` mean?", "npm may install a newer version that has the same first number: 5.2.0 is allowed, 6.0.0 is not."],
        ["What is `package-lock.json` for, and do you commit it?", "It records the exact version of every installed package, so everyone on the team gets the same ones. Yes, commit it. Do not commit `node_modules`."],
      ],
    },

    { heading: "Async code" },
    {
      qa: [
        ["What is the difference between a callback and a promise?", "A callback is a function you pass in, to be called when the work is done. A promise is an object that stands for the later result: first pending, then fulfilled or rejected. Promises work with `await`, so the code does not nest deeper and deeper."],
        ["What do `async` and `await` do?", "`await` pauses a function until a promise is done and gives its value. A function that uses `await` is marked `async` and returns a promise itself. The code reads from top to bottom."],
        ["How do you run two async jobs at the same time?", "Start both and wait with `await Promise.all([a(), b()])`. Two `await` lines, one after the other, run the second job only when the first has finished."],
        ["How do you handle an error in async code?", "Put the `await` inside `try` and handle the error in `catch`. A rejected promise that nobody handles ends the program."],
      ],
    },
    {
      code: `import { readFile } from "node:fs/promises";

async function loadConfig() {
  try {
    const text = await readFile("config.json", "utf8");
    return JSON.parse(text);
  } catch (error) {
    console.error("Could not load the config:", error.code);
    return {};
  }
}

console.log(await loadConfig());`,
      output: `Could not load the config: ENOENT
{}`,
    },
    {
      qa: [
        ["What is a stream, and when do you use one?", "A stream handles data piece by piece. Use it for large files and for data that arrives over time, so the whole content never has to fit in memory. A request body is a stream."],
      ],
    },

    { heading: "Web servers and Express" },
    {
      qa: [
        ["What is Express, and why use it?", "A web framework for Node.js, built on `node:http`. It gives you routing, middleware, JSON answers and error handling, which you would otherwise write by hand."],
        ["What is middleware?", "A function that runs before the route and gets `req`, `res` and `next`. It can read or change the request. It must answer, or call `next()` to pass the request on."],
        ["What is the difference between `req.params`, `req.query` and `req.body`?", "`req.params` holds the named parts of the path, such as `:id`. `req.query` holds the options after the `?`. `req.body` holds the data sent with the request, after `express.json()` has read it."],
        ["What is a REST API?", "A set of routes where each URL names a thing and the HTTP method says what to do: `GET` reads, `POST` creates, `PUT` replaces and `DELETE` removes."],
        ["Which status codes do you use most?", "`200` OK, `201` Created, `204` No Content, `400` for bad input, `401` when the client is not logged in, `404` Not Found and `500` for an error in the server."],
        ["How do you handle errors in Express?", "With an error middleware: a function with four parameters, `(err, req, res, next)`, placed after all routes. It logs the error and sends a general message with status `500`."],
      ],
    },
    {
      code: `// middleware: runs for every request, then passes it on
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// error middleware: four parameters, placed last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});`,
    },

    { heading: "Data and security" },
    {
      qa: [
        ["What are environment variables used for?", "For values that differ from place to place or must stay secret: the port, a database address, an API key. The code reads them from `process.env`, and the `.env` file is never committed."],
        ["What is SQL injection, and how do you prevent it?", "An attack where a value from a request becomes part of the SQL and changes what it does. Prevent it with `?` placeholders, so the database receives the SQL and the values apart."],
        ["How do you store passwords?", "Never as plain text, and not encrypted, because encryption can be turned back with a key. Store a hash, which goes one way only. Use a slow function such as scrypt, bcrypt or argon2, with a new random salt for every user."],
        ["What is the difference between a session and a token?", "With a session, the server saves who is logged in and the browser keeps only a random id in a cookie. A token, such as a JWT, holds the user id and a signature, so the server checks it without saving anything."],
        ["What is CORS?", "A rule in browsers. The JavaScript of one website may read answers from another address only when that server allows it with a header. It does not stop tools such as curl."],
      ],
    },

    { heading: "Practical" },
    {
      qa: [
        ["How do you debug a Node.js program?", "Read the stack trace to find the file and the line. Print the values with `console.log`. For a harder bug, start Node with `--inspect` and pause on a breakpoint in the developer tools."],
        ["How do you test your code?", "Write test files with `node:test` and `assert`, and run them with `node --test`. Many teams use the packages Jest or Vitest, which work in a similar way."],
        ["What does an app need before it can be deployed?", "A `start` script in `package.json`, a server that listens on `process.env.PORT`, secrets in environment variables and every needed package in `dependencies`."],
        ["What happens when an error is not caught?", "The Node.js process ends and stops answering requests. So catch errors where they can happen, use an error middleware, and let the host or a process manager restart the app after a crash."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Start with one clear sentence. Add an example only after that.",
        "Use examples from a project you built. A small API of your own gives you a story for most of these questions.",
        "When you do not know, say so, and say how you would find out. Guessing sounds worse than an honest \"I have not used that yet\".",
        "For a coding question, think out loud. The interviewer wants to hear how you reason.",
        "Know the status codes and the HTTP methods well. They come up in almost every interview about servers.",
      ],
    },
  ],
  quiz: [
    ask("What is Node.js?", ["A programming language", "A runtime that runs JavaScript outside the browser", "A web framework"], 1, "The language is JavaScript. Node.js is the program that runs it."),
    ask("What does this print: `console.log(\"A\")`, then a `setTimeout` of 0 that prints `B`, then `console.log(\"C\")`?", ["A, B, C", "B, A, C", "A, C, B"], 2, "The timer callback waits until the current code has finished."),
    ask("How does Express recognise an error middleware?", ["By its four parameters", "By its file name", "By the route it is attached to"], 0, "`(err, req, res, next)` has four parameters, with the error first."),
  ],
};

export default lesson;
