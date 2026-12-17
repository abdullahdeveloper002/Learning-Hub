import { ask } from "@/content/ask";

const lesson = {
  id: "left-join",
  title: "LEFT JOIN",
  minutes: 6,
  body: [
    { definition: "`LEFT JOIN` keeps every row of the first table. If there is no match in the second table, its columns are `NULL`." },
    { syntax: "SELECT columns\nFROM table1\nLEFT JOIN table2 ON table1.column = table2.column;" },
    "Design Principles and Team Git have no students. An inner join would hide them. A left join shows them.",
    {
      code: `SELECT c.title, e.student_id
FROM courses AS c
LEFT JOIN enrollments AS e ON e.course_id = c.id
WHERE c.id >= 3;`,
      output: `title              student_id
-----------------  ----------
Databases          1
Databases          4
Databases          7
Design Principles  NULL
Team Git           NULL`,
    },

    { heading: "Find what is missing" },
    "Keep only the rows where the second table gave nothing. This answers questions like: which students take no course?",
    {
      code: `SELECT s.name
FROM students AS s
LEFT JOIN enrollments AS e ON e.student_id = s.id
WHERE e.id IS NULL;`,
      output: `name
---------
Hina Raza`,
    },

    { heading: "Count with zero" },
    "Count a column of the second table, not `*`. A row without a match would count as 1 with `COUNT(*)`.",
    {
      code: `SELECT c.title, COUNT(e.id) AS students
FROM courses AS c
LEFT JOIN enrollments AS e ON e.course_id = c.id
GROUP BY c.id, c.title
ORDER BY students DESC, c.title;`,
      output: `title                 students
--------------------  --------
Web Basics            4
Databases             3
Python for Beginners  3
Design Principles     0
Team Git              0`,
    },

    { heading: "All the joins" },
    {
      table: [
        ["Join", "Keeps"],
        ["`JOIN`", "Only matching rows"],
        ["`LEFT JOIN`", "All rows of the first table"],
        ["`RIGHT JOIN`", "All rows of the second table"],
        ["`FULL JOIN`", "All rows of both tables"],
        ["`CROSS JOIN`", "Every row with every other row"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Putting a condition on the second table in `WHERE`. `WHERE e.score > 50` drops the `NULL` rows, so the left join acts like an inner join. Put it in `ON`.",
        "Mixing up the sides. The table after `FROM` is the one that is kept whole.",
      ],
    },
  ],
  code: `-- Every student, with the number of courses they take.
SELECT s.name, COUNT(e.id) AS courses
FROM students AS s
LEFT JOIN enrollments AS e ON e.student_id = s.id
GROUP BY s.id, s.name
ORDER BY courses DESC, s.name;`,
  quiz: [
    ask("Which table is kept whole in `FROM a LEFT JOIN b`?", ["`b`", "`a`", "Both"], 1, "The first table is the left one."),
    ask("What is in the columns of `b` when there is no match?", ["`NULL`", "`0`", "The last value"], 0, "There is nothing to show."),
    ask("How do you find courses without students?", ["`JOIN` and `LIMIT 0`", "`ORDER BY` students", "`LEFT JOIN` and `WHERE e.id IS NULL`"], 2, "Keep the rows that found no match."),
  ],
};

export default lesson;
