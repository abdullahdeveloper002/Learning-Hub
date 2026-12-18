import { ask } from "@/content/ask";

const lesson = {
  id: "http-server",
  title: "Your first web server",
  minutes: 8,
  body: [
    { definition: "A web server is a program that waits for requests and sends back responses. The built-in `node:http` module lets you write one in a few lines of JavaScript." },
    "Every website you open talks to a server. The browser sends a request, such as \"give me the home page\". The server sends a response, such as a page of HTML. Your Node programs so far ran once and ended. A server keeps running and answers every request that arrives.",
    {
      sequence: {
        actors: ["Browser", "Server"],
        steps: [
          ["Browser", "Server", "GET /"],
          ["Server", "Browser", "200 + Hello", "reply"],
        ],
      },
      caption: "One request, one response. The server never speaks first.",
    },

    { heading: "Syntax" },
    { syntax: `const server = http.createServer((req, res) => {
  // runs once for every request
});

server.listen(port, callback);` },
    {
      table: [
        ["Part", "What it means"],
        ["`http.createServer(fn)`", "Makes a server. It calls `fn` for every request"],
        ["`req`", "The request: what the client asked for"],
        ["`res`", "The response: what you send back"],
        ["`res.end(text)`", "Sends the text and finishes the response"],
        ["`server.listen(port)`", "Starts waiting for requests on that port"],
        ["`callback`", "Runs once, when the server is ready"],
      ],
    },

    { heading: "The smallest server" },
    "Save this as `server.js` and run it with `node server.js`.",
    {
      code: `import http from "node:http";

const server = http.createServer((req, res) => {
  res.end("Hello from Node");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});`,
      output: "Server running at http://localhost:3000",
    },
    "The program does not end. It waits. Open `http://localhost:3000` in your browser and you see the text. Press `Ctrl + C` in the terminal to stop the server.",

    { heading: "localhost and the port" },
    "`localhost` is a name for your own computer. A request to `localhost` never leaves your machine, so nobody else can reach this server. A port is a number that says which program on the computer gets the request. Many programs use the network at the same time, and each one listens on its own port. `3000` is a common choice while you are learning.",

    { heading: "Testing with curl" },
    "`curl` is a terminal program that sends a request and prints the response. It comes with Windows and macOS, and with most Linux systems. Leave the server running and type this in a second terminal.",
    { code: `curl http://localhost:3000`, language: "terminal", output: "Hello from Node" },
    { note: "In Windows PowerShell, `curl` can start a different command. Type `curl.exe` there to get the real one. In Git Bash, macOS and Linux, `curl` works as shown." },

    { heading: "Status code and headers" },
    "A response has three parts. The status code is a number that says how it went. The headers are small pieces of information about the response, such as the kind of content it holds. The body is the content itself. `res.writeHead` sets the status code and the headers. Call it before `res.end`.",
    {
      code: `import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>Welcome</h1>");
});

server.listen(3000);`,
    },
    "The `-i` option tells curl to print the status line and the headers above the body.",
    {
      code: `curl -i http://localhost:3000`,
      language: "terminal",
      output: `HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Date: Fri, 18 Dec 2026 15:46:09 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

<h1>Welcome</h1>`,
    },
    "The first line holds the status code. `Content-Type` is the header you set. It tells the browser to show the body as HTML. Node added the other headers by itself.",
    {
      table: [
        ["Code", "Name", "When to send it"],
        ["`200`", "OK", "The request worked"],
        ["`201`", "Created", "The request made something new"],
        ["`400`", "Bad Request", "The client sent something wrong"],
        ["`404`", "Not Found", "Nothing lives at this address"],
        ["`500`", "Internal Server Error", "Your server code failed"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `res.end()`. The browser keeps waiting and shows nothing.",
        "Starting the server twice. The second one stops with the error `EADDRINUSE`, which means the port is already in use. Stop the first server or choose another port.",
        "Editing the file and expecting the running server to change. Stop it with `Ctrl + C` and start it again.",
        "Calling `res.writeHead` after `res.end`. Node throws an error, because the headers have already been sent.",
      ],
    },
  ],
  quiz: [
    ask("How often does the function given to `http.createServer` run?", ["Once, when the server starts", "Once for every request", "Once every second"], 1, "Node calls it each time a request arrives."),
    ask("What does `localhost` mean?", ["Your own computer", "The nearest web server", "Any computer on the internet"], 0, "A request to `localhost` stays on your machine."),
    ask("What happens when the handler never calls `res.end()`?", ["Node sends an empty page", "The server stops", "The client keeps waiting"], 2, "The response is only finished when `res.end()` runs."),
    ask("Which status code says that nothing lives at the address?", ["`200`", "`404`", "`500`"], 1, "`404` means Not Found."),
  ],
};

export default lesson;
