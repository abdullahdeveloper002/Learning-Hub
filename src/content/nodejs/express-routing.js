import { ask } from "@/content/ask";

const lesson = {
  id: "express-routing",
  title: "Routes and parameters",
  minutes: 8,
  body: [
    { definition: "A route in Express is a method, a path and a handler function. A route parameter is a named part of the path, such as `:id`, that matches any value and gives it to your handler." },
    "A school has hundreds of students. You cannot write one route for `/students/1`, another for `/students/2` and so on. One route with a parameter answers all of them. Express also reads the query string for you and lets you split a growing list of routes into files.",

    { heading: "Syntax" },
    { syntax: `app.get(path, handler)
app.post(path, handler)
app.put(path, handler)
app.delete(path, handler)

app.get("/students/:id", (req, res) => {
  req.params.id
  req.query.city
});` },
    {
      table: [
        ["Part", "What it means"],
        ["`app.get`, `app.post`, ...", "One function for each HTTP method"],
        ["`:id`", "A route parameter. It matches one part of the path"],
        ["`req.params`", "An object with the values of the route parameters"],
        ["`req.query`", "An object with the options of the query string"],
      ],
    },

    { heading: "Route parameters" },
    {
      code: `import express from "express";

const app = express();

const students = [
  { id: 1, name: "Sara Khan", city: "Karachi" },
  { id: 2, name: "Omar Ali", city: "Lahore" },
  { id: 3, name: "Ayesha Malik", city: "Lahore" },
];

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.json(student);
});

app.listen(3000);`,
    },
    { code: `curl http://localhost:3000/students/2`, language: "terminal", output: `{"id":2,"name":"Omar Ali","city":"Lahore"}` },
    { code: `curl http://localhost:3000/students/9`, language: "terminal", output: `{"error":"Student not found"}` },
    "A parameter is always a string. `req.params.id` is `\"2\"`, and `\"2\" === 2` is `false`. That is why the code calls `Number` first. The `return` stops the function, so the route does not answer twice.",

    { heading: "The query string" },
    "Express has already split the query string. There is no need for `new URL` here.",
    {
      code: `app.get("/students", (req, res) => {
  const city = req.query.city;
  const list = city ? students.filter((s) => s.city === city) : students;
  res.json(list);
});`,
    },
    { code: `curl "http://localhost:3000/students?city=Lahore"`, language: "terminal", output: `[{"id":2,"name":"Omar Ali","city":"Lahore"},{"id":3,"name":"Ayesha Malik","city":"Lahore"}]` },
    {
      table: [
        ["Use", "For", "Example"],
        ["A route parameter", "Which thing you want", "`/students/2`"],
        ["A query string", "Options: filter, sort, page", "`/students?city=Lahore`"],
      ],
    },

    { heading: "Routers" },
    "A real app has routes for students, courses, teachers and more. One file with all of them becomes hard to read. A router is a small app that holds the routes of one topic. Write it in its own file and export it.",
    {
      code: `// routes/students.js
import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ page: "all students" });
});

router.get("/:id", (req, res) => {
  res.json({ page: "one student", id: req.params.id });
});

export default router;`,
    },
    "In the main file, `app.use` connects the router to a path. The paths inside the router continue after that path.",
    {
      code: `// server.js
import express from "express";
import studentsRouter from "./routes/students.js";

const app = express();

app.use("/students", studentsRouter);

app.listen(3000);`,
    },
    {
      tree: ["app", ["/students", "GET /", "GET /:id"], ["/courses", "GET /", "GET /:id"]],
      caption: "Each router owns the routes under one path. A second router for courses would be mounted the same way.",
    },
    { code: `curl http://localhost:3000/students/7`, language: "terminal", output: `{"page":"one student","id":"7"}` },

    { heading: "Common mistakes" },
    {
      list: [
        "Comparing `req.params.id` with a number. It is a string. Convert it with `Number` first.",
        "Putting `/students/:id` above `/students/top`. Express tries routes from top to bottom, so `:id` catches `top` first. Write the fixed path above the one with a parameter.",
        "Repeating the path inside the router. `router.get(\"/students\")` in a router mounted at `/students` answers `/students/students`.",
        "Forgetting `export default router`, or forgetting the `.js` at the end of the import path.",
      ],
    },
    { note: "The name after the colon is your choice. `/courses/:courseId/lessons/:lessonId` fills both `req.params.courseId` and `req.params.lessonId`." },
  ],
  quiz: [
    ask("For the route `/students/:id` and the request `/students/42`, what is `req.params.id`?", ["The number `42`", "The string `\"42\"`", "`undefined`"], 1, "Route parameters are always strings."),
    ask("Where does Express put the value of `city` from `/students?city=Lahore`?", ["`req.query.city`", "`req.params.city`", "`req.body.city`"], 0, "`req.query` holds the query string options."),
    ask("A router has `router.get(\"/:id\")` and is mounted with `app.use(\"/courses\", router)`. Which URL does it answer?", ["`/:id/courses`", "`/5`", "`/courses/5`"], 2, "The router's paths continue after the mount path."),
    ask("Why should `/students/top` be written above `/students/:id`?", ["Express tries routes from top to bottom", "Fixed paths are faster", "Parameters only work in the last route"], 0, "Otherwise `:id` would match `top` first."),
  ],
};

export default lesson;
