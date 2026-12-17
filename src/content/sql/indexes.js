import { ask } from "@/content/ask";

const lesson = {
  id: "indexes",
  title: "Indexes",
  minutes: 6,
  body: [
    { definition: "An index helps the database find rows fast, like the index at the back of a book." },
    { syntax: "CREATE INDEX name ON table (column);" },
    "Without an index, the database reads every row to find the ones you want. With one, it jumps almost straight to them.",
    { bars: [["No index", 1000000], ["With index", 20]], unit: " steps", caption: "Finding one row in a million, as a rough count." },

    { heading: "See the difference" },
    "`EXPLAIN QUERY PLAN` shows how SQLite will look for the rows. `SCAN` means it reads the whole table. `SEARCH` means it uses an index.",
    {
      code: `EXPLAIN QUERY PLAN SELECT * FROM students WHERE city = 'Lahore';

CREATE INDEX students_city ON students (city);

EXPLAIN QUERY PLAN SELECT * FROM students WHERE city = 'Lahore';`,
      output: `id  parent  notused  detail
--  ------  -------  -------------
2   0       216      SCAN students

CREATE done.

id  parent  notused  detail
--  ------  -------  --------------------------------------------------
3   0       62       SEARCH students USING INDEX students_city (city=?)`,
    },

    { heading: "When to add one" },
    {
      list: [
        "On columns you often use in `WHERE`, `JOIN` or `ORDER BY`.",
        "On foreign keys. Most databases do not add these by themselves.",
        "Not on primary keys or `UNIQUE` columns. They already have one.",
      ],
    },

    { heading: "The cost" },
    "An index takes space, and every `INSERT`, `UPDATE` and `DELETE` has to keep it correct. So do not put one on every column.",

    { heading: "Common mistakes" },
    {
      list: [
        "Adding indexes before anything is slow. Measure first.",
        "Hiding the column in a function. `WHERE UPPER(city) = 'LAHORE'` cannot use the index on `city`.",
        "Expecting help with `LIKE '%text'`. An index works from the start of the value.",
      ],
    },
  ],
  code: `-- An index on two columns helps when you filter by both.
CREATE INDEX enrollments_course_score ON enrollments (course_id, score);

EXPLAIN QUERY PLAN
SELECT student_id FROM enrollments
WHERE course_id = 1 AND score > 80;`,
  quiz: [
    ask("What is an index for?", ["Saving space", "Finding rows faster", "Hiding columns"], 1, "The database does not have to read every row."),
    ask("What gets slower with many indexes?", ["Adding and changing rows", "Reading one row", "Logging in"], 0, "Each index must be kept up to date."),
    ask("What does `SCAN` mean in a query plan?", ["An index is used", "The query is wrong", "The whole table is read"], 2, "`SEARCH` is the one that uses an index."),
  ],
};

export default lesson;
