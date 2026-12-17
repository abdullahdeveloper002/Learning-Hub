import { ask } from "@/content/ask";

const lesson = {
  id: "insert",
  title: "INSERT",
  minutes: 5,
  body: [
    { definition: "`INSERT INTO` adds new rows to a table." },
    { syntax: "INSERT INTO table (column1, column2)\nVALUES (value1, value2);" },
    "The first value goes into the first column, the second into the second, and so on.",
    {
      code: `INSERT INTO students (name, city, age)
VALUES ('Ali Hassan', 'Quetta', 23);

SELECT * FROM students WHERE id > 7;`,
      output: `1 row added.

id  name        city    age  email
--  ----------  ------  ---  -----
8   Mei Chen    London  21   NULL
9   Ali Hassan  Quetta  23   NULL`,
    },
    "We gave no `id` and no `email`. The database made the next id by itself, and the email is `NULL`.",

    { heading: "Many rows at once" },
    {
      code: `INSERT INTO courses (title, teacher, price, hours)
VALUES
  ('Testing', 'Ms Lena', 30, 7),
  ('Security', 'Mr Daniel', 65, 18);

SELECT id, title FROM courses WHERE id > 4;`,
      output: `2 rows added.

id  title
--  --------
5   Team Git
6   Testing
7   Security`,
    },

    { heading: "Copy from a query" },
    "A `SELECT` can take the place of `VALUES`. This puts every student from Lahore into course 5.",
    {
      code: `INSERT INTO enrollments (student_id, course_id, enrolled_on)
SELECT id, 5, '2026-04-01' FROM students WHERE city = 'Lahore';

SELECT * FROM enrollments WHERE course_id = 5;`,
      output: `2 rows added.

id  student_id  course_id  score  enrolled_on
--  ----------  ---------  -----  -----------
11  1           5          NULL   2026-04-01
12  3           5          NULL   2026-04-01`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the list of columns. It works today, and breaks when someone adds a column.",
        "Forgetting quotes around text and dates.",
        "Using an id that is already taken. The error is `UNIQUE constraint failed`.",
      ],
    },
  ],
  code: `-- Add yourself to the school.
INSERT INTO students (name, city, age)
VALUES ('Your Name', 'Your City', 20);

SELECT name, city, age FROM students;`,
  quiz: [
    ask("What does `INSERT` do?", ["Changes a row", "Adds a row", "Finds a row"], 1, "To change a row you use `UPDATE`."),
    ask("You leave a column out. What does it get?", ["`NULL` or its default value", "The value above it", "Zero"], 0, "If the column is `NOT NULL` with no default, you get an error."),
    ask("How do you add three rows in one statement?", ["Three `INTO` words", "`INSERT 3`", "Three groups in brackets after `VALUES`"], 2, "Put a comma between the groups."),
  ],
};

export default lesson;
