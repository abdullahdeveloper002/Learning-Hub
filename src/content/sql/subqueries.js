import { ask } from "@/content/ask";

const lesson = {
  id: "subqueries",
  title: "Subqueries",
  minutes: 7,
  body: [
    { definition: "A subquery is a query inside another query, written in brackets. Its answer is used by the outer query." },
    "Which courses cost more than the average? You need the average first. A subquery finds it for you.",
    {
      code: `SELECT title, price
FROM courses
WHERE price > (SELECT AVG(price) FROM courses);`,
      output: `title                 price
--------------------  -----
Python for Beginners  60
Databases             55`,
    },
    { flow: [["Inner query", "average is 43"], ["Outer query", "price > 43"], ["Result", "2 courses"]] },

    { heading: "A list with IN" },
    "When the subquery gives many rows, use `IN`.",
    {
      code: `SELECT name
FROM students
WHERE id IN (SELECT student_id FROM enrollments WHERE course_id = 3);`,
      output: `name
-----------------
Muhammad Abdullah
Noor Fatima
Bilal Ahmed`,
    },

    { heading: "EXISTS" },
    "`EXISTS` asks only if there is at least one row. Here the inner query looks at the course of the outer row.",
    {
      code: `SELECT title
FROM courses AS c
WHERE NOT EXISTS (SELECT 1 FROM enrollments AS e WHERE e.course_id = c.id);`,
      output: `title
-----------------
Design Principles
Team Git`,
    },

    { heading: "A subquery as a table" },
    "Put it after `FROM` and give it a name.",
    {
      code: `SELECT ROUND(AVG(students), 1) AS average_class
FROM (SELECT COUNT(*) AS students FROM enrollments GROUP BY course_id) AS class_sizes;`,
      output: `average_class
-------------
3.3`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `=` with a subquery that gives many rows. Use `IN`.",
        "Using `NOT IN` when the inner list can hold `NULL`. Use `NOT EXISTS`, which is safe.",
        "Nesting three or four levels. The next lesson shows a cleaner way.",
      ],
    },
  ],
  code: `-- The oldest student or students.
SELECT name, age
FROM students
WHERE age = (SELECT MAX(age) FROM students);`,
  quiz: [
    ask("Where do you write a subquery?", ["In square brackets", "In round brackets", "After the semicolon"], 1, "`( SELECT ... )` goes inside the outer query."),
    ask("The inner query gives five ids. What do you use?", ["`IN`", "`=`", "`LIKE`"], 0, "`IN` checks against a list."),
    ask("What does `EXISTS` check?", ["How many rows there are", "If the table exists", "If there is at least one row"], 2, "It is only yes or no."),
  ],
};

export default lesson;
