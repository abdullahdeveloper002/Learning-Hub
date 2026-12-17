import { ask } from "@/content/ask";

const lesson = {
  id: "create-table",
  title: "CREATE TABLE",
  minutes: 7,
  body: [
    { definition: "`CREATE TABLE` makes a new, empty table. You give each column a name and a type." },
    { syntax: "CREATE TABLE name (\n  column1 TYPE,\n  column2 TYPE\n);" },
    {
      code: `CREATE TABLE books (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  pages INTEGER
);

INSERT INTO books (title, pages) VALUES ('Learn Tables', 120), ('Fast Queries', 240);

SELECT * FROM books;`,
      output: `CREATE done.

2 rows added.

id  title         pages
--  ------------  -----
1   Learn Tables  120
2   Fast Queries  240`,
    },

    { heading: "Types" },
    {
      table: [
        ["Kind of value", "SQLite", "PostgreSQL and MySQL"],
        ["Whole number", "`INTEGER`", "`INTEGER`, `BIGINT`"],
        ["Number with decimals", "`REAL`", "`DECIMAL(10, 2)` for money"],
        ["Text", "`TEXT`", "`VARCHAR(100)`, `TEXT`"],
        ["Date", "`TEXT`, as `2026-01-31`", "`DATE`, `TIMESTAMP`"],
        ["True or false", "`INTEGER`, 0 or 1", "`BOOLEAN`"],
      ],
    },

    { heading: "Change a table" },
    "`ALTER TABLE` changes a table that already has data. Old rows get `NULL` or the default in the new column.",
    {
      code: `ALTER TABLE courses ADD COLUMN level TEXT DEFAULT 'beginner';
ALTER TABLE courses RENAME COLUMN hours TO total_hours;

SELECT title, total_hours, level FROM courses LIMIT 2;`,
      output: `ALTER done.

ALTER done.

title                 total_hours  level
--------------------  -----------  --------
Web Basics            12           beginner
Python for Beginners  20           beginner`,
    },

    { heading: "Remove a table" },
    "`DROP TABLE` removes the table and everything in it. `IF EXISTS` stops the error when there is no such table.",
    { code: `DROP TABLE IF EXISTS old_books;`, output: `DROP done.` },

    { heading: "Good names" },
    {
      list: [
        "Use small letters and underscores: `enrolled_on`, not `Enrolled On`.",
        "Pick plural names for tables, or singular ones, and stay with your choice.",
        "Keep away from SQL words such as `order` and `group`.",
      ],
    },
  ],
  code: `-- Make your own table, then fill it.
CREATE TABLE movies (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  year INTEGER,
  stars INTEGER
);

INSERT INTO movies (title, year, stars)
VALUES ('My First Film', 2025, 4), ('The Sequel', 2026, 3);

SELECT * FROM movies ORDER BY stars DESC;`,
  quiz: [
    ask("What does each column need?", ["A colour", "A name and a type", "A row"], 1, "Rules such as `NOT NULL` can come after the type."),
    ask("Which command adds a column to a table that exists?", ["`ALTER TABLE`", "`CREATE TABLE`", "`INSERT INTO`"], 0, "`ALTER TABLE name ADD COLUMN ...`."),
    ask("What does `DROP TABLE` remove?", ["Only the rows", "One column", "The table and its data"], 2, "Nothing is left of it."),
  ],
};

export default lesson;
