import { ask } from "@/content/ask";

const lesson = {
  id: "text-and-dates",
  title: "Text, number and date functions",
  minutes: 7,
  body: [
    { definition: "A function takes a value and gives back a new one. SQL has many for text, numbers and dates." },

    { heading: "Text" },
    {
      table: [
        ["Function", "What it does"],
        ["`UPPER(text)`, `LOWER(text)`", "Capital letters, small letters"],
        ["`LENGTH(text)`", "How many letters"],
        ["`TRIM(text)`", "Removes spaces at both ends"],
        ["`REPLACE(text, old, new)`", "Swaps one piece of text for another"],
        ["`SUBSTR(text, start, count)`", "Takes a piece. The first letter is number 1"],
      ],
    },
    {
      code: `SELECT UPPER(title) AS big, LENGTH(title) AS letters, SUBSTR(title, 1, 3) AS short
FROM courses
WHERE price < 50;`,
      output: `big                letters  short
-----------------  -------  -----
WEB BASICS         10       Web
DESIGN PRINCIPLES  17       Des
TEAM GIT           8        Tea`,
    },
    "Join text with two bars, `||`.",
    {
      code: `SELECT name || ' from ' || city AS who
FROM students
LIMIT 3;`,
      output: `who
-----------------------------
Muhammad Abdullah from Lahore
Sara Khan from Karachi
Omar Ali from Lahore`,
    },

    { heading: "Numbers" },
    { code: `SELECT ROUND(7.456, 1) AS rounded, ABS(-12) AS positive, 17 % 5 AS left_over;`, output: `rounded  positive  left_over
-------  --------  ---------
7.5      12        2` },

    { heading: "Dates" },
    "SQLite keeps dates as text. `strftime` takes a part out of a date: `%Y` is the year, `%m` the month and `%d` the day.",
    {
      code: `SELECT strftime('%m', enrolled_on) AS month, COUNT(*) AS new_enrollments
FROM enrollments
GROUP BY month;`,
      output: `month  new_enrollments
-----  ---------------
01     4
02     3
03     3`,
    },
    "`date` can also count forward or back.",
    { code: `SELECT date('2026-01-31', '+7 days') AS next_week, date('2026-03-01', '-1 day') AS day_before;`, output: `next_week   day_before
----------  ----------
2026-02-07  2026-02-28` },
    { note: "Date functions are the part of SQL that differs most. PostgreSQL has `EXTRACT`, and MySQL has `YEAR()` and `MONTH()`. Look them up for the database you use." },
  ],
  code: `-- First names only: everything before the space.
SELECT name, SUBSTR(name, 1, INSTR(name, ' ') - 1) AS first_name
FROM students;`,
  quiz: [
    ask("What does `LENGTH('SQL')` give?", ["`3`", "`2`", "`SQL`"], 0, "It counts the letters."),
    ask("How do you join text in SQLite?", ["`+`", "`||`", "`&`"], 1, "Two bars put texts together."),
    ask("What does `SUBSTR('Database', 1, 4)` give?", ["`base`", "`atab`", "`Data`"], 2, "Start at letter 1 and take 4."),
  ],
};

export default lesson;
