import { ask } from "@/content/ask";

const lesson = {
  id: "update",
  title: "UPDATE",
  minutes: 5,
  body: [
    { definition: "`UPDATE` changes values in rows that are already there." },
    { syntax: "UPDATE table\nSET column = value\nWHERE condition;" },
    {
      code: `UPDATE students
SET email = 'omar@example.com'
WHERE id = 3;

SELECT id, name, email FROM students WHERE id = 3;`,
      output: `1 row changed.

id  name      email
--  --------  ----------------
3   Omar Ali  omar@example.com`,
    },

    { heading: "Change two columns" },
    {
      code: `UPDATE courses
SET price = 45, hours = 14
WHERE title = 'Web Basics';

SELECT title, price, hours FROM courses WHERE id = 1;`,
      output: `1 row changed.

title       price  hours
----------  -----  -----
Web Basics  45     14`,
    },

    { heading: "Use the old value" },
    "The new value can be worked out from the old one. Here the courses of Mr Daniel get 5 more expensive.",
    {
      code: `UPDATE courses
SET price = price + 5
WHERE teacher = 'Mr Daniel';

SELECT title, price FROM courses WHERE teacher = 'Mr Daniel';`,
      output: `2 rows changed.

title                 price
--------------------  -----
Python for Beginners  65
Team Git              30`,
    },

    { heading: "Never forget WHERE" },
    "Without `WHERE`, every row changes. There is no undo button.",
    {
      code: `UPDATE students SET city = 'Lahore';

SELECT DISTINCT city FROM students;`,
      output: `8 rows changed.

city
------
Lahore`,
    },
    { note: "Write a `SELECT` with the same `WHERE` first. If it shows the right rows, change it into an `UPDATE`." },
  ],
  code: `-- Tom finished his course. Give him a score.
UPDATE enrollments
SET score = 79
WHERE student_id = 5 AND course_id = 2;

SELECT * FROM enrollments WHERE student_id = 5;`,
  quiz: [
    ask("What happens without `WHERE`?", ["Nothing changes", "Every row changes", "You get an error"], 1, "The change goes to the whole table."),
    ask("Which word comes before the new value?", ["`SET`", "`VALUES`", "`INTO`"], 0, "`SET column = value`."),
    ask("What is a safe habit?", ["Using capital letters", "Updating at night", "Running a `SELECT` with the same `WHERE` first"], 2, "You see which rows will change."),
  ],
};

export default lesson;
