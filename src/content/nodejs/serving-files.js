import { ask } from "@/content/ask";

const lesson = {
  id: "serving-files",
  title: "Serving files",
  minutes: 9,
  body: [
    { definition: "Serving files means sending files from a folder on the server to the client: HTML pages, style sheets, scripts and images. They are called static files, because the server sends them as they are." },
    "A website is mostly files. The browser asks for `/style.css`, and the server finds that file on disk and sends its content. Keep these files in one folder, usually named `public`. Everything in it can be seen by anyone. Everything outside it stays private.",
    {
      tree: ["my-site", "server.js", "secret.txt", ["public", "index.html", "style.css"]],
      caption: "Only the `public` folder is sent to visitors. `server.js` and `secret.txt` are not.",
    },

    { heading: "Sending one HTML file" },
    "Read the file with `readFile` and send its content. `import.meta.dirname` is the folder of the current file, so the path is right wherever you start the program from.",
    {
      code: `import http from "node:http";
import path from "node:path";
import { readFile } from "node:fs/promises";

const server = http.createServer(async (req, res) => {
  const file = path.join(import.meta.dirname, "public", "index.html");
  const html = await readFile(file);
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(3000);`,
    },
    {
      code: `curl http://localhost:3000`,
      language: "terminal",
      output: `<!doctype html>
<html>
  <head>
    <title>School</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <h1>Welcome to the school</h1>
  </body>
</html>`,
    },

    { heading: "Content types" },
    "The browser does not look at the file name. It reads the `Content-Type` header to learn what it received. With the wrong type, a style sheet is ignored and an HTML page is shown as plain text. Choose the type from the file extension.",
    {
      table: [
        ["Extension", "Content-Type"],
        ["`.html`", "`text/html`"],
        ["`.css`", "`text/css`"],
        ["`.js`", "`text/javascript`"],
        ["`.json`", "`application/json`"],
        ["`.png`", "`image/png`"],
        ["`.jpg`", "`image/jpeg`"],
        ["`.svg`", "`image/svg+xml`"],
      ],
    },
    "`path.extname` gives the extension of a path.",
    { code: `import path from "node:path";

console.log(path.extname("/style.css"));
console.log(path.extname("/photos/sara.jpg"));`, output: `.css
.jpg` },

    { heading: "Keeping paths inside the public folder" },
    "The file path comes from the URL, and the URL comes from a stranger. A request for `/..%2Fsecret.txt` means `../secret.txt` after decoding: one folder up, out of `public`. A server that joins this to the folder name without a check sends a private file. So build the full path first, then make sure it still starts with the public folder.",
    {
      compare: [
        { title: "No check", tone: "bad", lines: ["GET /..%2Fsecret.txt", "200", "the private file"] },
        { title: "With the check", tone: "good", lines: ["GET /..%2Fsecret.txt", "403", "Forbidden"] },
      ],
      caption: "The same request against two servers. Status `403` means the client is not allowed to have this.",
    },

    { heading: "A small file server" },
    {
      code: `import http from "node:http";
import path from "node:path";
import { readFile } from "node:fs/promises";

const publicDir = path.join(import.meta.dirname, "public");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

function sendText(res, status, text) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(text);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const name = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
    const filePath = path.join(publicDir, name);

    if (!filePath.startsWith(publicDir + path.sep)) {
      sendText(res, 403, "Forbidden");
      return;
    }

    const data = await readFile(filePath);
    const type = types[path.extname(filePath)] ?? "application/octet-stream";
    res.writeHead(200, { "Content-Type": type });
    res.end(data);
  } catch {
    sendText(res, 404, "Not found");
  }
});

server.listen(3000);`,
    },
    {
      list: [
        "`/` is answered with `index.html`, as web servers normally do.",
        "`decodeURIComponent` turns codes such as `%2F` back into the real characters before the check.",
        "`path.sep` is the separator of your system, `\\` on Windows and `/` elsewhere.",
        "`application/octet-stream` means \"some bytes\". It is the type for an extension that is not in the list.",
        "The `catch` block answers `404` when the file does not exist or the address cannot be read.",
      ],
    },
    { code: `curl http://localhost:3000/style.css`, language: "terminal", output: `h1 { color: green; }` },
    { code: `curl http://localhost:3000/..%2Fsecret.txt`, language: "terminal", output: `Forbidden` },
    { code: `curl http://localhost:3000/missing.png`, language: "terminal", output: `Not found` },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the `Content-Type`. The browser then has to guess, and CSS files are often ignored.",
        "Building a file path from the URL without checking it. This is one of the oldest ways to steal files from a server.",
        "Serving the project folder itself. Then `server.js`, `package.json` and your private files can be downloaded too. Serve only `public`.",
        "Writing a path such as `\"public/index.html\"`. It depends on the folder you start `node` from. Build it from `import.meta.dirname`.",
      ],
    },
    { note: "`readFile` loads the whole file into memory. For big files, such as videos, send a stream from `createReadStream` so the file goes out piece by piece." },
  ],
  quiz: [
    ask("What tells the browser that a response is a style sheet?", ["The `.css` at the end of the URL", "The `Content-Type` header", "The status code"], 1, "The browser reads the `Content-Type` header, here `text/css`."),
    ask("Why does the server check that the path starts with the public folder?", ["So a request cannot reach files outside it", "To make reading faster", "Because Node cannot read other folders"], 0, "A URL with `..` in it could point to private files."),
    ask("What does `path.extname(\"/photos/sara.jpg\")` give?", ["`sara`", "`jpg`", "`.jpg`"], 2, "It gives the extension with the dot."),
    ask("Which folder should a file server send to visitors?", ["The whole project folder", "Only a folder made for it, such as `public`", "The `node_modules` folder"], 1, "Everything outside `public` must stay private."),
  ],
};

export default lesson;
