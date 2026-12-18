import { ask } from "@/content/ask";

const lesson = {
  id: "security-basics",
  title: "Security basics",
  minutes: 10,
  body: [
    { definition: "Security means that your server does only what you meant it to do, even when someone sends input that was made to break it." },
    "A server on the internet can be reached by anyone, and that includes programs that search for weak servers all day. So treat every request as if it could be an attack. No single trick makes a server safe. You add several layers, and each one stops a different kind of attack.",
    {
      layers: ["Rate limit", "Security headers", "Input checks", "Placeholders", "Your data"],
      caption: "A request must pass every layer before it reaches the data.",
    },

    { heading: "Check every input" },
    "Everything that comes from the client can hold anything: the body, the query string, the route parameters and the headers. A check in the browser form does not help, because an attacker sends requests with a tool such as curl and never sees your form. Check the type, the size and the range on the server.",
    {
      code: `function checkStudent(body) {
  const errors = [];
  if (typeof body?.name !== "string" || body.name.trim() === "") {
    errors.push("name must be text");
  } else if (body.name.length > 100) {
    errors.push("name is too long");
  }
  if (!Number.isInteger(body?.age) || body.age < 5 || body.age > 120) {
    errors.push("age must be a whole number from 5 to 120");
  }
  return errors;
}

console.log(checkStudent({ name: "Sara Khan", age: 20 }));
console.log(checkStudent({ name: "", age: "20" }));`,
      output: `[]
[ 'name must be text', 'age must be a whole number from 5 to 120' ]`,
    },
    "In a route, answer with `400` when the list of errors is not empty, and stop there. `express.json()` adds one check for you: it refuses a body larger than 100 kilobytes, so nobody can fill the memory of your server with one huge request.",
    {
      code: `app.post("/students", (req, res) => {
  const errors = checkStudent(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  // the body is safe to use from here
});`,
    },

    { heading: "Placeholders stop SQL injection" },
    "SQL injection means that a value from a request becomes part of your SQL. This example builds a query in the wrong way and in the right way. `:memory:` makes a database in memory, which is handy for experiments.",
    {
      code: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE students (name TEXT, city TEXT)");
db.exec("INSERT INTO students VALUES ('Sara Khan', 'Karachi'), ('Omar Ali', 'Lahore')");

const city = "x' OR '1'='1";

const unsafe = db.prepare("SELECT name FROM students WHERE city = '" + city + "'").all();
console.log(unsafe.length);

const safe = db.prepare("SELECT name FROM students WHERE city = ?").all(city);
console.log(safe.length);`,
      output: `2
0`,
    },
    "The quote in the value closed the text early, and `OR '1'='1'` added a condition that is always true. The first query gave back every row. In the same way an attacker can read a table of users. With the `?` placeholder, the whole value is treated as the name of a city. No city has that name, so no rows come back.",

    { heading: "Rate limits and security headers" },
    "A rate limit allows each client a fixed number of requests in a period of time. It slows down password guessing and stops one client from keeping your server busy. The package `express-rate-limit` does the counting. A client over the limit gets status `429`, which means Too Many Requests.",
    "Some response headers tell the browser to switch on extra protection, for example to load scripts only from your own site. The package `helmet` sets a good collection of these headers. It also removes the `X-Powered-By` header, which tells everyone that your server runs Express.",
    {
      code: `import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

app.use(helmet());

app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // a period of 15 minutes
  limit: 100,               // 100 requests for each client in that period
}));`,
    },

    { heading: "CORS" },
    "A browser does not let the JavaScript of one website read answers from another website. So a React app on `school.example` cannot read your API on `api.school.example` until the API allows it with a header. This system is called CORS, cross-origin resource sharing. The package `cors` sends that header: `app.use(cors({ origin: \"https://school.example\" }))`. CORS is a rule for browsers only. It does not stop curl or any other program, so it never replaces a log in.",

    { heading: "npm audit" },
    "Your app also runs the code of every package you installed, and packages have bugs too. `npm audit` compares your packages with a public list of known security problems and prints a report. `npm audit fix` updates the packages that have a safe newer version.",
    { code: `npm audit
npm audit fix`, language: "terminal" },
    {
      table: [
        ["Risk", "Defence"],
        ["Bad or huge input", "Check type, size and range on the server"],
        ["SQL injection", "`?` placeholders, always"],
        ["Password guessing, flooding", "A rate limit"],
        ["Attacks through the browser", "Security headers from `helmet`"],
        ["Known bugs in packages", "`npm audit`, and updates"],
        ["Leaked secrets", "Environment variables, `.env` in `.gitignore`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Checking input only in the browser. The server must check again, every time.",
        "Thinking that CORS protects the API. It only tells browsers which websites may read the answers.",
        "Allowing every origin with `cors()` and no options, when only your own website needs the API.",
        "Ignoring the warnings of `npm audit` for months.",
      ],
    },
    { note: "This lesson is a start, not the whole subject. Real apps also need HTTPS, safe log in, backups and regular updates. When you want to go deeper, search for the OWASP Top Ten, a well known list of the most common web security risks." },
  ],
  quiz: [
    ask("Why is a check in the browser form not enough?", ["Browsers are slow", "A request can be sent without the form, for example with curl", "Forms cannot check numbers"], 1, "Only checks on the server see every request."),
    ask("What protects a query against SQL injection?", ["`?` placeholders", "A longer table name", "Writing the SQL in capital letters"], 0, "With placeholders, a value is never read as SQL."),
    ask("What does a rate limit do?", ["It makes responses smaller", "It hides the server from search engines", "It allows each client only a fixed number of requests in a period"], 2, "Clients over the limit get status `429`."),
    ask("Which statement about CORS is true?", ["It stops every request from other programs", "It is a rule that only browsers follow", "It hashes passwords"], 1, "curl and other programs do not apply CORS, so it is not a replacement for a log in."),
  ],
};

export default lesson;
