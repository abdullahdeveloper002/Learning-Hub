import { ask } from "@/content/ask";

const lesson = {
  id: "syntax",
  title: "How to write SQL",
  minutes: 5,
  body: [
    { definition: "An SQL statement is one complete instruction. It is made of clauses, and it ends with a semicolon." },
    { syntax: "SELECT columns\nFROM table\nWHERE condition\nORDER BY column;" },
    {
      table: [
        ["Part", "What it means"],
        ["`SELECT`", "Which columns to show"],
        ["`FROM`", "Which table they are in"],
        ["`WHERE`", "Which rows to keep. You can leave it out"],
        ["`ORDER BY`", "How to sort the rows. You can leave it out"],
        ["`;`", "The end of the statement"],
      ],
    },
    "The order of the clauses is fixed. `WHERE` can never come before `FROM`.",

    { heading: "Capitals and lines" },
    "SQL does not care about capitals in its own words: `select` and `SELECT` are the same. Most people write them in capitals so they stand out from table names. New lines are also free, so use them to make a query easy to read.",
    { code: `select name from students where age > 21;`, output: `name
-----------
Sara Khan
Tom Baker
Bilal Ahmed` },

    { heading: "Text needs single quotes" },
    "Put text between single quotes. Numbers have no quotes. To write a quote inside text, type it twice.",
    { code: `SELECT 'It''s a school' AS message, 5 + 3 AS total;`, output: `message        total
-------------  -----
It's a school  8` },

    { heading: "Comments" },
    "A comment is a note for people. The database skips it.",
    {
      code: `-- one line
/* more
   than one line */
SELECT title FROM courses WHERE id = 3;`,
      output: `title
---------
Databases`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using double quotes for text. In SQL they are for names of tables and columns.",
        "Leaving a comma after the last column: `SELECT name, FROM students`.",
        "Forgetting the `;` between two statements.",
      ],
    },
  ],
  code: `-- Two statements, so two results.
SELECT name FROM students WHERE city = 'London';

SELECT title FROM courses WHERE hours > 10;`,
  quiz: [
    ask("Which one is correct text in SQL?", ["`\"Lahore\"`", "`'Lahore'`", "`(Lahore)`"], 1, "Text goes between single quotes."),
    ask("What ends a statement?", ["A semicolon", "A full stop", "A bracket"], 0, "The `;` shows where one statement stops."),
    ask("Which order is right?", ["`FROM`, `SELECT`, `WHERE`", "`WHERE`, `FROM`, `SELECT`", "`SELECT`, `FROM`, `WHERE`"], 2, "The clauses always come in this order."),
  ],
};

export default lesson;
