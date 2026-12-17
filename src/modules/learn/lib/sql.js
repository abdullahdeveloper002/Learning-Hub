// Runs the learner's SQL. SQLite comes with the Python we already load
// (public/python-worker.js), so SQL is sent there wrapped in a small program:
// it makes a fresh practice database, runs each statement and prints the result.

// The practice database behind every SQL lesson. A new copy is made for each
// run, so nothing a learner deletes is lost.
export const PRACTICE_DATABASE = `
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, age INTEGER, email TEXT UNIQUE);
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL, teacher TEXT, price INTEGER, hours INTEGER);
CREATE TABLE enrollments (
  id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id),
  course_id INTEGER NOT NULL REFERENCES courses(id),
  score INTEGER,
  enrolled_on TEXT
);
INSERT INTO students VALUES
  (1, 'Muhammad Abdullah', 'Lahore', 19, 'abdullah@example.com'),
  (2, 'Sara Khan', 'Karachi', 22, 'sara@example.com'),
  (3, 'Omar Ali', 'Lahore', 17, NULL),
  (4, 'Noor Fatima', 'Islamabad', 20, 'noor@example.com'),
  (5, 'Tom Baker', 'London', 25, 'tom@example.com'),
  (6, 'Hina Raza', 'Multan', 18, NULL),
  (7, 'Bilal Ahmed', 'Karachi', 22, 'bilal@example.com'),
  (8, 'Mei Chen', 'London', 21, NULL);
INSERT INTO courses VALUES
  (1, 'Web Basics', 'Ms Ayesha', 40, 12),
  (2, 'Python for Beginners', 'Mr Daniel', 60, 20),
  (3, 'Databases', 'Ms Ayesha', 55, 15),
  (4, 'Design Principles', 'Ms Lena', 35, 8),
  (5, 'Team Git', 'Mr Daniel', 25, 6);
INSERT INTO enrollments VALUES
  (1, 1, 1, 92, '2026-01-10'),
  (2, 1, 3, 88, '2026-02-05'),
  (3, 2, 1, 75, '2026-01-12'),
  (4, 2, 2, 81, '2026-01-20'),
  (5, 3, 1, 64, '2026-02-02'),
  (6, 4, 3, 95, '2026-02-07'),
  (7, 5, 2, NULL, '2026-03-01'),
  (8, 7, 2, 58, '2026-01-25'),
  (9, 7, 3, 70, '2026-03-03'),
  (10, 8, 1, 84, '2026-03-04');
`;

const PROGRAM = `
import re, sqlite3, sys

def statements(source):
    part = ""
    for piece in re.split("(;)", source):
        part += piece
        if piece == ";" and sqlite3.complete_statement(part):
            yield part
            part = ""
    yield part

def first_word(sql):
    sql = re.sub(r"^(?:\\s+|--[^\\n]*(?:\\n|$)|/\\*.*?\\*/|;)+", "", sql, flags=re.S)
    word = re.match(r"\\w+", sql)
    return word[0].upper() if word else sql

def show_table(names, rows):
    cells = [["NULL" if value is None else str(value) for value in row] for row in rows]
    widths = [max(len(line[i]) for line in [names, *cells]) for i in range(len(names))]
    for line in [names, ["-" * width for width in widths], *cells]:
        print("  ".join(text.ljust(width) for text, width in zip(line, widths)).rstrip())
    if not rows:
        print("(no rows)")

CHANGES = {"INSERT": "added", "UPDATE": "changed", "DELETE": "deleted"}

def run(setup, source):
    db = sqlite3.connect(":memory:", isolation_level=None)
    db.executescript(setup)
    db.execute("PRAGMA foreign_keys = ON")
    shown = False
    for sql in statements(source):
        word = first_word(sql)
        if not word:
            continue
        if shown:
            print()
        shown = True
        try:
            cursor = db.execute(sql)
            if cursor.description:
                show_table([column[0] for column in cursor.description], cursor.fetchmany(150))
            elif word in CHANGES:
                count = cursor.rowcount
                print(f"{count} row{'' if count == 1 else 's'} {CHANGES[word]}.")
            else:
                print(f"{word} done.")
        except sqlite3.Error as error:
            sys.stdout.flush()
            print(f"Error: {error}", file=sys.stderr)
            break
    db.close()
`;

// The Python that runs `code`. A JSON string is also a valid Python string.
export function sqlProgram(code) {
  return `${PROGRAM}\nrun(${JSON.stringify(PRACTICE_DATABASE)}, ${JSON.stringify(code)})\n`;
}
