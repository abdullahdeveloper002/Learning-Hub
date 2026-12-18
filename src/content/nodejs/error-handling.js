import { ask } from "@/content/ask";

const lesson = {
  id: "error-handling",
  title: "Handling errors",
  minutes: 9,
  body: [
    { definition: "Error handling decides what the server answers when something goes wrong: an unknown address, bad input or a bug in your code. The client gets a clear status code, and the details stay on the server." },
    "Things go wrong in every server. A file is missing, a database is slow, a client sends nonsense. You cannot prevent all of it. You can make sure the server keeps running, the client gets an honest answer and you get the facts you need to fix the bug.",
    {
      flow: ["Middleware", "Routes", "404 handler", "Error handler"],
      via: ["", "no route matched", "an error"],
      caption: "The order of an Express app. A request that no route answers falls through to the 404 handler. An error thrown anywhere jumps to the error handler at the end.",
    },

    { heading: "A 404 handler" },
    "Put one middleware below all your routes. A request reaches it only when no route answered, so it can say that the address does not exist.",
    {
      code: `app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});`,
    },
    { code: `curl http://localhost:3000/teachers`, language: "terminal", output: `{"error":"Not found"}` },

    { heading: "The error middleware" },
    { syntax: `app.use((err, req, res, next) => {
  // answer the request that failed
});` },
    "An error middleware has four parameters, with the error first. Express counts the parameters to know that it is an error handler, so write all four even when you do not use `next`. Put it last, below the 404 handler.",
    {
      code: `app.get("/grades", (req, res) => {
  throw new Error("The grade file is missing");
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});`,
    },
    { code: `curl http://localhost:3000/grades`, language: "terminal", output: `{"error":"Something went wrong"}` },

    { heading: "Do not leak details" },
    "In the example above, the terminal of the server shows the full error with its stack trace, and the client sees only a general message. That is on purpose. An error message or a stack trace can show file names, package versions, pieces of SQL and sometimes secrets. That helps an attacker more than it helps the user. Without an error middleware of your own, Express sends a page with the stack trace while you are developing.",
    {
      compare: [
        { title: "Leaks details", tone: "bad", lines: ["`res.status(500).send(err.stack)`", "The client sees your file paths and code"] },
        { title: "Keeps them private", tone: "good", lines: ["`console.error(err)`", "`res.status(500).json(...)` with a general message"] },
      ],
    },

    { heading: "Errors with a status" },
    "Some errors are the client's fault, and the client should know which. Give the error a `status` property before you throw it. The error middleware then sends the message for these errors and hides it for all others. The errors that `express.json()` makes carry a status too: a broken JSON body arrives with status `400`, so the same middleware answers it.",
    {
      code: `app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) {
    const error = new Error("Student not found");
    error.status = 404;
    throw error;
  }
  res.json(student);
});

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status >= 500) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
  res.status(status).json({ error: err.message });
});`,
    },
    { code: `curl http://localhost:3000/students/99`, language: "terminal", output: `{"error":"Student not found"}` },

    { heading: "Errors in async routes" },
    "In Express 5, a rejected promise in an `async` route goes to the error middleware by itself. Here `readFile` rejects when the file does not exist, and the client gets the `500` answer. In Express 4 this did not happen: every async route needed `try` and `catch` with a call to `next(error)`. You will see that pattern in older code.",
    {
      code: `import { readFile } from "node:fs/promises";

app.get("/report", async (req, res) => {
  const text = await readFile("report.txt", "utf8");
  res.send(text);
});`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing the error middleware with three parameters. Express then treats it as normal middleware and never sends it an error.",
        "Placing the 404 handler above the routes. It answers everything, and no route is ever reached.",
        "Sending `err.message` or `err.stack` for every error. Do that only for errors you made yourself with a status below `500`.",
        "Writing an empty `catch` block. The error disappears, and you will not know that anything failed. Log it or throw it again.",
      ],
    },
    { note: "Express cannot catch an error thrown later inside a timer or an event callback, such as in `setTimeout`. Use promises with `await` in routes, so that errors reach the error middleware." },
  ],
  quiz: [
    ask("How does Express know that a middleware is an error handler?", ["Its name is `errorHandler`", "It has four parameters", "It is the first `app.use`"], 1, "Express counts the parameters: `(err, req, res, next)`."),
    ask("Where does the 404 handler go?", ["Below all the routes", "Above all the routes", "Inside every route"], 0, "A request should reach it only when no route answered."),
    ask("What should the client get when your code has a bug?", ["The stack trace", "The error message and the file name", "Status `500` and a general message"], 2, "Log the details on the server and keep them away from the client."),
    ask("In Express 5, an `async` route awaits a promise that rejects. What happens?", ["The server stops", "The error goes to the error middleware", "The client waits forever"], 1, "Express 5 passes rejected promises to the error middleware by itself."),
  ],
};

export default lesson;
