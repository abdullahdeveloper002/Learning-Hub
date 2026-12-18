import { ask } from "@/content/ask";

const lesson = {
  id: "interfaces-vs-types",
  title: "Interface or type?",
  minutes: 6,
  body: [
    { definition: "`interface` and `type` can both give a name to the shape of an object. They differ in a few places: a `type` can name any type, and an `interface` can be extended and declared more than once." },
    "For a plain object the two give the same result. TypeScript compares shapes, not names. So an object that fits one also fits the other.",
    {
      code: `interface StudentA {
  name: string;
  age: number;
}

type StudentB = {
  name: string;
  age: number;
};

const a: StudentA = { name: "Sara Khan", age: 20 };
const b: StudentB = a;

console.log(b.name, b.age);`,
      output: "Sara Khan 20",
    },
    {
      compare: [
        { title: "Only a type can", lines: ["Name a union: `string | number`", "Name a tuple: `[number, number]`", "Give another name to `string` or `number`"] },
        { title: "Only an interface can", lines: ["Be declared twice. The two parts join into one."] },
      ],
      caption: "Everything else, both can do.",
    },

    { heading: "What only a type can do" },
    "An interface always describes an object. A union, a tuple or a simple type needs `type`.",
    {
      code: `type Id = string | number;
type Point = [number, number];

const id: Id = "A-17";
const corner: Point = [10, 20];

console.log(id, corner);`,
      output: "A-17 [10,20]",
    },

    { heading: "Building on another shape" },
    "Both can add to a shape that exists. An interface uses `extends`. A type uses `&`. The result is the same.",
    {
      code: `interface Person {
  name: string;
}
interface Student extends Person {
  roll: number;
}

type PersonT = { name: string };
type StudentT = PersonT & { roll: number };

const one: Student = { name: "Omar Ali", roll: 7 };
const two: StudentT = one;

console.log(two);`,
      output: "{\"name\":\"Omar Ali\",\"roll\":7}",
    },

    { heading: "Declaring twice" },
    "Two interfaces with the same name join into one. This is called declaration merging. Libraries use it so that you can add your own properties to their types.",
    {
      code: `interface Settings {
  theme: string;
}
interface Settings {
  fontSize: number;
}

const settings: Settings = { theme: "dark", fontSize: 16 };
console.log(settings);`,
      output: "{\"theme\":\"dark\",\"fontSize\":16}",
    },
    "A `type` cannot do this. Two aliases with the same name are an error.",
    {
      code: `type Settings = { theme: string };
type Settings = { fontSize: number };
// Error: Duplicate identifier 'Settings'.`,
    },

    { heading: "Side by side" },
    {
      table: [
        ["What you want", "interface", "type"],
        ["Describe an object", "Yes", "Yes"],
        ["Name a union or a tuple", "No", "Yes"],
        ["Give another name to `string`", "No", "Yes"],
        ["Add to another shape", "`extends`", "`&`"],
        ["Declare twice and join", "Yes", "No, it is an error"],
        ["Exists when the code runs", "No", "No"],
      ],
    },

    { heading: "A rule of thumb" },
    {
      list: [
        "The shape of an object, such as a student, a product or the settings of a page: use `interface`.",
        "Everything else, such as a union, a tuple or a short name for another type: use `type`.",
        "In a project that already has a habit, follow the habit. Doing it the same way everywhere matters more than which one you pick.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Trying to write a union as an interface. `interface Id = string | number` is not valid. Use `type`.",
        "Giving an interface the name of one that is already in the file. The second does not replace the first. The two join, and that may not be what you wanted.",
        "Spending a long time on the choice. For an object the result is the same.",
      ],
    },
    { note: "You can mix them. An interface can extend an alias of an object type, and `&` can join interfaces." },
  ],
  code: `// The rule of thumb: interface for object shapes, type for the rest.
// Try: add "expert" to Level, then make a second student.
type Level = "beginner" | "middle";
type Marks = [number, number];

interface Person {
  name: string;
}

interface Student extends Person {
  level: Level;
  marks: Marks;
}

const sara: Student = { name: "Sara Khan", level: "middle", marks: [85, 92] };

console.log(sara.name, sara.level);
console.log("Total:", sara.marks[0] + sara.marks[1]);`,
  quiz: [
    ask("Which one can give a name to `string | number`?", ["Only `interface`", "Both", "Only `type`"], 2, "An interface always describes an object. A union needs `type`."),
    ask("What happens when two interfaces in a file have the same name?", ["They join into one interface", "An error: duplicate identifier", "The second replaces the first"], 0, "This is declaration merging. Two `type` aliases with one name would be an error."),
    ask("How does a `type` add properties to another object type?", ["With `extends`", "With `&`", "With `+`"], 1, "`type StudentT = PersonT & { roll: number }` has the properties of both."),
    ask("Which rule of thumb does this lesson give?", ["`type` for objects, `interface` for unions", "Never use `interface`", "`interface` for object shapes, `type` for everything else"], 2, "And inside a project, follow the habit that is already there."),
  ],
};

export default lesson;
