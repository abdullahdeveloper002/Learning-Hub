import { ask } from "@/content/ask";

const lesson = {
  id: "request-data",
  title: "Query strings and request bodies",
  minutes: 9,
  body: [
    { definition: "A query string is the part of a URL after the `?`. It carries small options, such as a filter. A request body is data sent along with the request, such as the details of a new student." },
    "Clients send data to a server in these two ways. A `GET` request puts its options in the query string. A `POST` request puts the data in the body, because a body can be long and is not shown in the address bar.",
    {
      cells: ["/api/students", "?", "city=Lahore", "&", "limit=2"],
      under: ["", "", "option", "", "option"],
      braces: [[0, 0, "pathname"], [2, 4, "query string"]],
      caption: "The `?` starts the query string. Each option is a name and a value, and `&` separates the options.",
    },

    { heading: "Reading the query string" },
    "The `URL` class splits an address into its parts. It needs a full address, and `req.url` holds only the part after the host name. So give it any base as the second argument.",
    { syntax: `const url = new URL(req.url, "http://localhost");

url.pathname
url.searchParams.get(name)` },
    {
      table: [
        ["Part", "What it means"],
        ["`url.pathname`", "The address without the query string"],
        ["`url.searchParams`", "All the options of the query string"],
        ["`.get(name)`", "The value of one option, or `null` when it is missing"],
      ],
    },
    {
      code: `const url = new URL("/api/students?city=Lahore&limit=2", "http://localhost");

console.log(url.pathname);
console.log(url.searchParams.get("city"));
console.log(url.searchParams.get("limit"));
console.log(url.searchParams.get("age"));`,
      output: `/api/students
Lahore
2
null`,
    },
    "Every value is a string. `limit` is `\"2\"`, not the number `2`. Use `Number(...)` before you do maths with it.",

    { heading: "Reading a request body" },
    "The body does not arrive in one piece. `req` is a readable stream, so the data comes in chunks, as in the streams lesson. Collect the chunks, join them and turn them into text.",
    {
      code: `async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}`,
    },
    "The text is JSON only if the client sent valid JSON. `JSON.parse` throws an error when it did not, so put it inside `try` and `catch` and answer with status `400`.",

    { heading: "A server that uses both" },
    "This server filters the list by city and adds a new student from a `POST` body. The handler is `async` because it waits for the body.",
    {
      code: `import http from "node:http";

const students = [
  { id: 1, name: "Sara Khan", city: "Karachi" },
  { id: 2, name: "Omar Ali", city: "Lahore" },
];

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (req.method === "GET" && url.pathname === "/api/students") {
    const city = url.searchParams.get("city");
    const list = city ? students.filter((student) => student.city === city) : students;
    sendJson(res, 200, list);
  } else if (req.method === "POST" && url.pathname === "/api/students") {
    const text = await readBody(req);
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      sendJson(res, 400, { error: "The body must be valid JSON" });
      return;
    }
    const student = { id: students.length + 1, name: data.name, city: data.city };
    students.push(student);
    sendJson(res, 201, student);
  } else {
    sendJson(res, 404, { error: "Not found" });
  }
});

server.listen(3000);`,
    },
    "Put the URL in quotes when it has a `?` or `&`, because the terminal gives these characters its own meaning.",
    { code: `curl "http://localhost:3000/api/students?city=Lahore"`, language: "terminal", output: `[{"id":2,"name":"Omar Ali","city":"Lahore"}]` },
    "To send a body with curl, `-d` gives the data and `-H` adds a header that says the data is JSON. The server answers with `201` and the student it created.",
    {
      code: `curl -X POST http://localhost:3000/api/students -H "Content-Type: application/json" -d '{"name":"Ayesha Malik","city":"Lahore"}'`,
      language: "terminal",
      output: `{"id":3,"name":"Ayesha Malik","city":"Lahore"}`,
    },
    "A body that is cut off in the middle is not valid JSON, so the `catch` block answers.",
    {
      code: `curl -X POST http://localhost:3000/api/students -H "Content-Type: application/json" -d '{"name":"Ayesha Malik",'`,
      language: "terminal",
      output: `{"error":"The body must be valid JSON"}`,
    },
    { note: "The single quotes around the JSON work in Git Bash, macOS and Linux. Windows PowerShell and the Command Prompt treat quotes in another way, so use Git Bash for these commands." },

    { heading: "Common mistakes" },
    {
      list: [
        "Comparing `req.url` with a path. It includes the query string. Compare `url.pathname`.",
        "Using a query value as a number. `searchParams.get` always gives a string or `null`.",
        "Calling `JSON.parse` without `try` and `catch`. In this plain server, an error that nobody catches stops the whole program, for every user.",
        "Trusting the body. This server saves whatever `name` and `city` it gets, even when they are missing. The lesson on security shows how to check input.",
      ],
    },
  ],
  quiz: [
    ask("In `/api/students?city=Lahore`, what is `url.pathname`?", ["`/api/students`", "`city=Lahore`", "`/api/students?city=Lahore`"], 0, "The pathname stops before the `?`."),
    ask("What does `url.searchParams.get(\"age\")` give when the URL has no `age`?", ["An empty string", "`null`", "An error"], 1, "A missing option gives `null`."),
    ask("Why is the body read with `for await`?", ["Because `req` is an array", "Because JSON is slow to parse", "Because `req` is a stream and the data arrives in chunks"], 2, "The body comes piece by piece, so you collect the chunks first."),
    ask("The client sends a body that is not valid JSON. Which status code fits?", ["`400`", "`404`", "`201`"], 0, "`400` means the client sent a bad request."),
  ],
};

export default lesson;
