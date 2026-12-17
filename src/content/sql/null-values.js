import { ask } from "@/content/ask";

const lesson = {
  id: "null-values",
  title: "NULL: missing values",
  minutes: 6,
  body: [
    { definition: "`NULL` means there is no value. It is not zero and it is not empty text. It means we do not know." },
    "Some students gave no email, and Tom has no score yet. Those places hold `NULL`.",

    { heading: "IS NULL" },
    "Nothing is ever equal to `NULL`, not even another `NULL`. So `=` does not work here. Use `IS NULL`.",
    {
      code: `SELECT name FROM students WHERE email = NULL;

SELECT name FROM students WHERE email IS NULL;`,
      output: `name
----
(no rows)

name
---------
Omar Ali
Hina Raza
Mei Chen`,
    },

    { heading: "IS NOT NULL" },
    {
      code: `SELECT name, email
FROM students
WHERE email IS NOT NULL;`,
      output: `name               email
-----------------  --------------------
Muhammad Abdullah  abdullah@example.com
Sara Khan          sara@example.com
Noor Fatima        noor@example.com
Tom Baker          tom@example.com
Bilal Ahmed        bilal@example.com`,
    },

    { heading: "Show something else" },
    "`COALESCE` gives back the first value that is not `NULL`. It is handy for showing a clear text in place of a gap.",
    {
      code: `SELECT name, COALESCE(email, 'no email yet') AS contact
FROM students
WHERE city IN ('Lahore', 'London');`,
      output: `name               contact
-----------------  --------------------
Muhammad Abdullah  abdullah@example.com
Omar Ali           no email yet
Tom Baker          tom@example.com
Mei Chen           no email yet`,
    },

    { heading: "NULL in sums" },
    "A sum with `NULL` gives `NULL`: if one part is unknown, so is the answer.",
    { code: `SELECT 10 + NULL AS total, NULL = NULL AS same;`, output: `total  same
-----  ----
NULL   NULL` },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `= NULL` or `<> NULL`. Both find nothing.",
        "Forgetting that `WHERE score < 60` also leaves out rows with no score.",
      ],
    },
  ],
  code: `-- Which enrollments have no score yet?
SELECT id, student_id, course_id
FROM enrollments
WHERE score IS NULL;`,
  quiz: [
    ask("What does `NULL` mean?", ["Zero", "No known value", "An empty space"], 1, "It marks a missing value."),
    ask("How do you find rows with no email?", ["`email IS NULL`", "`email = NULL`", "`email = ''`"], 0, "`=` never matches `NULL`."),
    ask("What is `5 + NULL`?", ["`5`", "`0`", "`NULL`"], 2, "An unknown part makes the answer unknown."),
  ],
};

export default lesson;
