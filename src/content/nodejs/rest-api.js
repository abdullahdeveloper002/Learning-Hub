import { ask } from "@/content/ask";

const lesson = {
  id: "rest-api",
  title: "Building a REST API",
  minutes: 10,
  body: [
    { definition: "An API is a set of routes that programs use to talk to your server. A REST API follows one plan: each URL names a thing, such as `/students`, and the HTTP method says what to do with it." },
    "A React page or a phone app cannot reach your data directly. It sends requests to your API. When the API follows the REST plan, any developer can guess the routes without reading your code. The four actions below are often called CRUD: create, read, update and delete.",
    {
      table: [
        ["Method and path", "What it does", "Status when it works"],
        ["`GET /students`", "Reads the whole list", "`200`"],
        ["`GET /students/:id`", "Reads one student", "`200`"],
        ["`POST /students`", "Creates a student", "`201` Created"],
        ["`PUT /students/:id`", "Replaces a student", "`200`"],
        ["`DELETE /students/:id`", "Removes a student", "`204` No Content"],
      ],
    },
    {
      sequence: {
        actors: ["Client", "API"],
        steps: [
          ["Client", "API", "POST /students"],
          ["API", "Client", "201 + new student", "reply"],
          ["Client", "API", "GET /students/3"],
          ["API", "Client", "200 + student", "reply"],
          ["Client", "API", "DELETE /students/3"],
          ["API", "Client", "204, no body", "reply"],
        ],
      },
      caption: "The URL stays the same. The method changes what happens.",
    },

    { heading: "The data" },
    "This API keeps its students in an array. `nextId` holds the id for the next new student, so an id is never used twice.",
    {
      code: `import express from "express";

const app = express();
app.use(express.json());

const students = [
  { id: 1, name: "Sara Khan", city: "Karachi" },
  { id: 2, name: "Omar Ali", city: "Lahore" },
];
let nextId = 3;

// the routes go here

app.listen(3000);`,
    },

    { heading: "Reading" },
    {
      code: `app.get("/students", (req, res) => {
  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.json(student);
});`,
    },
    { code: `curl http://localhost:3000/students/2`, language: "terminal", output: `{"id":2,"name":"Omar Ali","city":"Lahore"}` },

    { heading: "Creating" },
    "Check the body before you use it. When something is missing, answer with `400` and say what is wrong. `req.body ?? {}` gives an empty object when no JSON body arrived, so reading `name` from it does not fail.",
    {
      code: `app.post("/students", (req, res) => {
  const { name, city } = req.body ?? {};
  if (!name || !city) {
    return res.status(400).json({ error: "name and city are required" });
  }
  const student = { id: nextId, name, city };
  nextId += 1;
  students.push(student);
  res.status(201).json(student);
});`,
    },
    {
      code: `curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d '{"name":"Ayesha Malik","city":"Lahore"}'`,
      language: "terminal",
      output: `{"id":3,"name":"Ayesha Malik","city":"Lahore"}`,
    },
    {
      code: `curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d '{"name":"Ayesha Malik"}'`,
      language: "terminal",
      output: `{"error":"name and city are required"}`,
    },

    { heading: "Replacing and removing" },
    "Both routes first look for the student and answer `404` when the id does not exist. `DELETE` answers with `204`, which means it worked and there is nothing to send back.",
    {
      code: `app.put("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  const { name, city } = req.body ?? {};
  if (!name || !city) {
    return res.status(400).json({ error: "name and city are required" });
  }
  student.name = name;
  student.city = city;
  res.json(student);
});

app.delete("/students/:id", (req, res) => {
  const index = students.findIndex((s) => s.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }
  students.splice(index, 1);
  res.status(204).end();
});`,
    },
    {
      code: `curl -X PUT http://localhost:3000/students/2 -H "Content-Type: application/json" -d '{"name":"Omar Ali","city":"Karachi"}'`,
      language: "terminal",
      output: `{"id":2,"name":"Omar Ali","city":"Karachi"}`,
    },
    "A `204` answer has no body, so the first command below prints nothing. The second one shows that student 1 is gone.",
    {
      code: `curl -X DELETE http://localhost:3000/students/1
curl http://localhost:3000/students`,
      language: "terminal",
      output: `[{"id":2,"name":"Omar Ali","city":"Karachi"},{"id":3,"name":"Ayesha Malik","city":"Lahore"}]`,
    },
    "Stop the server and start it again, and the list is back to the two students in the code. Data in a variable lives only as long as the program runs. The lesson on databases fixes that.",

    { heading: "Common mistakes" },
    {
      list: [
        "Answering `200` for everything. A client checks the status code first: `201` for created, `400` for bad input, `404` for a missing id.",
        "Using `GET` to change data, such as `GET /students/delete/1`. Browsers and other tools repeat `GET` requests freely, so a `GET` must only read.",
        "Putting the action in the URL, such as `POST /createStudent`. The method already says it. The URL names the thing.",
        "Forgetting `app.use(express.json())`. Then `req.body` is `undefined` and every `POST` gets the `400` answer.",
      ],
    },
    { note: "`PUT` replaces the whole student, so the client must send every field. Many APIs also offer `PATCH`, which changes only the fields that were sent." },
  ],
  quiz: [
    ask("Which request creates a new student in a REST API?", ["`GET /students/new`", "`POST /students`", "`PUT /students`"], 1, "`POST` to the list creates a new item."),
    ask("Which status code fits a successful `POST` that created something?", ["`201`", "`204`", "`404`"], 0, "`201` means Created."),
    ask("A client sends `PUT /students/99`, and there is no student 99. What does the API answer?", ["`200` with an empty object", "`400`", "`404`"], 2, "The thing does not exist, so `404` Not Found."),
    ask("Why is the data gone after a restart?", ["Express deletes it", "The array lives in memory, and memory is cleared when the program ends", "The port changed"], 1, "Only a file or a database keeps data after the program stops."),
  ],
};

export default lesson;
