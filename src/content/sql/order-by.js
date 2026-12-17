import { ask } from "@/content/ask";

const lesson = {
  id: "order-by",
  title: "ORDER BY",
  minutes: 5,
  body: [
    { definition: "`ORDER BY` sorts the rows of the result." },
    { syntax: "SELECT columns\nFROM table\nORDER BY column ASC;" },
    "`ASC` goes up, from small to big and from A to Z. It is the default, so you can leave it out. `DESC` goes down.",
    {
      code: `SELECT title, price
FROM courses
ORDER BY price;`,
      output: `title                 price
--------------------  -----
Team Git              25
Design Principles     35
Web Basics            40
Databases             55
Python for Beginners  60`,
    },
    {
      code: `SELECT name, age
FROM students
ORDER BY age DESC
LIMIT 3;`,
      output: `name         age
-----------  ---
Tom Baker    25
Sara Khan    22
Bilal Ahmed  22`,
    },

    { heading: "Sort by two columns" },
    "The second column decides only when the first one is equal. Here cities go from A to Z, and inside a city the oldest student comes first.",
    {
      code: `SELECT city, name, age
FROM students
ORDER BY city, age DESC;`,
      output: `city       name               age
---------  -----------------  ---
Islamabad  Noor Fatima        20
Karachi    Sara Khan          22
Karachi    Bilal Ahmed        22
Lahore     Muhammad Abdullah  19
Lahore     Omar Ali           17
London     Tom Baker          25
London     Mei Chen           21
Multan     Hina Raza          18`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting an order without asking for one. If you leave out `ORDER BY`, the database may return rows in any order.",
        "Thinking `DESC` covers every column. It belongs only to the column before it.",
        "Putting `ORDER BY` before `WHERE`. It comes near the end.",
      ],
    },
  ],
  code: `-- Best scores first.
SELECT student_id, course_id, score
FROM enrollments
WHERE score IS NOT NULL
ORDER BY score DESC;`,
  quiz: [
    ask("Which word sorts from big to small?", ["`ASC`", "`DESC`", "`DOWN`"], 1, "`DESC` is short for descending."),
    ask("In `ORDER BY city, age`, when is `age` used?", ["When two cities are the same", "Always first", "Never"], 0, "It breaks ties in the first column."),
    ask("What order do rows have without `ORDER BY`?", ["By id", "A to Z", "No promised order"], 2, "Ask for an order if you need one."),
  ],
};

export default lesson;
