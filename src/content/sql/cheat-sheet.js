import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "SQL cheat sheet",
  minutes: 4,
  body: [
    { definition: "One page with the SQL from this course, to look things up quickly." },

    { heading: "The shape of a query" },
    { syntax: "SELECT columns\nFROM table\nJOIN other ON table.key = other.key\nWHERE condition\nGROUP BY column\nHAVING group_condition\nORDER BY column DESC\nLIMIT 10;" },

    { heading: "Read" },
    {
      table: [
        ["To", "Write"],
        ["See all columns", "`SELECT * FROM students`"],
        ["Remove repeats", "`SELECT DISTINCT city FROM students`"],
        ["Pick rows", "`WHERE age >= 18 AND city = 'Lahore'`"],
        ["Match a list", "`WHERE city IN ('Lahore', 'Multan')`"],
        ["Match a range", "`WHERE price BETWEEN 10 AND 50`"],
        ["Match a pattern", "`WHERE name LIKE 'M%'`"],
        ["Find missing values", "`WHERE email IS NULL`"],
        ["Count each group", "`SELECT city, COUNT(*) FROM students GROUP BY city`"],
      ],
    },

    { heading: "Join" },
    {
      table: [
        ["To", "Write"],
        ["Keep only matches", "`JOIN courses ON courses.id = enrollments.course_id`"],
        ["Keep all of the first table", "`LEFT JOIN enrollments ON ...`"],
        ["Stack two lists", "`SELECT ... UNION SELECT ...`"],
      ],
    },

    { heading: "Change" },
    {
      table: [
        ["To", "Write"],
        ["Add a row", "`INSERT INTO students (name) VALUES ('Ali')`"],
        ["Change rows", "`UPDATE students SET city = 'Multan' WHERE id = 3`"],
        ["Remove rows", "`DELETE FROM students WHERE id = 3`"],
        ["Undo before saving", "`BEGIN`, then `ROLLBACK`"],
      ],
    },

    { heading: "Build" },
    {
      table: [
        ["To", "Write"],
        ["Make a table", "`CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT)`"],
        ["Add a column", "`ALTER TABLE books ADD COLUMN pages INTEGER`"],
        ["Make searches faster", "`CREATE INDEX books_title ON books (title)`"],
        ["Remove a table", "`DROP TABLE books`"],
      ],
    },

    { heading: "Practice" },
    "Answer these with the practice database.",
    {
      list: [
        "Which students are from London?",
        "What is the average price of the courses by Mr Daniel?",
        "Which student has the highest score, and in which course?",
        "How many students does each teacher have?",
        "Which courses have no students?",
      ],
    },
    { note: "Stuck? Build the query one clause at a time. Start with `SELECT * FROM`, run it, then add the next line." },
  ],
  code: `-- How many students does each teacher have?
SELECT c.teacher, COUNT(DISTINCT e.student_id) AS students
FROM courses AS c
LEFT JOIN enrollments AS e ON e.course_id = c.id
GROUP BY c.teacher
ORDER BY students DESC;`,
  quiz: [
    ask("Which clause comes last?", ["`WHERE`", "`LIMIT`", "`GROUP BY`"], 1, "`LIMIT` cuts the finished result."),
    ask("Which pair is right?", ["`WHERE` for rows, `HAVING` for groups", "`WHERE` for groups, `HAVING` for rows", "Both do the same"], 0, "`HAVING` runs after `GROUP BY`."),
    ask("Which command can remove all your data if you forget `WHERE`?", ["`SELECT`", "`CREATE INDEX`", "`DELETE`"], 2, "Always check the `WHERE` first."),
  ],
};

export default lesson;
