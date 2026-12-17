import { ask } from "@/content/ask";

const lesson = {
  id: "limit",
  title: "LIMIT",
  minutes: 4,
  body: [
    { definition: "`LIMIT` sets the greatest number of rows you get back." },
    { syntax: "SELECT columns\nFROM table\nORDER BY column\nLIMIT count OFFSET skip;" },

    { heading: "Top three" },
    "Sort first, then take the first rows. This is how you make any top list.",
    {
      code: `SELECT title, price
FROM courses
ORDER BY price DESC
LIMIT 3;`,
      output: `title                 price
--------------------  -----
Python for Beginners  60
Databases             55
Web Basics            40`,
    },

    { heading: "Pages" },
    "`OFFSET` skips rows. With three students on a page, page two skips the first three.",
    {
      code: `SELECT id, name
FROM students
ORDER BY id
LIMIT 3 OFFSET 3;`,
      output: `id  name
--  -----------
4   Noor Fatima
5   Tom Baker
6   Hina Raza`,
    },
    { cells: ["1", "2", "3", "4", "5", "6", "7", "8"], mark: [3, 4, 5], braces: [[0, 2, "skipped"], [3, 5, "page 2"]], caption: "`LIMIT 3 OFFSET 3` skips ids 1 to 3 and shows 4 to 6." },

    { heading: "Other databases" },
    {
      table: [
        ["Database", "First three rows"],
        ["SQLite, MySQL, PostgreSQL", "`LIMIT 3` at the end"],
        ["SQL Server", "`SELECT TOP 3 ...`"],
        ["Oracle", "`FETCH FIRST 3 ROWS ONLY` at the end"],
      ],
    },
    { note: "Use `LIMIT` together with `ORDER BY`. Without an order, you cannot know which rows you will get." },
  ],
  code: `-- The two youngest students.
SELECT name, age
FROM students
ORDER BY age
LIMIT 2;`,
  quiz: [
    ask("What does `LIMIT 5` do?", ["Skips 5 rows", "Returns at most 5 rows", "Returns row number 5"], 1, "You may get fewer if the table is small."),
    ask("With 10 rows on a page, what is the `OFFSET` for page 3?", ["20", "30", "3"], 0, "Pages 1 and 2 have 20 rows to skip."),
    ask("What should you use with `LIMIT`?", ["`DISTINCT`", "`NULL`", "`ORDER BY`"], 2, "Then you know which rows come first."),
  ],
};

export default lesson;
