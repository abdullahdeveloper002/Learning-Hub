import { ask } from "@/content/ask";

const lesson = {
  id: "databases",
  title: "Working with a database",
  minutes: 10,
  body: [
    { definition: "A database is a program that keeps data on disk in an ordered way, so the data stays after a restart and can be searched fast. Node has one built in: the `node:sqlite` module, which stores a whole SQLite database in one file." },
    "The REST API from the earlier lesson forgot every student when it stopped, because an array lives in memory. A database fixes that. You talk to it in SQL, the language taught in the SQL course on this site. This lesson shows only how to send SQL from Node. Go to that course for `SELECT`, `INSERT` and the rest.",
    {
      flow: [["DatabaseSync", "open the file"], ["prepare", "SQL with ? marks"], ["run, get, all", "give the values"]],
      caption: "Three steps: open the database, prepare a statement, run it with values.",
    },

    { heading: "Syntax" },
    { syntax: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("file.db");
const statement = db.prepare("SQL with ? marks");

statement.run(value, ...)
statement.get(value, ...)
statement.all(value, ...)` },
    {
      table: [
        ["Part", "What it does"],
        ["`new DatabaseSync(file)`", "Opens the database file, and creates it when it does not exist"],
        ["`db.exec(sql)`", "Runs SQL that needs no values, such as `CREATE TABLE`"],
        ["`db.prepare(sql)`", "Gets a statement ready. Each `?` is a place for a value"],
        ["`.run(...)`", "For `INSERT`, `UPDATE` and `DELETE`. Tells you how many rows changed"],
        ["`.get(...)`", "Gives the first row as an object, or `undefined`"],
        ["`.all(...)`", "Gives every row, as an array of objects"],
        ["`db.close()`", "Closes the file"],
      ],
    },

    { heading: "Creating a table and adding rows" },
    "Save this as `setup.js` and run it once with `node setup.js`. A file named `school.db` appears in the folder.",
    {
      code: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("school.db");

db.exec(\`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL
  )
\`);

const insert = db.prepare("INSERT INTO students (name, city) VALUES (?, ?)");

insert.run("Sara Khan", "Karachi");
insert.run("Omar Ali", "Lahore");
const result = insert.run("Ayesha Malik", "Lahore");

console.log(result.changes);
console.log(result.lastInsertRowid);

db.close();`,
      output: `1
3`,
    },
    "The values you pass to `run` fill the `?` marks from left to right. `changes` is the number of rows the statement changed. `lastInsertRowid` is the id that SQLite gave to the new row.",

    { heading: "Reading and changing rows" },
    {
      code: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("school.db");

const student = db.prepare("SELECT * FROM students WHERE id = ?").get(2);
console.log(student.name, student.city);

const missing = db.prepare("SELECT * FROM students WHERE id = ?").get(99);
console.log(missing);

const rows = db.prepare("SELECT name FROM students WHERE city = ?").all("Lahore");
console.log(rows.length);
console.log(JSON.stringify(rows));

db.close();`,
      output: `Omar Ali Lahore
undefined
2
[{"name":"Omar Ali"},{"name":"Ayesha Malik"}]`,
    },
    {
      code: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("school.db");

const update = db.prepare("UPDATE students SET city = ? WHERE id = ?");
console.log(update.run("Karachi", 2).changes);

const remove = db.prepare("DELETE FROM students WHERE id = ?");
console.log(remove.run(3).changes);
console.log(remove.run(99).changes);

db.close();`,
      output: `1
1
0`,
    },
    "The last line prints `0`: there is no student 99, so nothing was deleted. In an API, that is the moment to answer `404`.",

    { heading: "Always use the ? marks" },
    "Never build SQL by joining strings with values from a request. A value with a quote in it could change the meaning of your SQL. This attack is called SQL injection, and the lesson on security shows it. With `?` marks, the database receives the SQL and the values apart, so a value is always treated as data.",

    { heading: "In an Express route" },
    "Open the database once, at the top of the file. The routes then replace the array methods with statements. Stop this server and start it again, and the students are still there.",
    {
      code: `import express from "express";
import { DatabaseSync } from "node:sqlite";

const app = express();
app.use(express.json());

const db = new DatabaseSync("school.db");

app.get("/students", (req, res) => {
  res.json(db.prepare("SELECT * FROM students").all());
});

app.post("/students", (req, res) => {
  const { name, city } = req.body ?? {};
  if (typeof name !== "string" || typeof city !== "string" || !name || !city) {
    return res.status(400).json({ error: "name and city are required" });
  }
  const result = db.prepare("INSERT INTO students (name, city) VALUES (?, ?)").run(name, city);
  res.status(201).json({ id: result.lastInsertRowid, name, city });
});

app.listen(3000);`,
    },

    { heading: "Databases for bigger apps" },
    "SQLite is a good start: nothing to install, one file. The `Sync` in `DatabaseSync` means that each query makes the program wait until it is done, which is fine for a small file on the same computer. Bigger apps use a database server, a separate program that many apps can reach at once. You talk to it through a package from npm, with `await`.",
    {
      table: [
        ["Database", "Kind", "npm package"],
        ["PostgreSQL", "Tables and SQL", "`pg`"],
        ["MySQL", "Tables and SQL", "`mysql2`"],
        ["MongoDB", "Documents that look like JSON, no SQL", "`mongodb`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Joining a value into the SQL text with `+` or a template string. Use `?` marks every time.",
        "Leaving out `IF NOT EXISTS`. The second start of the program then stops with `table students already exists`.",
        "Using `get` and expecting a list. It gives only the first row. Use `all`.",
        "Committing the `.db` file to Git. It is data, not code. Add it to `.gitignore`.",
      ],
    },
    { note: "`node:sqlite` is a young module. Node.js 22 and 24 may print a warning that it is experimental. The examples work the same. When you print a row with `console.log`, Node may also show `[Object: null prototype]` in front of it. The row is still an object you can read as usual." },
  ],
  quiz: [
    ask("Which method gives every matching row as an array?", ["`.get()`", "`.run()`", "`.all()`"], 2, "`all` gives an array of row objects."),
    ask("What does `.get()` give when no row matches?", ["`undefined`", "An empty array", "An error"], 0, "There is no first row, so the result is `undefined`."),
    ask("Why do you write `?` in the SQL and pass the values to `run`?", ["It makes the SQL shorter", "The value is then always treated as data, never as SQL", "SQLite cannot read strings"], 1, "This is the protection against SQL injection."),
    ask("Which of these is a database that stores documents, not tables?", ["PostgreSQL", "MySQL", "MongoDB"], 2, "MongoDB stores documents that look like JSON."),
  ],
};

export default lesson;
