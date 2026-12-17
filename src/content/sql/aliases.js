import { ask } from "@/content/ask";

const lesson = {
  id: "aliases",
  title: "Aliases with AS",
  minutes: 4,
  body: [
    { definition: "An alias is a new name for a column or a table, used only inside one query." },
    { syntax: "SELECT column AS new_name\nFROM table AS short_name;" },

    { heading: "Rename a column" },
    "A worked-out column has an ugly name. Give it a good one.",
    {
      code: `SELECT title, price * 2 AS price_for_two
FROM courses;`,
      output: `title                 price_for_two
--------------------  -------------
Web Basics            80
Python for Beginners  120
Databases             110
Design Principles     70
Team Git              50`,
    },
    "If the new name has a space, put it in double quotes.",
    {
      code: `SELECT name AS "Student name"
FROM students
LIMIT 2;`,
      output: `Student name
-----------------
Muhammad Abdullah
Sara Khan`,
    },

    { heading: "A short name for a table" },
    "A short table name saves typing. You will need it when a query uses more than one table.",
    {
      code: `SELECT s.name, s.age
FROM students AS s
WHERE s.age < 19;`,
      output: `name       age
---------  ---
Omar Ali   17
Hina Raza  18`,
    },

    { heading: "What to remember" },
    {
      list: [
        "The real table does not change. The new name lives only in the result.",
        "You can use a column alias in `ORDER BY`.",
        "Standard SQL does not let you use a column alias in `WHERE`, because `WHERE` runs before the new name exists. SQLite allows it, but most other databases do not.",
      ],
    },
  ],
  code: `-- Sort by the new name.
SELECT title, price / hours AS price_per_hour
FROM courses
ORDER BY price_per_hour DESC;`,
  quiz: [
    ask("What does `AS` do?", ["Gives a new name in the result", "Changes the table for ever", "Sorts the column"], 0, "The table itself stays the same."),
    ask("How do you write an alias with a space?", ["`AS Full name`", "`AS \"Full name\"`", "`AS Full, name`"], 1, "Double quotes hold the name together."),
    ask("Why give a table a short name?", ["To make it faster", "To hide it", "To write less, mostly in joins"], 2, "`s.name` is shorter than `students.name`."),
  ],
};

export default lesson;
