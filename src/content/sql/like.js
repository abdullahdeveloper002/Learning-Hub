import { ask } from "@/content/ask";

const lesson = {
  id: "like",
  title: "LIKE",
  minutes: 5,
  body: [
    { definition: "`LIKE` finds text that fits a pattern, such as names that start with M." },
    {
      table: [
        ["Sign", "Stands for"],
        ["`%`", "Any number of letters, even none"],
        ["`_`", "Exactly one letter"],
      ],
    },

    { heading: "Starts with, ends with, contains" },
    { code: `SELECT name FROM students WHERE name LIKE 'M%';`, output: `name
-----------------
Muhammad Abdullah
Mei Chen` },
    { code: `SELECT name FROM students WHERE name LIKE '%an';`, output: `name
---------
Sara Khan` },
    { code: `SELECT title FROM courses WHERE title LIKE '%for%';`, output: `title
--------------------
Python for Beginners` },

    { heading: "One letter" },
    "Three underscores and then a space: first names with exactly three letters.",
    { code: `SELECT name FROM students WHERE name LIKE '___ %';`, output: `name
---------
Tom Baker
Mei Chen` },

    { heading: "Patterns to copy" },
    {
      table: [
        ["Pattern", "Finds"],
        ["`'A%'`", "Starts with A"],
        ["`'%a'`", "Ends with a"],
        ["`'%git%'`", "Has git anywhere"],
        ["`'_a%'`", "Second letter is a"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `=` with a `%`. Then the database looks for a real percent sign.",
        "Expecting the same rules everywhere. In SQLite and MySQL, `LIKE` normally treats `m` and `M` as the same. In PostgreSQL it does not.",
      ],
    },
    { note: "A pattern that starts with `%` makes the database read every row. That is fine for small tables and slow for very big ones." },
  ],
  code: `-- Find names with "ra" in them. Then try your own pattern.
SELECT name
FROM students
WHERE name LIKE '%ra%';`,
  quiz: [
    ask("What does `%` stand for?", ["Any number of letters", "One letter", "A number"], 0, "It can also stand for no letters at all."),
    ask("Which pattern finds words that end in `ing`?", ["`'ing%'`", "`'%ing'`", "`'_ing_'`"], 1, "Anything first, then `ing` at the end."),
    ask("Which word does `'c_t'` match?", ["cart", "ct", "cat"], 2, "The `_` is exactly one letter."),
  ],
};

export default lesson;
