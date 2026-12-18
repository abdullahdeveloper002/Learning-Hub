import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "SQL interview questions",
  minutes: 10,
  body: [
    "These are questions about SQL that junior developers are often asked. Cover the answer, say your own answer out loud, then compare. The queries on this page run on the practice database, so paste them into the editor and change them.",

    { heading: "Basics" },
    {
      qa: [
        ["What is SQL?", "SQL is the language for working with a database that keeps its data in tables. You use it to read data and to add, change or remove it."],
        ["What is a primary key?", "A column whose value names one row and no other, such as `id`. It cannot repeat and it cannot be `NULL`."],
        ["What is a foreign key?", "A column that holds the primary key of a row in another table. In `enrollments`, `student_id` points to a row in `students`. The database can refuse a value that points to nothing."],
        ["What is the difference between a primary key and a `UNIQUE` column?", "Both stop repeats. A table has only one primary key, and it can never be `NULL`. A table can have many `UNIQUE` columns, and in most databases they may hold `NULL`."],
        ["What is the difference between `DELETE`, `TRUNCATE` and `DROP`?", "`DELETE` removes rows, and with `WHERE` only some of them. `TRUNCATE` empties a whole table quickly, but SQLite does not have it. `DROP TABLE` removes the table itself, with all its rows."],
      ],
    },

    { heading: "Reading and filtering" },
    {
      qa: [
        ["In which order do you write the clauses of a query?", "`SELECT`, `FROM`, `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`. The database starts its work at `FROM` and `WHERE`, not at `SELECT`. That is why a column alias does not work in `WHERE` in most databases."],
        ["What does `DISTINCT` do?", "It removes repeated rows from the result. `SELECT DISTINCT city FROM students` shows each city once."],
        ["What does `NULL` mean, and how do you test for it?", "`NULL` means there is no value. It is not zero and not empty text. Test with `IS NULL` or `IS NOT NULL`, because `= NULL` never matches."],
        ["How do you find names that start with M?", "`WHERE name LIKE 'M%'`. In a pattern, `%` stands for any number of characters and `_` stands for exactly one."],
        ["How do you get the three most expensive courses?", "Sort, then cut: `ORDER BY price DESC LIMIT 3`. SQL Server writes `SELECT TOP 3` in place of `LIMIT`."],
      ],
    },

    { heading: "Counting and grouping" },
    {
      qa: [
        ["What is an aggregate function?", "A function that takes many rows and gives back one value. The common ones are `COUNT`, `SUM`, `AVG`, `MIN` and `MAX`."],
        ["What is the difference between `COUNT(*)` and `COUNT(column)`?", "`COUNT(*)` counts rows. `COUNT(column)` counts only the rows where that column is not `NULL`."],
        ["What does `GROUP BY` do?", "It puts rows with the same value together and gives one result row for each group. With `COUNT(*)` you get the number of rows in each group."],
        ["What is the difference between `WHERE` and `HAVING`?", "`WHERE` filters rows before they are grouped. `HAVING` filters the groups after `GROUP BY`, so it can use aggregates such as `COUNT(*) > 1`."],
        ["How do you find values that appear more than once?", "Group by that column and keep the groups with a count above 1. This is the usual way to find duplicates."],
      ],
    },
    {
      code: `SELECT city, COUNT(*) AS students
FROM students
GROUP BY city
HAVING COUNT(*) > 1;`,
      output: `city     students
-------  --------
Karachi  2
Lahore   2
London   2`,
    },

    { heading: "Joins and subqueries" },
    {
      qa: [
        ["What is a join?", "A join puts rows from two tables side by side, matched by a condition. Most often the foreign key of one table equals the primary key of the other."],
        ["What is the difference between `INNER JOIN` and `LEFT JOIN`?", "`INNER JOIN` keeps only the rows that have a match in both tables. `LEFT JOIN` keeps every row of the first table. Where there is no match, the columns of the second table are `NULL`."],
        ["What is the difference between `UNION` and `UNION ALL`?", "Both put the rows of two queries in one list. `UNION` removes repeated rows. `UNION ALL` keeps them and is faster."],
        ["How do you find the students who are not in any course?", "Use `LEFT JOIN`, then keep the rows where the second table gave `NULL`. `NOT EXISTS` with a subquery works too."],
      ],
    },
    {
      code: `SELECT s.name
FROM students AS s
LEFT JOIN enrollments AS e ON e.student_id = s.id
WHERE e.id IS NULL;`,
      output: `name
---------
Hina Raza`,
    },
    {
      qa: [
        ["What is a subquery?", "A query inside another query, written in brackets. The inner query runs and the outer query uses its answer."],
        ["How do you find the second highest price?", "Ask for the highest price that is below the highest price. Another way is `ORDER BY price DESC LIMIT 1 OFFSET 1`, but that gives the top price again when two courses share it."],
      ],
    },
    {
      code: `SELECT MAX(price) AS second_highest
FROM courses
WHERE price < (SELECT MAX(price) FROM courses);`,
      output: `second_highest
--------------
55`,
    },

    { heading: "Design and safety" },
    {
      qa: [
        ["What is normalization?", "Storing each fact only once, in the table where it belongs, and linking tables with keys. The practice database does this: a student's name is in `students` only, and `enrollments` holds the student's `id`. A change is then made in one place."],
        ["What is a constraint?", "A rule on a column that the database enforces. Examples are `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK` and a foreign key with `REFERENCES`. A row that breaks the rule is refused."],
        ["What is an index, and what does it cost?", "An index lets the database find rows without reading the whole table, like the index of a book. It takes space, and every `INSERT`, `UPDATE` and `DELETE` has to keep it correct. Add one to columns you often search or join on."],
        ["What is a transaction?", "A group of statements that count as one unit. After `BEGIN`, either `COMMIT` saves them all or `ROLLBACK` undoes them all. Moving money between two accounts is the usual example."],
        ["What is SQL injection, and how do you stop it?", "An attack where text typed by a user becomes part of your SQL and runs. Stop it by never joining user text into the query. Send the values apart from the SQL, with placeholders."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Before you write a query, say which tables you need and how they are linked.",
        "Build the query one clause at a time: `FROM` first, then `WHERE`, then the rest.",
        "Ask about `NULL` and repeats. Can the column be empty? Can two rows have the same value?",
        "Say which database you have used. Small things, such as `LIMIT` and date functions, differ between them.",
        "Check your result with a count. Does the number of rows make sense?",
      ],
    },
  ],
  code: `-- Task: show each course with its number of students, most first.
-- Try: change COUNT(e.id) to AVG(e.score), or LEFT JOIN to JOIN.
SELECT c.title, COUNT(e.id) AS students
FROM courses AS c
LEFT JOIN enrollments AS e ON e.course_id = c.id
GROUP BY c.title
ORDER BY students DESC, c.title;`,
  quiz: [
    ask("Which clause filters groups after `GROUP BY`?", ["`WHERE`", "`ORDER BY`", "`HAVING`"], 2, "`WHERE` filters rows before they are grouped."),
    ask("Which join keeps every row of the first table?", ["`LEFT JOIN`", "`INNER JOIN`", "`CROSS JOIN`"], 0, "Rows with no match get `NULL` in the columns of the second table."),
    ask("Which condition finds students with no email?", ["`email = NULL`", "`email IS NULL`", "`email = ''`"], 1, "`= NULL` never matches. Use `IS NULL`."),
  ],
};

export default lesson;
