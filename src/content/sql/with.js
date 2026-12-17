import { ask } from "@/content/ask";

const lesson = {
  id: "with",
  title: "WITH: name a query",
  minutes: 6,
  body: [
    { definition: "`WITH` gives a query a name, so the next query can use it like a table. It is also called a CTE, short for common table expression." },
    { syntax: "WITH name AS (\n  SELECT ...\n)\nSELECT ... FROM name;" },
    "It does the same job as a subquery, but you read it from top to bottom: first this, then that.",
    {
      code: `WITH averages AS (
  SELECT student_id, AVG(score) AS average
  FROM enrollments
  GROUP BY student_id
)
SELECT s.name, a.average
FROM averages AS a
JOIN students AS s ON s.id = a.student_id
WHERE a.average >= 80
ORDER BY a.average DESC;`,
      output: `name               average
-----------------  -------
Noor Fatima        95.0
Muhammad Abdullah  90.0
Mei Chen           84.0`,
    },

    { heading: "More than one step" },
    "Put a comma between the steps. A later step can use an earlier one.",
    {
      code: `WITH sizes AS (
  SELECT course_id, COUNT(*) AS students
  FROM enrollments
  GROUP BY course_id
),
biggest AS (
  SELECT MAX(students) AS students FROM sizes
)
SELECT c.title, sizes.students
FROM sizes
JOIN biggest ON sizes.students = biggest.students
JOIN courses AS c ON c.id = sizes.course_id;`,
      output: `title       students
----------  --------
Web Basics  4`,
    },

    { heading: "Subquery or WITH?" },
    {
      compare: [
        { title: "Subquery", lines: ["Good for one small step", "Read from the inside out"] },
        { title: "WITH", lines: ["Good for two or more steps", "Read from top to bottom", "One name can be used many times"] },
      ],
    },
    { note: "The name lives only until the semicolon. To keep a query for later, save it with `CREATE VIEW name AS SELECT ...`." },
  ],
  code: `-- Money earned by each course, then only the big ones.
WITH income AS (
  SELECT c.title, c.price * COUNT(e.id) AS total
  FROM courses AS c
  JOIN enrollments AS e ON e.course_id = c.id
  GROUP BY c.id, c.title, c.price
)
SELECT title, total
FROM income
WHERE total > 160
ORDER BY total DESC;`,
  quiz: [
    ask("What does `WITH` do?", ["Joins two tables", "Gives a query a name", "Makes a new table on disk"], 1, "You use the name like a table."),
    ask("How long does the name last?", ["For that one statement", "For ever", "One day"], 0, "After the semicolon it is gone."),
    ask("What goes between two steps in `WITH`?", ["A semicolon", "The word `AND`", "A comma"], 2, "`WITH a AS (...), b AS (...)`."),
  ],
};

export default lesson;
