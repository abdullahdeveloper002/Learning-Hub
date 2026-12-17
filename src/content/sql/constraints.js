import { ask } from "@/content/ask";

const lesson = {
  id: "constraints",
  title: "Constraints",
  minutes: 7,
  body: [
    { definition: "A constraint is a rule on a column. The database refuses any row that breaks it." },
    "Apps have bugs, and people make typing mistakes. Rules in the table keep bad data out, whoever sends it.",
    {
      table: [
        ["Constraint", "The rule"],
        ["`PRIMARY KEY`", "Different in every row. It names the row"],
        ["`NOT NULL`", "A value is required"],
        ["`UNIQUE`", "No two rows may share the value"],
        ["`CHECK (condition)`", "The condition must be true"],
        ["`DEFAULT value`", "Used when you give no value"],
        ["`REFERENCES table(column)`", "The value must exist in the other table"],
      ],
    },

    { heading: "A table with rules" },
    {
      code: `CREATE TABLE members (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  age INTEGER CHECK (age >= 13),
  plan TEXT DEFAULT 'free'
);

INSERT INTO members (email, age) VALUES ('a@example.com', 20);
SELECT * FROM members;

INSERT INTO members (email, age) VALUES ('b@example.com', 9);`,
      output: `CREATE done.

1 row added.

id  email          age  plan
--  -------------  ---  ----
1   a@example.com  20   free

Error: CHECK constraint failed: age >= 13`,
    },
    "The second member is too young, so the `CHECK` rule stops the row.",

    { heading: "UNIQUE" },
    { code: `INSERT INTO students (name, email) VALUES ('New Sara', 'sara@example.com');`, output: `Error: UNIQUE constraint failed: students.email` },

    { heading: "Foreign keys" },
    "`enrollments.course_id` must be the id of a real course. There is no course 99.",
    { code: `INSERT INTO enrollments (student_id, course_id) VALUES (1, 99);`, output: `Error: FOREIGN KEY constraint failed` },
    "You can also say what happens to these rows when the course is deleted.",
    {
      table: [
        ["Written after `REFERENCES`", "When the other row is deleted"],
        ["nothing", "The delete is refused"],
        ["`ON DELETE CASCADE`", "These rows are deleted too"],
        ["`ON DELETE SET NULL`", "The column becomes `NULL`"],
      ],
    },
    { note: "SQLite checks foreign keys only after you run `PRAGMA foreign_keys = ON`. The practice database already does this for you." },
  ],
  code: `-- Try to break the rules. Read each error, then fix the row.
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  price INTEGER NOT NULL CHECK (price > 0)
);

INSERT INTO products (name, price) VALUES ('Pen', 2);
INSERT INTO products (name, price) VALUES ('Bag', -5);`,
  quiz: [
    ask("Which rule makes a value required?", ["`UNIQUE`", "`NOT NULL`", "`DEFAULT`"], 1, "The column cannot be left empty."),
    ask("Which rule stops two accounts with one email?", ["`UNIQUE`", "`CHECK`", "`DEFAULT`"], 0, "No two rows may share the value."),
    ask("What does `ON DELETE CASCADE` do?", ["Stops the delete", "Saves a copy", "Deletes the rows that point to the deleted row"], 2, "The delete goes on to the linked rows."),
  ],
};

export default lesson;
