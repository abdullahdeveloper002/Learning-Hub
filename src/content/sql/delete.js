import { ask } from "@/content/ask";

const lesson = {
  id: "delete",
  title: "DELETE",
  minutes: 5,
  body: [
    { definition: "`DELETE` removes whole rows from a table." },
    { syntax: "DELETE FROM table\nWHERE condition;" },
    {
      code: `DELETE FROM courses
WHERE id = 5;

SELECT id, title FROM courses;`,
      output: `1 row deleted.

id  title
--  --------------------
1   Web Basics
2   Python for Beginners
3   Databases
4   Design Principles`,
    },

    { heading: "When other rows need it" },
    "Course 1 has students. If it vanished, their enrollments would point to nothing. The foreign key stops you.",
    { code: `DELETE FROM courses WHERE id = 1;`, output: `Error: FOREIGN KEY constraint failed` },
    "Remove the rows that point to it first, then the course.",
    {
      code: `DELETE FROM enrollments WHERE course_id = 1;
DELETE FROM courses WHERE id = 1;`,
      output: `4 rows deleted.

1 row deleted.`,
    },

    { heading: "DELETE, DROP and setting NULL" },
    {
      table: [
        ["You want to", "Use"],
        ["Remove some rows", "`DELETE FROM students WHERE ...`"],
        ["Remove all rows, keep the table", "`DELETE FROM students`"],
        ["Remove the table itself", "`DROP TABLE students`"],
        ["Empty one value, keep the row", "`UPDATE students SET email = NULL WHERE ...`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `WHERE`. All the rows go.",
        "Writing `DELETE * FROM`. There is no star, because a whole row is always removed.",
      ],
    },
    { note: "Many apps never really delete. They have a column such as `deleted_at`, set it with `UPDATE`, and hide those rows. Then a mistake can be undone." },
  ],
  code: `-- Remove the students who have no enrollment.
DELETE FROM students
WHERE id NOT IN (SELECT student_id FROM enrollments);

SELECT id, name FROM students;`,
  quiz: [
    ask("What does `DELETE` remove?", ["One value", "Whole rows", "A column"], 1, "To empty one value, set it to `NULL` with `UPDATE`."),
    ask("What does `DELETE FROM students` do without `WHERE`?", ["Removes every row", "Removes the table", "Removes the last row"], 0, "The table stays, but it is empty."),
    ask("Why can a foreign key stop a delete?", ["The table is too big", "You need a password", "Other rows still point to that row"], 2, "It keeps the data from breaking."),
  ],
};

export default lesson;
