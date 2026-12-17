import { ask } from "@/content/ask";

const lesson = {
  id: "and-or-not",
  title: "AND, OR and NOT",
  minutes: 6,
  body: [
    { definition: "`AND`, `OR` and `NOT` join small conditions into a bigger one." },
    {
      table: [
        ["Word", "The row stays when"],
        ["`a AND b`", "Both are true"],
        ["`a OR b`", "At least one is true"],
        ["`NOT a`", "The condition is false"],
      ],
    },

    { heading: "AND" },
    {
      code: `SELECT name, city, age
FROM students
WHERE city = 'London' AND age > 21;`,
      output: `name       city    age
---------  ------  ---
Tom Baker  London  25`,
    },

    { heading: "OR" },
    {
      code: `SELECT name, city
FROM students
WHERE city = 'Multan' OR city = 'Islamabad';`,
      output: `name         city
-----------  ---------
Noor Fatima  Islamabad
Hina Raza    Multan`,
    },

    { heading: "NOT" },
    {
      code: `SELECT title, teacher
FROM courses
WHERE NOT teacher = 'Ms Ayesha';`,
      output: `title                 teacher
--------------------  ---------
Python for Beginners  Mr Daniel
Design Principles     Ms Lena
Team Git              Mr Daniel`,
    },

    { heading: "Use brackets when you mix them" },
    "`AND` is done before `OR`, like times before plus in maths. We want students from London or Lahore who are under 20. Look at what happens without brackets.",
    {
      code: `-- wrong: anyone from London, or young people from Lahore
SELECT name, city, age FROM students
WHERE city = 'London' OR city = 'Lahore' AND age < 20;

-- right
SELECT name, city, age FROM students
WHERE (city = 'London' OR city = 'Lahore') AND age < 20;`,
      output: `name               city    age
-----------------  ------  ---
Muhammad Abdullah  Lahore  19
Omar Ali           Lahore  17
Tom Baker          London  25
Mei Chen           London  21

name               city    age
-----------------  ------  ---
Muhammad Abdullah  Lahore  19
Omar Ali           Lahore  17`,
    },
    { note: "Put brackets around every `OR` group. Your query is then clear to the database and to people." },
  ],
  code: `-- Courses by Mr Daniel that cost less than 50.
SELECT title, teacher, price
FROM courses
WHERE teacher = 'Mr Daniel' AND price < 50;`,
  quiz: [
    ask("When does `a AND b` keep a row?", ["When one is true", "When both are true", "When both are false"], 1, "`AND` needs both."),
    ask("Which is done first, without brackets?", ["`OR`", "Whichever is written first", "`AND`"], 2, "`AND` comes before `OR`."),
    ask("What does `NOT` do?", ["Turns true into false and false into true", "Removes a column", "Ends the query"], 0, "It flips the condition."),
  ],
};

export default lesson;
