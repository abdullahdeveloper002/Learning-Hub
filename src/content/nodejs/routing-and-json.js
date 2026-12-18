import { ask } from "@/content/ask";

const lesson = {
  id: "routing-and-json",
  title: "Routes and JSON",
  minutes: 8,
  body: [
    { definition: "Routing means choosing the answer from two facts about the request: its method, such as `GET`, and its URL, such as `/api/students`. Each pair of method and URL that the server answers is called a route." },
    "The server from the last lesson gives the same answer to every request. A real server has many addresses. One shows a welcome text, another sends a list of students, and an address that does not exist gets a 404.",
    {
      flow: [["Request", "GET /api/students"], ["Check method", "is it GET?"], ["Check URL", "which address?"], ["Answer", "200 + JSON"]],
      caption: "The server looks at the method and the URL, then picks one answer.",
    },

    { heading: "The method and the URL" },
    "`req.method` says what the client wants to do. `req.url` is the address after the host name. The server below prints both values for every request.",
    {
      table: [
        ["Method", "The client wants to"],
        ["`GET`", "Read something. Browsers send this when you open a page"],
        ["`POST`", "Create something new"],
        ["`PUT`", "Replace something that exists"],
        ["`DELETE`", "Remove something"],
      ],
    },
    {
      code: `import http from "node:http";

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);
  res.end("ok");
});

server.listen(3000);`,
    },
    "Send a few requests from a second terminal. `-X POST` makes curl use the `POST` method.",
    {
      code: `curl http://localhost:3000/
curl http://localhost:3000/about
curl -X POST http://localhost:3000/api/students`,
      language: "terminal",
    },
    "The terminal where the server runs now shows one line for each request.",
    { code: `GET /
GET /about
POST /api/students`, language: "text" },

    { heading: "Sending JSON" },
    "Servers send data as JSON, the text format you met in the JavaScript course. Turn the value into text with `JSON.stringify` and set the `Content-Type` header to `application/json`, so the client knows what it is getting. This small helper does both.",
    {
      code: `function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}`,
    },

    { heading: "A server with routes" },
    "An `if` for each route is enough for a small server. The last `else` answers everything that matched no route.",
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

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the school API");
  } else if (req.method === "GET" && req.url === "/api/students") {
    sendJson(res, 200, students);
  } else {
    sendJson(res, 404, { error: "Not found" });
  }
});

server.listen(3000);`,
    },
    { code: `curl http://localhost:3000/api/students`, language: "terminal", output: `[{"id":1,"name":"Sara Khan","city":"Karachi"},{"id":2,"name":"Omar Ali","city":"Lahore"}]` },

    { heading: "The 404 answer" },
    "A request for an unknown address must still get a response. Send the status code `404` with a short message. The status code is for programs. The message is for people.",
    {
      code: `curl -i http://localhost:3000/teachers`,
      language: "terminal",
      output: `HTTP/1.1 404 Not Found
Content-Type: application/json
Date: Fri, 18 Dec 2026 15:48:49 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

{"error":"Not found"}`,
    },
    "`req.url` also holds everything after a `?`. So `/api/students?city=Lahore` is not equal to `/api/students`, and this server answers it with 404. The next lesson shows how to split the URL into its parts.",

    { heading: "Common mistakes" },
    {
      list: [
        "Passing an object to `res.end`. It accepts text, not objects, and throws a `TypeError`. Use `JSON.stringify` first.",
        "Leaving out the last `else`. A request that matches no route then gets no response and the client waits forever.",
        "Sending an error message with status `200`. Programs read the status code, not the message.",
        "Checking only the URL. Without the method check, a `DELETE` request to `/api/students` gets the same answer as a `GET`.",
      ],
    },
    { note: "When you open a page, the browser also asks for `/favicon.ico`, the small picture in the tab. That is why your server sees a second request you did not make." },
  ],
  quiz: [
    ask("Which two values does a server use to pick a route?", ["`req.method` and `req.url`", "`req.port` and `req.host`", "`res.status` and `res.body`"], 0, "The method says what to do, the URL says where."),
    ask("How do you send the array `students` as JSON?", ["`res.end(students)`", "`res.json = students`", "`res.end(JSON.stringify(students))`"], 2, "`res.end` needs text, so the array must be turned into JSON text first."),
    ask("Which header tells the client that the body is JSON?", ["`Accept: json`", "`Content-Type: application/json`", "`Data-Type: json`"], 1, "`Content-Type` names the kind of content in the body."),
    ask("A client asks for an address your server does not have. What do you send?", ["Status `200` with an empty body", "Nothing", "Status `404` with a short message"], 2, "`404` means Not Found, and every request needs a response."),
  ],
};

export default lesson;
