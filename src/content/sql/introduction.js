import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to SQL",
  minutes: 5,
  body: [
    { definition: "SQL is the language you use to ask a database for data, and to add, change or remove it. The letters stand for Structured Query Language." },
    "A database is a program that keeps data safe and tidy, so many people can use it at once. When you log in, search a shop or open your messages, a program behind the screen is usually sending SQL to a database.",
    { sequence: { actors: ["App", "Database"], steps: [["App", "Database", "SELECT name FROM students"], ["Database", "App", "8 names", "reply"]] }, caption: "The app asks a question in SQL. The database sends back rows." },

    { heading: "Your first query" },
    "A question written in SQL is called a query. It reads almost like English: take these columns, from this table.",
    {
      code: `SELECT title, price
FROM courses;`,
      output: `title                 price
--------------------  -----
Web Basics            40
Python for Beginners  60
Databases             55
Design Principles     35
Team Git              25`,
    },
    "You say what you want, not how to find it. The database works out the steps by itself.",

    { heading: "What SQL can do" },
    {
      table: [
        ["Job", "Command"],
        ["Read data", "`SELECT`"],
        ["Add new rows", "`INSERT`"],
        ["Change rows", "`UPDATE`"],
        ["Remove rows", "`DELETE`"],
        ["Make a table", "`CREATE TABLE`"],
      ],
    },

    { heading: "One language, many databases" },
    "SQLite, PostgreSQL, MySQL and SQL Server all speak SQL. The main commands are the same everywhere, with small differences in the details. This course uses SQLite, which runs right here in your browser.",
    { note: "Every lesson has a practice database about a small school. Each time you press Run you get a fresh copy, so you can delete anything without worry." },
  ],
  code: `-- Press Run, then change the query.
-- Try: SELECT name, city FROM students;
SELECT title, teacher, price
FROM courses;`,
  quiz: [
    ask("What is SQL used for?", ["Styling web pages", "Working with data in a database", "Drawing pictures"], 1, "SQL reads and changes the data a database keeps."),
    ask("What is a query?", ["A question written in SQL", "A broken table", "A kind of password"], 0, "You ask, and the database answers with rows."),
    ask("Which command reads data?", ["`INSERT`", "`DELETE`", "`SELECT`"], 2, "`SELECT` only reads. It never changes anything."),
  ],
};

export default lesson;
