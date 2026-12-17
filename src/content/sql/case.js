import { ask } from "@/content/ask";

const lesson = {
  id: "case",
  title: "CASE",
  minutes: 5,
  body: [
    { definition: "`CASE` is the if and else of SQL. It checks conditions and gives back a value." },
    { syntax: "CASE\n  WHEN condition THEN value\n  WHEN condition THEN value\n  ELSE value\nEND" },
    "Conditions are checked from top to bottom. The first true one wins, and the rest are skipped.",
    {
      code: `SELECT title, price,
  CASE
    WHEN price < 30 THEN 'cheap'
    WHEN price < 50 THEN 'medium'
    ELSE 'expensive'
  END AS level
FROM courses;`,
      output: `title                 price  level
--------------------  -----  ---------
Web Basics            40     medium
Python for Beginners  60     expensive
Databases             55     expensive
Design Principles     35     medium
Team Git              25     cheap`,
    },

    { heading: "Grades" },
    "Check for `NULL` first, or a missing score falls into `ELSE` and looks like a fail.",
    {
      code: `SELECT student_id, score,
  CASE
    WHEN score IS NULL THEN 'waiting'
    WHEN score >= 80 THEN 'great'
    WHEN score >= 60 THEN 'pass'
    ELSE 'try again'
  END AS result
FROM enrollments
WHERE course_id IN (2, 3);`,
      output: `student_id  score  result
----------  -----  ---------
1           88     great
2           81     great
4           95     great
5           NULL   waiting
7           58     try again
7           70     pass`,
    },

    { heading: "Your own order" },
    "`CASE` also works in `ORDER BY`. Here Lahore comes first, then all the others by name.",
    {
      code: `SELECT name, city
FROM students
ORDER BY CASE WHEN city = 'Lahore' THEN 0 ELSE 1 END, name
LIMIT 4;`,
      output: `name               city
-----------------  -------
Muhammad Abdullah  Lahore
Omar Ali           Lahore
Bilal Ahmed        Karachi
Hina Raza          Multan`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `END`.",
        "Putting the widest condition first. `score >= 60` before `score >= 80` means nobody is ever great.",
        "Leaving out `ELSE`. Rows that match nothing then get `NULL`.",
      ],
    },
  ],
  code: `-- Adults and minors. Add a third group for 22 and older.
SELECT name, age,
  CASE WHEN age >= 18 THEN 'adult' ELSE 'minor' END AS age_group
FROM students;`,
  quiz: [
    ask("Two `WHEN` conditions are true. Which one is used?", ["The last", "The first", "Both"], 1, "It stops at the first true one."),
    ask("What do you get if nothing matches and there is no `ELSE`?", ["`NULL`", "`0`", "An error"], 0, "`CASE` gives `NULL` by default."),
    ask("Which word closes a `CASE`?", ["`STOP`", "`;`", "`END`"], 2, "Every `CASE` needs an `END`."),
  ],
};

export default lesson;
