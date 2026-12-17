import { ask } from "@/content/ask";

const lesson = {
  id: "in-and-between",
  title: "IN and BETWEEN",
  minutes: 5,
  body: [
    { definition: "`IN` checks if a value is in a list. `BETWEEN` checks if it is inside a range." },
    { syntax: "WHERE column IN (value1, value2)\nWHERE column BETWEEN low AND high" },

    { heading: "IN" },
    "`IN` is a shorter way to write many `OR` conditions on one column.",
    {
      code: `SELECT name, city
FROM students
WHERE city IN ('Lahore', 'Multan');`,
      output: `name               city
-----------------  ------
Muhammad Abdullah  Lahore
Omar Ali           Lahore
Hina Raza          Multan`,
    },
    "Add `NOT` to keep everything that is outside the list.",
    {
      code: `SELECT name, city
FROM students
WHERE city NOT IN ('Lahore', 'Karachi', 'London');`,
      output: `name         city
-----------  ---------
Noor Fatima  Islamabad
Hina Raza    Multan`,
    },

    { heading: "BETWEEN" },
    "Both ends are included. A course that costs exactly 35 or exactly 55 is kept.",
    {
      code: `SELECT title, price
FROM courses
WHERE price BETWEEN 35 AND 55;`,
      output: `title              price
-----------------  -----
Web Basics         40
Databases          55
Design Principles  35`,
    },
    "It works for dates too. This finds the enrollments of February.",
    {
      code: `SELECT id, enrolled_on
FROM enrollments
WHERE enrolled_on BETWEEN '2026-02-01' AND '2026-02-28';`,
      output: `id  enrolled_on
--  -----------
2   2026-02-05
5   2026-02-02
6   2026-02-07`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing the bigger number first. `BETWEEN 55 AND 35` finds nothing.",
        "Using `NOT IN` with a list that has a `NULL` in it. The result is then always empty.",
      ],
    },
  ],
  code: `-- Students aged 18 to 21.
SELECT name, age
FROM students
WHERE age BETWEEN 18 AND 21;`,
  quiz: [
    ask("Does `BETWEEN 10 AND 20` include 20?", ["Yes", "No", "Only for dates"], 0, "Both ends are included."),
    ask("What is `city IN ('Lahore', 'Multan')` short for?", ["Two conditions joined by `AND`", "Two conditions joined by `OR`", "A sort"], 1, "The city may be either one."),
    ask("What does `BETWEEN 20 AND 10` find?", ["10 to 20", "An error", "Nothing"], 2, "The smaller value must come first."),
  ],
};

export default lesson;
