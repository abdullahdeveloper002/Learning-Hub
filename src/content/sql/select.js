import { ask } from "@/content/ask";

const lesson = {
  id: "select",
  title: "SELECT",
  minutes: 5,
  body: [
    { definition: "`SELECT` reads data from a table. You choose the columns, and the database gives back the rows." },
    { syntax: "SELECT column1, column2\nFROM table;" },

    { heading: "Choose columns" },
    "Write the columns in the order you want to see them.",
    {
      code: `SELECT city, name
FROM students;`,
      output: `city       name
---------  -----------------
Lahore     Muhammad Abdullah
Karachi    Sara Khan
Lahore     Omar Ali
Islamabad  Noor Fatima
London     Tom Baker
Multan     Hina Raza
Karachi    Bilal Ahmed
London     Mei Chen`,
    },

    { heading: "All columns" },
    "A star means every column. It is quick when you are exploring.",
    { code: `SELECT * FROM courses;`, output: `id  title                 teacher    price  hours
--  --------------------  ---------  -----  -----
1   Web Basics            Ms Ayesha  40     12
2   Python for Beginners  Mr Daniel  60     20
3   Databases             Ms Ayesha  55     15
4   Design Principles     Ms Lena    35     8
5   Team Git              Mr Daniel  25     6` },

    { heading: "Sums in a query" },
    "A column can be worked out from other columns. Here each course gets a price for one hour.",
    {
      code: `SELECT title, price, hours, price / hours
FROM courses;`,
      output: `title                 price  hours  price / hours
--------------------  -----  -----  -------------
Web Basics            40     12     3
Python for Beginners  60     20     3
Databases             55     15     3
Design Principles     35     8      4
Team Git              25     6      4`,
    },
    "The answers are whole numbers because `price` and `hours` are whole numbers. Multiply by `1.0` first when you want the decimals.",
    {
      code: `SELECT title, ROUND(price * 1.0 / hours, 2)
FROM courses;`,
      output: `title                 ROUND(price * 1.0 / hours, 2)
--------------------  -----------------------------
Web Basics            3.33
Python for Beginners  3.0
Databases             3.67
Design Principles     4.38
Team Git              4.17`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `*` in a real app. Name the columns you need, so less data travels and nothing breaks when a column is added.",
        "Spelling a column wrong. The error is `no such column`.",
      ],
    },
    { note: "`SELECT` never changes your data. You can run it as often as you like." },
  ],
  code: `-- Show the name and email of every student.
-- Then add the age column.
SELECT name, email
FROM students;`,
  quiz: [
    ask("What does `*` mean in `SELECT *`?", ["Every row twice", "Every column", "The first column"], 1, "It is short for all the columns."),
    ask("What decides the order of columns in the result?", ["The order you write them in", "The alphabet", "Their length"], 0, "The result follows your list."),
    ask("What does `SELECT` do to the table?", ["Empties it", "Sorts it", "Nothing"], 2, "It only reads."),
  ],
};

export default lesson;
