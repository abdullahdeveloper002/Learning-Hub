import { ask } from "@/content/ask";

const lesson = {
  id: "window-functions",
  title: "Window functions",
  minutes: 7,
  body: [
    { definition: "A window function works out a value from many rows, but keeps every row in the result." },
    "`GROUP BY` squeezes a group into one row. A window function leaves the rows alone and adds a column beside them.",
    { syntax: "function() OVER (\n  PARTITION BY column\n  ORDER BY column\n)" },
    {
      table: [
        ["Part", "What it means"],
        ["`OVER`", "Makes it a window function"],
        ["`PARTITION BY`", "Starts again for each group. You can leave it out"],
        ["`ORDER BY`", "The order inside the group"],
      ],
    },

    { heading: "Give ranks" },
    {
      code: `SELECT name, age, RANK() OVER (ORDER BY age DESC) AS place
FROM students
ORDER BY place, name
LIMIT 5;`,
      output: `name         age  place
-----------  ---  -----
Tom Baker    25   1
Bilal Ahmed  22   2
Sara Khan    22   2
Mei Chen     21   4
Noor Fatima  20   5`,
    },
    "Two students are 22, so both are second and the next one is fourth. `ROW_NUMBER()` would give 2 and 3, and `DENSE_RANK()` would not skip a number.",

    { heading: "Rank inside each group" },
    {
      code: `SELECT course_id, student_id, score,
  RANK() OVER (PARTITION BY course_id ORDER BY score DESC) AS place
FROM enrollments
WHERE course_id IN (1, 3);`,
      output: `course_id  student_id  score  place
---------  ----------  -----  -----
1          1           92     1
1          8           84     2
1          2           75     3
1          3           64     4
3          4           95     1
3          1           88     2
3          7           70     3`,
    },

    { heading: "Running total" },
    "`SUM` with `OVER` adds up as it goes down the rows.",
    {
      code: `SELECT title, hours, SUM(hours) OVER (ORDER BY id) AS hours_so_far
FROM courses;`,
      output: `title                 hours  hours_so_far
--------------------  -----  ------------
Web Basics            12     12
Python for Beginners  20     32
Databases             15     47
Design Principles     8      55
Team Git              6      61`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using the new column in `WHERE`. It does not exist yet. Put the query in `WITH` first, then filter.",
        "Forgetting `PARTITION BY`, so the ranks run through all the groups together.",
      ],
    },
  ],
  code: `-- The best student of each course.
WITH ranked AS (
  SELECT course_id, student_id, score,
    RANK() OVER (PARTITION BY course_id ORDER BY score DESC) AS place
  FROM enrollments
)
SELECT c.title, s.name, r.score
FROM ranked AS r
JOIN students AS s ON s.id = r.student_id
JOIN courses AS c ON c.id = r.course_id
WHERE r.place = 1;`,
  quiz: [
    ask("What is different from `GROUP BY`?", ["It is always slower", "Every row stays in the result", "It only works with text"], 1, "It adds a column and keeps the rows."),
    ask("What does `PARTITION BY course_id` do?", ["Starts again for each course", "Deletes a course", "Sorts by course name"], 0, "Each course is a window of its own."),
    ask("Two rows share place 2. What does `RANK()` give the next row?", ["2", "3", "4"], 2, "`RANK` skips a number after a tie."),
  ],
};

export default lesson;
