import { ask } from "@/content/ask";

const lesson = {
  id: "sql-injection",
  title: "Safe queries from an app",
  minutes: 7,
  body: [
    { definition: "SQL injection is an attack where someone types SQL into a form, and a careless app runs it. You stop it by sending values apart from the query." },

    { heading: "How it goes wrong" },
    "This app glues the typed text into the query.",
    {
      code: `// JavaScript: never do this
const query = "SELECT * FROM students WHERE name = '" + typed + "'";`,
      language: "js",
    },
    "If a visitor types `' OR '1'='1`, the quote closes the text early and the rest becomes SQL. The condition is now always true, so the app shows every student.",
    { code: `SELECT name, email FROM students WHERE name = '' OR '1'='1' LIMIT 3;`, output: `name               email
-----------------  --------------------
Muhammad Abdullah  abdullah@example.com
Sara Khan          sara@example.com
Omar Ali           NULL` },

    { heading: "The fix: placeholders" },
    "Write a `?` where the value goes, and send the value beside the query. The database then treats it as plain text, whatever is in it.",
    {
      code: `// JavaScript with node:sqlite
const find = db.prepare("SELECT * FROM students WHERE name = ?");
const student = find.get(typed);`,
      language: "js",
    },
    {
      code: `# Python with sqlite3
row = db.execute("SELECT * FROM students WHERE name = ?", (typed,)).fetchone()`,
      language: "python",
    },
    {
      compare: [
        { title: "Glued together", tone: "bad", lines: ["The value becomes part of the SQL", "A quote can break out of the text", "Names like O'Brien cause errors"] },
        { title: "Placeholder", tone: "good", lines: ["The value stays a value", "Nothing typed can become SQL", "Any name works"] },
      ],
    },

    { heading: "More good habits" },
    {
      list: [
        "Give the app its own database user, with only the rights it needs.",
        "A placeholder cannot stand for a table or column name. If users can choose a sort column, check it against your own list.",
        "Do not show database errors to visitors. Write them to a log.",
        "Never store plain passwords. Store a hash made for passwords.",
      ],
    },
    { note: "Only test attacks on your own practice projects. Trying them on someone else's site is against the law in most countries." },
  ],
  code: `-- A normal search finds nobody with an empty name:
SELECT name FROM students WHERE name = '';

-- With the trick text glued in, everybody is shown:
SELECT name FROM students WHERE name = '' OR '1'='1';`,
  quiz: [
    ask("What causes SQL injection?", ["A slow database", "Gluing typed text into a query", "Using too many tables"], 1, "The text can then act as SQL."),
    ask("What is the right fix?", ["Placeholders", "A longer query", "Hiding the form"], 0, "The value is sent apart from the SQL."),
    ask("A user picks the sort column. What do you do?", ["Use `?` for the column", "Glue it in", "Check it against a list of allowed names"], 2, "Placeholders work only for values."),
  ],
};

export default lesson;
