import { ask } from "@/content/ask";

const lesson = {
  id: "union",
  title: "UNION",
  minutes: 4,
  body: [
    { definition: "`UNION` puts the rows of two queries in one list, one under the other." },
    { syntax: "SELECT column FROM table1\nUNION\nSELECT column FROM table2;" },
    "A join makes rows wider. A union makes the list longer.",
    {
      code: `SELECT name, 'student' AS role FROM students WHERE city = 'Lahore'
UNION
SELECT teacher, 'teacher' FROM courses
ORDER BY role, name;`,
      output: `name               role
-----------------  -------
Muhammad Abdullah  student
Omar Ali           student
Mr Daniel          teacher
Ms Ayesha          teacher
Ms Lena            teacher`,
    },
    "Ms Ayesha has two courses but shows once, because `UNION` removes repeated rows.",

    { heading: "UNION ALL" },
    "`UNION ALL` keeps the repeats. It is also faster, because there is nothing to compare.",
    {
      code: `SELECT teacher FROM courses WHERE price > 50
UNION ALL
SELECT teacher FROM courses WHERE hours > 10;`,
      output: `teacher
---------
Mr Daniel
Ms Ayesha
Ms Ayesha
Mr Daniel
Ms Ayesha`,
    },

    { heading: "The rules" },
    {
      list: [
        "Both queries need the same number of columns.",
        "Columns are matched by place, not by name. The names come from the first query.",
        "Write one `ORDER BY`, at the very end. It sorts the whole list.",
      ],
    },

    { heading: "Its relatives" },
    {
      table: [
        ["Word", "Gives"],
        ["`INTERSECT`", "Rows that are in both queries"],
        ["`EXCEPT`", "Rows of the first query that are not in the second"],
      ],
    },
  ],
  code: `-- Students without any enrollment, using EXCEPT.
SELECT id FROM students
EXCEPT
SELECT student_id FROM enrollments;`,
  quiz: [
    ask("What does `UNION` do with repeated rows?", ["Keeps them", "Removes them", "Gives an error"], 1, "`UNION ALL` is the one that keeps them."),
    ask("What must two queries in a `UNION` share?", ["The number of columns", "The same table", "The same `WHERE`"], 0, "Columns are matched by place."),
    ask("Where does `ORDER BY` go?", ["In each query", "Before `UNION`", "At the very end"], 2, "It sorts the joined list."),
  ],
};

export default lesson;
