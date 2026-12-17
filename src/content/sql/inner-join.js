import { ask } from "@/content/ask";

const lesson = {
  id: "inner-join",
  title: "INNER JOIN",
  minutes: 8,
  body: [
    { definition: "A join puts rows from two tables side by side. `INNER JOIN` keeps only the rows that have a match in both." },
    { syntax: "SELECT columns\nFROM table1\nJOIN table2 ON table1.column = table2.column;" },
    "The `enrollments` table holds only numbers. To see a name in place of `student_id`, join it to `students`. `ON` says which columns must be equal.",
    {
      code: `SELECT enrollments.id, students.name, enrollments.score
FROM enrollments
JOIN students ON enrollments.student_id = students.id
LIMIT 4;`,
      output: `id  name               score
--  -----------------  -----
1   Muhammad Abdullah  92
2   Muhammad Abdullah  88
3   Sara Khan          75
4   Sara Khan          81`,
    },
    "`JOIN` alone means `INNER JOIN`.",

    { heading: "How rows find each other" },
    "Take enrollment 3. Its `student_id` is 2, so the database looks for the student with id 2, finds Sara Khan, and puts the two rows side by side.",
    "Hina Raza has no enrollment, so there is nothing to match. An inner join leaves that row out.",

    { heading: "Three tables" },
    "Add one more `JOIN` to show the course too. Short table names keep it tidy.",
    {
      code: `SELECT s.name, c.title, e.score
FROM enrollments AS e
JOIN students AS s ON e.student_id = s.id
JOIN courses AS c ON e.course_id = c.id
WHERE e.score >= 80
ORDER BY e.score DESC;`,
      output: `name               title                 score
-----------------  --------------------  -----
Noor Fatima        Databases             95
Muhammad Abdullah  Web Basics            92
Muhammad Abdullah  Databases             88
Mei Chen           Web Basics            84
Sara Khan          Python for Beginners  81`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `ON`. Every row is then joined to every other row, which can give thousands of wrong rows.",
        "Writing only `id` when both tables have an `id`. The error is `ambiguous column name`. Write `s.id`.",
        "Joining the wrong columns, such as `e.id = s.id`. The query runs, but the answer is wrong.",
      ],
    },
  ],
  code: `-- Who takes which course? Add e.enrolled_on to the list.
SELECT s.name, c.title
FROM enrollments AS e
JOIN students AS s ON e.student_id = s.id
JOIN courses AS c ON e.course_id = c.id
ORDER BY s.name;`,
  quiz: [
    ask("Which rows does an inner join keep?", ["All rows of the first table", "Rows with a match in both tables", "Rows without a match"], 1, "No match means no row."),
    ask("What does `ON` do?", ["Says how the rows match", "Starts the query", "Sorts the result"], 0, "It usually compares a foreign key with a primary key."),
    ask("Why write `s.id` and not `id`?", ["It is faster", "It looks nicer", "More than one table has an `id`"], 2, "The database must know which one you mean."),
  ],
};

export default lesson;
