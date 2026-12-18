import { ask } from "@/content/ask";

const lesson = {
  id: "type-aliases",
  title: "Type aliases",
  minutes: 7,
  body: [
    { definition: "A type alias is a name you give to a type, with the keyword `type`. After that you write the name instead of the whole type." },
    "Object types and unions get long, and the same ones are needed in many places. With an alias you write the type once. When it changes, you change one place.",
    {
      compare: [
        { title: "Without an alias", tone: "bad", lines: ["`function show(s: { name: string; age: number })`", "`function save(s: { name: string; age: number })`", "A new property means a change in every place."] },
        { title: "With an alias", tone: "good", lines: ["`type Student = { name: string; age: number }`", "`function show(s: Student)`", "`function save(s: Student)`", "A new property means a change in one place."] },
      ],
      caption: "The alias is written once and used by its name.",
    },

    { heading: "Syntax" },
    { syntax: "type Name = definition;" },
    {
      table: [
        ["Part", "What it means"],
        ["`type`", "The keyword that starts an alias"],
        ["`Name`", "The name you choose. By habit it starts with a capital letter"],
        ["`=`", "An alias uses `=`, not `:`"],
        ["`definition`", "The type you are naming: an object type, a union, a tuple, an array"],
      ],
    },

    { heading: "A name for an object type" },
    {
      code: `type Student = {
  name: string;
  age: number;
  city?: string;
};

function describe(student: Student): string {
  return student.name + " is " + student.age;
}

const sara: Student = { name: "Sara Khan", age: 20 };
console.log(describe(sara));`,
      output: "Sara Khan is 20",
    },

    { heading: "A name for a union" },
    "An alias is the usual way to name a union of literals. The function below accepts only the three levels.",
    {
      code: `type Level = "beginner" | "middle" | "expert";

function badge(level: Level): string {
  if (level === "expert") return "gold";
  if (level === "middle") return "silver";
  return "bronze";
}

console.log(badge("expert"), badge("beginner"));`,
      output: "gold bronze",
    },

    { heading: "Aliases inside aliases" },
    "One alias can use another. Small types put together describe large data.",
    {
      tree: ["Student", "name", ["courses", ["Course", "title", "fee"]]],
      caption: "A `Student` has a list of courses. Each one is a `Course`.",
    },
    {
      code: `type Course = { title: string; fee: number };
type Student = { name: string; courses: Course[] };

const omar: Student = {
  name: "Omar Ali",
  courses: [
    { title: "TypeScript", fee: 1500 },
    { title: "SQL", fee: 1200 },
  ],
};

let total = 0;
for (const course of omar.courses) {
  total += course.fee;
}
console.log(omar.name, "pays", total);`,
      output: "Omar Ali pays 2700",
    },

    { heading: "Joining object types with &" },
    "`&` joins two object types into one. Read it as \"and\": a `Teacher` must have everything from `Person` and everything from `Contact`.",
    {
      code: `type Person = { name: string };
type Contact = { email: string };
type Teacher = Person & Contact;

const teacher: Teacher = { name: "Ayesha Malik", email: "ayesha@example.com" };
console.log(teacher);`,
      output: "{\"name\":\"Ayesha Malik\",\"email\":\"ayesha@example.com\"}",
    },

    { heading: "What an alias can name" },
    {
      table: [
        ["Alias", "What it names"],
        ["`type Id = string | number`", "A union"],
        ["`type Level = \"beginner\" | \"expert\"`", "A union of literals"],
        ["`type Point = [number, number]`", "A tuple"],
        ["`type Student = { name: string }`", "An object type"],
        ["`type Teacher = Person & Contact`", "Two object types joined"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `type Id: string` with a colon. An alias is made with `=`.",
        "Making two aliases with the same name in one file. TypeScript reports a duplicate.",
        "Using an alias as a value, for example `console.log(Student)`. Types are removed before the code runs, so there is nothing to print.",
        "Thinking an alias makes a new kind of value. `type Id = string` is still a string. The alias is only another name for it.",
      ],
    },
  ],
  code: `// Aliases for an order in a cafe.
// Try: add "huge" to Size and give it a price.
type Size = "small" | "medium" | "large";
type Order = { drink: string; size: Size; sugar?: number };

function price(order: Order): number {
  if (order.size === "small") return 80;
  if (order.size === "medium") return 120;
  return 150;
}

const orders: Order[] = [
  { drink: "tea", size: "small", sugar: 2 },
  { drink: "coffee", size: "large" },
];

for (const order of orders) {
  console.log(order.drink, order.size, price(order));
}`,
  quiz: [
    ask("Which line makes a type alias?", ["`type Id = string | number;`", "`type Id: string | number;`", "`let Id = string | number;`"], 0, "The keyword is `type`, and the name is joined to the type with `=`."),
    ask("Why give an object type a name?", ["It makes the program faster", "The browser needs it", "You write the type once and use the name everywhere"], 2, "One place to read and one place to change."),
    ask("`type Teacher = Person & Contact;` What must a `Teacher` have?", ["The properties of `Person` or of `Contact`", "The properties of both", "No properties"], 1, "`&` means and: everything from both types."),
    ask("What does `console.log(Student)` do when `Student` is a type alias?", ["Prints the type", "Prints `undefined`", "It is an error: a type is not a value"], 2, "Types are removed before the code runs."),
  ],
};

export default lesson;
