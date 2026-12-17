import { ask } from "@/content/ask";

const lesson = {
  id: "having",
  title: "HAVING",
  minutes: 5,
  body: [
    { definition: "`HAVING` keeps only the groups that match a condition. It is the `WHERE` of `GROUP BY`." },
    { syntax: "SELECT column, COUNT(*)\nFROM table\nGROUP BY column\nHAVING COUNT(*) > 1;" },
    "Which cities have more than one student?",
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

    { heading: "WHERE or HAVING?" },
    {
      compare: [
        { title: "WHERE", lines: ["Checks one row at a time", "Runs before the groups are made", "Cannot use COUNT or SUM"] },
        { title: "HAVING", lines: ["Checks one group at a time", "Runs after the groups are made", "Can use COUNT and SUM"] },
      ],
    },
    "You can use both. This query first drops low scores, then keeps courses with at least two rows left.",
    {
      code: `SELECT course_id, COUNT(*) AS good_scores
FROM enrollments
WHERE score >= 70
GROUP BY course_id
HAVING COUNT(*) >= 2;`,
      output: `course_id  good_scores
---------  -----------
1          3
3          3`,
    },

    { heading: "The order of work" },
    "You write `SELECT` first, but the database does it late.",
    { flow: ["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY", "LIMIT"], caption: "The order in which a query is worked out." },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `HAVING` for a plain column. `WHERE city = 'Lahore'` is faster, because fewer rows are grouped.",
        "Writing `HAVING` before `GROUP BY`.",
      ],
    },
  ],
  code: `-- Teachers who teach more than 15 hours in total.
SELECT teacher, SUM(hours) AS total_hours
FROM courses
GROUP BY teacher
HAVING SUM(hours) > 15;`,
  quiz: [
    ask("What does `HAVING` filter?", ["Single rows", "Groups", "Columns"], 1, "It runs after the groups are made."),
    ask("Where do you put `COUNT(*) > 3`?", ["In `HAVING`", "In `WHERE`", "In `FROM`"], 0, "`WHERE` cannot use an aggregate."),
    ask("Which runs first?", ["`HAVING`", "`GROUP BY`", "`WHERE`"], 2, "Rows are filtered before they are grouped."),
  ],
};

export default lesson;
