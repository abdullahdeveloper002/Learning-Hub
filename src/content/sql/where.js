import { ask } from "@/content/ask";

const lesson = {
  id: "where",
  title: "WHERE",
  minutes: 6,
  body: [
    { definition: "`WHERE` keeps only the rows that match a condition." },
    { syntax: "SELECT columns\nFROM table\nWHERE condition;" },
    "The database checks the condition for each row. If it is true, the row stays. If not, the row is left out.",
    {
      code: `SELECT name, city
FROM students
WHERE city = 'Lahore';`,
      output: `name               city
-----------------  ------
Muhammad Abdullah  Lahore
Omar Ali           Lahore`,
    },

    { heading: "Ways to compare" },
    {
      table: [
        ["Sign", "Meaning"],
        ["`=`", "Equal"],
        ["`<>`", "Not equal. `!=` works too"],
        ["`>` and `<`", "Greater than, less than"],
        ["`>=` and `<=`", "Greater or equal, less or equal"],
      ],
    },
    {
      code: `SELECT title, price
FROM courses
WHERE price >= 40;`,
      output: `title                 price
--------------------  -----
Web Basics            40
Python for Beginners  60
Databases             55`,
    },

    { heading: "Dates" },
    "Our dates are written year first, like `2026-02-07`. Written this way, a later date is also a bigger text, so `>` and `<` work.",
    {
      code: `SELECT id, student_id, enrolled_on
FROM enrollments
WHERE enrolled_on >= '2026-03-01';`,
      output: `id  student_id  enrolled_on
--  ----------  -----------
7   5           2026-03-01
9   7           2026-03-03
10  8           2026-03-04`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `==` from habit. Standard SQL uses one `=`.",
        "Forgetting that text is compared exactly: `'lahore'` does not match `'Lahore'` in SQLite.",
        "Using `= NULL`. It never matches. The lesson about missing values shows the right way.",
      ],
    },
  ],
  code: `-- Students who are 20 or older.
-- Change the sign and the number.
SELECT name, age
FROM students
WHERE age >= 20;`,
  quiz: [
    ask("What does `WHERE` choose?", ["Columns", "Rows", "Tables"], 1, "`SELECT` chooses columns, `WHERE` chooses rows."),
    ask("Which sign means not equal?", ["`<>`", "`=>`", "`==`"], 0, "`<>` and `!=` both mean not equal."),
    ask("Which condition finds courses cheaper than 40?", ["`price > 40`", "`price = 40`", "`price < 40`"], 2, "Cheaper means a smaller price."),
  ],
};

export default lesson;
