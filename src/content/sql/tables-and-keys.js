import { ask } from "@/content/ask";

const lesson = {
  id: "tables-and-keys",
  title: "Rows, columns and keys",
  minutes: 7,
  body: [
    { definition: "A table holds one kind of thing. Each row is one item, and each column is one fact about it." },
    "The practice database is a school with three tables. You will use them in every lesson, so take a moment to meet them.",

    { heading: "The students table" },
    { code: `SELECT * FROM students;`, output: `id  name               city       age  email
--  -----------------  ---------  ---  --------------------
1   Muhammad Abdullah  Lahore     19   abdullah@example.com
2   Sara Khan          Karachi    22   sara@example.com
3   Omar Ali           Lahore     17   NULL
4   Noor Fatima        Islamabad  20   noor@example.com
5   Tom Baker          London     25   tom@example.com
6   Hina Raza          Multan     18   NULL
7   Bilal Ahmed        Karachi    22   bilal@example.com
8   Mei Chen           London     21   NULL` },
    "One row is one student. `NULL` means the value is not known: the school has no email for Omar.",

    { heading: "The courses table" },
    { code: `SELECT * FROM courses;`, output: `id  title                 teacher    price  hours
--  --------------------  ---------  -----  -----
1   Web Basics            Ms Ayesha  40     12
2   Python for Beginners  Mr Daniel  60     20
3   Databases             Ms Ayesha  55     15
4   Design Principles     Ms Lena    35     8
5   Team Git              Mr Daniel  25     6` },

    { heading: "The enrollments table" },
    "This table says who takes which course. It stores only id numbers, not names.",
    { code: `SELECT * FROM enrollments LIMIT 4;`, output: `id  student_id  course_id  score  enrolled_on
--  ----------  ---------  -----  -----------
1   1           1          92     2026-01-10
2   1           3          88     2026-02-05
3   2           1          75     2026-01-12
4   2           2          81     2026-01-20` },

    { heading: "Primary key and foreign key" },
    {
      table: [
        ["Word", "What it means"],
        ["Primary key", "A column that is different in every row, such as `students.id`. It names exactly one row"],
        ["Foreign key", "A column that holds the key of a row in another table, such as `enrollments.student_id`"],
      ],
    },
    { graph: { nodes: { students: [0, 0], enrollments: [2, 0], courses: [4, 0] }, edges: [["enrollments", "students"], ["enrollments", "courses"]], directed: true }, caption: "Each enrollment points to one student and one course." },
    "Row 1 of `enrollments` has `student_id` 1 and `course_id` 1. So Muhammad Abdullah takes Web Basics.",

    { heading: "Why not one big table?" },
    "If every enrollment repeated the student's name, city and email, changing one email would mean fixing many rows. With separate tables, each fact is written once.",
    { note: "Names can repeat and can change. That is why tables use an id number as the key." },
  ],
  code: `-- Look at each table. Change the name to see another one.
SELECT * FROM enrollments;`,
  quiz: [
    ask("What is one row in `students`?", ["One fact, such as a city", "One student", "All the students"], 1, "A row is one item. A column is one fact about it."),
    ask("What must be true of a primary key?", ["It is different in every row", "It is always a name", "It can be empty"], 0, "It has to point to exactly one row."),
    ask("What is `enrollments.course_id`?", ["A primary key", "A price", "A foreign key"], 2, "It holds the id of a row in `courses`."),
  ],
};

export default lesson;
