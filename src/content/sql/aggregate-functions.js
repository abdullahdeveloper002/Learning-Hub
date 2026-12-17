import { ask } from "@/content/ask";

const lesson = {
  id: "aggregate-functions",
  title: "COUNT, SUM, AVG, MIN and MAX",
  minutes: 6,
  body: [
    { definition: "An aggregate function takes many rows and gives back one value, such as a total or an average." },
    {
      table: [
        ["Function", "Gives"],
        ["`COUNT(*)`", "How many rows"],
        ["`COUNT(column)`", "How many rows have a value in that column"],
        ["`SUM(column)`", "The total"],
        ["`AVG(column)`", "The average"],
        ["`MIN(column)`", "The smallest value"],
        ["`MAX(column)`", "The biggest value"],
      ],
    },

    { heading: "Numbers about courses" },
    {
      code: `SELECT COUNT(*) AS courses, SUM(hours) AS hours,
  MIN(price) AS lowest, MAX(price) AS highest, AVG(price) AS average
FROM courses;`,
      output: `courses  hours  lowest  highest  average
-------  -----  ------  -------  -------
5        61     25      60       43.0`,
    },

    { heading: "With WHERE" },
    "`WHERE` runs first, so only the rows that are left are counted.",
    {
      code: `SELECT COUNT(*) AS from_karachi
FROM students
WHERE city = 'Karachi';`,
      output: `from_karachi
------------
2`,
    },

    { heading: "Missing values are skipped" },
    "There are ten enrollments, but Tom has no score. `COUNT(*)` counts him and `COUNT(score)` does not. `AVG` also leaves him out.",
    {
      code: `SELECT COUNT(*) AS all_rows, COUNT(score) AS with_score,
  ROUND(AVG(score), 1) AS average
FROM enrollments;`,
      output: `all_rows  with_score  average
--------  ----------  -------
10        9           78.6`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Mixing a normal column with an aggregate: `SELECT name, MAX(age)`. Most databases refuse this. Use `GROUP BY` or a subquery.",
        "Writing `WHERE MAX(price) > 50`. `WHERE` looks at one row at a time, so it cannot use an aggregate.",
      ],
    },
  ],
  code: `-- Facts about the ages of the students.
SELECT ROUND(AVG(age), 1) AS average_age, MIN(age) AS youngest, MAX(age) AS oldest
FROM students;`,
  quiz: [
    ask("What does `COUNT(email)` count?", ["All rows", "Rows that have an email", "Different emails"], 1, "Rows with `NULL` are skipped."),
    ask("Which function gives a total?", ["`MAX`", "`COUNT`", "`SUM`"], 2, "`SUM` adds the values."),
    ask("What does `AVG` do with `NULL`?", ["Leaves it out", "Counts it as zero", "Gives an error"], 0, "Only real values are used."),
  ],
};

export default lesson;
