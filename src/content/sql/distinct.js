import { ask } from "@/content/ask";

const lesson = {
  id: "distinct",
  title: "SELECT DISTINCT",
  minutes: 4,
  body: [
    { definition: "`DISTINCT` removes repeated rows from the result, so each value shows once." },
    { syntax: "SELECT DISTINCT column\nFROM table;" },
    "Eight students come from only five cities. Without `DISTINCT` you would see Lahore, Karachi and London twice.",
    {
      code: `SELECT DISTINCT city
FROM students;`,
      output: `city
---------
Lahore
Karachi
Islamabad
London
Multan`,
    },

    { heading: "More than one column" },
    "With two columns, a row is removed only when both values repeat together.",
    {
      code: `SELECT DISTINCT city, age
FROM students;`,
      output: `city       age
---------  ---
Lahore     19
Karachi    22
Lahore     17
Islamabad  20
London     25
Multan     18
London     21`,
    },
    "Karachi and 22 appear together for two students, so that pair is shown once. Lahore stays twice, because the ages are different.",

    { heading: "Count the different values" },
    {
      code: `SELECT COUNT(city), COUNT(DISTINCT city)
FROM students;`,
      output: `COUNT(city)  COUNT(DISTINCT city)
-----------  --------------------
8            5`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking `DISTINCT` belongs to one column. It looks at the whole row of the result.",
        "Adding `DISTINCT` to hide repeats that come from a wrong join. Fix the join instead.",
      ],
    },
  ],
  code: `-- Which teachers work at the school?
SELECT DISTINCT teacher
FROM courses;`,
  quiz: [
    ask("What does `DISTINCT` do?", ["Sorts the rows", "Removes repeated rows", "Counts the rows"], 1, "Each different row is shown once."),
    ask("With `SELECT DISTINCT city, age`, when is a row removed?", ["When the city repeats", "When the age repeats", "When city and age both repeat together"], 2, "The whole row has to match."),
    ask("Where does `DISTINCT` go?", ["Right after `SELECT`", "After `FROM`", "At the end"], 0, "It comes before the column list."),
  ],
};

export default lesson;
