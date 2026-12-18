import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "Node.js cheat sheet",
  minutes: 7,
  body: [
    { definition: "A cheat sheet is a short list of the code you will use again and again, grouped by what you want to do. Keep this page open while you practise." },

    { heading: "Run a program" },
    {
      table: [
        ["Code", "What it does"],
        ["`node app.js`", "Runs a file"],
        ["`node --watch app.js`", "Runs it again each time you save"],
        ["`node --env-file=.env app.js`", "Loads the variables of a `.env` file first"],
        ["`node --test`", "Runs every test file"],
        ["`node --inspect app.js`", "Lets the browser's developer tools connect as a debugger"],
        ["`process.argv.slice(2)`", "The arguments typed after the file name"],
        ["`process.exit(1)`", "Stops the program with an error code"],
      ],
    },

    { heading: "Modules" },
    {
      table: [
        ["Code", "What it does"],
        ["`export function name() {}`", "Shares a function by name"],
        ["`export default value`", "Shares the one main thing of a file"],
        ["`import { name } from \"./file.js\"`", "Loads a named export from your own file"],
        ["`import path from \"node:path\"`", "Loads a built-in module"],
        ["`import express from \"express\"`", "Loads a package from `node_modules`"],
        ["`const x = require(\"./file\")`", "The CommonJS way to load, in older code"],
        ["`module.exports = { name }`", "The CommonJS way to share"],
      ],
    },
    "ES modules need `\"type\": \"module\"` in `package.json`.",

    { heading: "npm" },
    {
      table: [
        ["Code", "What it does"],
        ["`npm init -y`", "Creates `package.json`"],
        ["`npm install <name>`", "Adds a package to `dependencies`"],
        ["`npm install -D <name>`", "Adds a package to `devDependencies`"],
        ["`npm install`", "Installs everything listed in `package.json`"],
        ["`npm uninstall <name>`", "Removes a package"],
        ["`npm run <script>`", "Runs a script from `package.json`"],
        ["`npx <tool>`", "Runs the command of a package without a global install"],
        ["`npm audit`", "Lists known security problems in your packages"],
      ],
    },

    { heading: "Paths" },
    {
      table: [
        ["Code", "What it does"],
        ["`path.join(a, b)`", "Joins parts into one path"],
        ["`path.resolve(a, b)`", "Makes an absolute path"],
        ["`path.dirname(p)`", "The folder part of a path"],
        ["`path.basename(p)`", "The file name"],
        ["`path.extname(p)`", "The extension, such as `.txt`"],
        ["`import.meta.dirname`", "The folder of the current file"],
        ["`os.homedir()`", "The home folder of the user"],
      ],
    },

    { heading: "Files" },
    "All from `node:fs/promises`, and all used with `await`.",
    {
      table: [
        ["Code", "What it does"],
        ["`readFile(path, \"utf8\")`", "Gives the content of a file as text"],
        ["`writeFile(path, text)`", "Creates the file, or replaces its content"],
        ["`appendFile(path, text)`", "Adds text at the end"],
        ["`readdir(path)`", "Lists the names in a folder"],
        ["`mkdir(path, { recursive: true })`", "Creates a folder, with its parent folders"],
        ["`rm(path, { recursive: true })`", "Deletes a file or a folder with its content"],
      ],
    },

    { heading: "Events and streams" },
    {
      table: [
        ["Code", "What it does"],
        ["`emitter.on(name, fn)`", "Runs `fn` every time the event happens"],
        ["`emitter.once(name, fn)`", "Runs `fn` the first time only"],
        ["`emitter.emit(name, value)`", "Sends the event to its listeners"],
        ["`createReadStream(path)`", "Reads a file piece by piece"],
        ["`for await (const chunk of stream)`", "Handles one piece at a time"],
        ["`await pipeline(from, to)`", "Sends one stream into another"],
        ["`Buffer.from(text)`", "Turns text into raw bytes"],
        ["`buffer.toString()`", "Turns bytes back into text"],
      ],
    },

    { heading: "Async code" },
    {
      table: [
        ["Code", "What it does"],
        ["`const value = await promise`", "Waits for a promise and gives its value"],
        ["`try { await work(); } catch (error) {}`", "Catches the error of a rejected promise"],
        ["`await Promise.all([a(), b()])`", "Runs several jobs at the same time"],
        ["`promisify(fn)`", "Turns a callback function into one that gives a promise"],
        ["`new Promise((resolve, reject) => {})`", "Makes a promise of your own"],
      ],
    },

    { heading: "A server with node:http" },
    {
      table: [
        ["Code", "What it does"],
        ["`http.createServer((req, res) => {})`", "Makes a server. The function runs for every request"],
        ["`server.listen(3000)`", "Starts waiting for requests on a port"],
        ["`req.method` and `req.url`", "What the client wants, and where"],
        ["`new URL(req.url, \"http://localhost\")`", "Splits the address into its parts"],
        ["`url.searchParams.get(name)`", "One value of the query string"],
        ["`res.writeHead(200, headers)`", "Sets the status code and the headers"],
        ["`res.end(text)`", "Sends the body and finishes the response"],
      ],
    },

    { heading: "An Express app" },
    {
      table: [
        ["Code", "What it does"],
        ["`const app = express()`", "Makes the app"],
        ["`app.get(path, handler)`", "A route. Also `post`, `put` and `delete`"],
        ["`app.use(fn)`", "Runs a middleware for every request"],
        ["`app.use(express.json())`", "Reads JSON bodies into `req.body`"],
        ["`app.use(express.static(folder))`", "Sends the files of a folder"],
        ["`express.Router()`", "A group of routes in its own file"],
        ["`app.use((err, req, res, next) => {})`", "The error middleware, placed last"],
        ["`app.listen(port)`", "Starts the server"],
      ],
    },

    { heading: "Request and response in Express" },
    {
      table: [
        ["Code", "What it does"],
        ["`req.params.id`", "The `:id` part of the path, as a string"],
        ["`req.query.city`", "A value of the query string"],
        ["`req.body`", "The parsed JSON body"],
        ["`req.get(name)`", "A request header"],
        ["`res.send(text)`", "Sends text or HTML"],
        ["`res.json(value)`", "Sends JSON"],
        ["`res.status(404).json(value)`", "Sets the status, then sends JSON"],
        ["`res.status(204).end()`", "Answers with no body"],
      ],
    },

    { heading: "Status codes" },
    {
      table: [
        ["Code", "What it means"],
        ["`200`", "OK"],
        ["`201`", "Created"],
        ["`204`", "It worked, and there is no body"],
        ["`400`", "The client sent bad input"],
        ["`401`", "The client has not shown who it is"],
        ["`403`", "The client is not allowed"],
        ["`404`", "Not found"],
        ["`429`", "Too many requests"],
        ["`500`", "The server code failed"],
      ],
    },

    { heading: "Environment variables and the database" },
    {
      table: [
        ["Code", "What it does"],
        ["`process.env.NAME`", "Reads a variable. Always a string or `undefined`"],
        ["`process.env.PORT ?? 3000`", "Uses a default when the variable is not set"],
        ["`new DatabaseSync(file)`", "Opens a SQLite database, from `node:sqlite`"],
        ["`db.exec(sql)`", "Runs SQL that needs no values"],
        ["`db.prepare(sql).run(a, b)`", "Runs an `INSERT`, `UPDATE` or `DELETE` with values for the `?` marks"],
        ["`db.prepare(sql).get(a)`", "The first row, or `undefined`"],
        ["`db.prepare(sql).all(a)`", "Every row, as an array"],
      ],
    },
    "Keep `.env` and `node_modules` in `.gitignore`.",

    { heading: "Passwords and security" },
    {
      table: [
        ["Code", "What it does"],
        ["`randomBytes(16).toString(\"hex\")`", "A random salt, or a session id with 32 bytes"],
        ["`scrypt(password, salt, 64, callback)`", "Makes a slow hash of a password"],
        ["`timingSafeEqual(a, b)`", "Compares two hashes safely"],
        ["`app.use(helmet())`", "Sets security headers"],
        ["`app.use(rateLimit({ windowMs, limit }))`", "Limits the requests of each client"],
      ],
    },

    { heading: "Testing and debugging" },
    {
      table: [
        ["Code", "What it does"],
        ["`test(name, fn)`", "One test, from `node:test`"],
        ["`assert.equal(a, b)`", "Fails when `a` and `b` are not the same value"],
        ["`assert.deepEqual(a, b)`", "Compares the content of objects and arrays"],
        ["`await assert.rejects(promise)`", "Passes when the promise is rejected"],
        ["`console.log({ value })`", "Prints a value with its name"],
        ["`console.error(error)`", "Prints to the error channel"],
        ["`debugger;`", "Pauses here when a debugger is connected"],
      ],
    },
    { note: "Do not learn this page by heart. Build a small API of your own, and look things up here when you need them. After a few projects you will know most of it." },
  ],
  quiz: [
    ask("Which line reads the `:id` part of the path in Express?", ["`req.query.id`", "`req.params.id`", "`req.body.id`"], 1, "Route parameters are in `req.params`."),
    ask("Which command loads a `.env` file before running the program?", ["`node --env-file=.env app.js`", "`node --watch app.js`", "`npm audit`"], 0, "The `--env-file` option fills `process.env` from the file."),
    ask("Which method gives the first matching row of a query?", ["`.all()`", "`.run()`", "`.get()`"], 2, "`get` gives one row or `undefined`. `all` gives an array."),
  ],
};

export default lesson;
