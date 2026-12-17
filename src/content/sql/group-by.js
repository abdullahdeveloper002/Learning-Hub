import { ask } from "@/content/ask";

const lesson = {
  id: "group-by",
  title: "GROUP BY",
  minutes: 7,
  body: [
    { definition: "`GROUP BY` puts rows with the same value together, so you get one result row for each group." },
    { syntax: "SELECT column, COUNT(*)\nFROM table\nGROUP BY column;" },
    "Use it when your question has the words for each: how many students for each city?",
    {
      code: `SELECT city, COUNT(*) AS students
FROM students
GROUP BY city
ORDER BY students DESC, city;`,
      output: `city       students
---------  --------
Karachi    2
Lahore     2
London     2
Islamabad  1
Multan     1`,
    },

    { heading: "What happens inside" },
    { flow: [["All rows", "8 students"], ["Groups", "one for each city"], ["Result", "one row for each group"]], via: ["GROUP BY", "COUNT"] },

    { heading: "More numbers for each group" },
    {
      code: `SELECT course_id, COUNT(*) AS students,
  MAX(score) AS best, ROUND(AVG(score), 1) AS average
FROM enrollments
GROUP BY course_id;`,
      output: `course_id  students  best  average
---------  --------  ----  -------
1          4         92    78.8
2          3         81    69.5
3          3         95    84.3`,
    },

    { heading: "Group by two columns" },
    "Each different pair becomes a group.",
    {
      code: `SELECT city, age, COUNT(*) AS students
FROM students
GROUP BY city, age
ORDER BY students DESC, city, age
LIMIT 4;`,
      output: `city       age  students
---------  ---  --------
Karachi    22   2
Islamabad  20   1
Lahore     17   1
Lahore     19   1`,
    },

    { heading: "The rule" },
    "Every column after `SELECT` must be in `GROUP BY` or inside an aggregate function. The group for Lahore has two names, so the database cannot know which one to show.",
    { note: "SQLite lets you break this rule and picks a value from some row. PostgreSQL stops with an error. Follow the rule and your query works everywhere." },
  ],
  code: `-- How many courses does each teacher have, and how many hours?
SELECT teacher, COUNT(*) AS courses, SUM(hours) AS hours
FROM courses
GROUP BY teacher;`,
  quiz: [
    ask("How many rows does `GROUP BY city` give?", ["One for each student", "One for each different city", "Always one"], 1, "Each group becomes one row."),
    ask("Which question needs `GROUP BY`?", ["Who lives in Lahore?", "What is the highest price?", "How many students for each city?"], 2, "Look for the words for each."),
    ask("Which column may stand after `SELECT` with `GROUP BY city`?", ["`city`", "`name`", "`email`"], 0, "Others need an aggregate function."),
  ],
};

export default lesson;
