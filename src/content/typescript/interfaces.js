import { ask } from "@/content/ask";

const lesson = {
  id: "interfaces",
  title: "Interfaces",
  minutes: 8,
  body: [
    { definition: "An interface is a named description of the shape of an object: its properties and its methods." },
    "An interface does the same job as an alias for an object type. It is written a little differently, and it can build on another interface with `extends`. You will see interfaces in almost every TypeScript project.",
    {
      tree: ["Person", "Student", "Teacher"],
      caption: "`Student` and `Teacher` extend `Person`. Each gets the properties of `Person` and adds its own.",
    },

    { heading: "Syntax" },
    { syntax: "interface Name {\n  property: type;\n  optional?: type;\n  method(parameter: type): returnType;\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`interface Name`", "Starts the interface. There is no `=` after the name"],
        ["`property: type;`", "A property that must be there"],
        ["`optional?: type;`", "A property that may be left out"],
        ["`method(...): returnType;`", "A function the object must have, with its parameters and return type"],
      ],
    },

    { heading: "A first interface" },
    {
      code: `interface Student {
  name: string;
  age: number;
}

const sara: Student = { name: "Sara Khan", age: 20 };
console.log(sara.name, sara.age);`,
      output: "Sara Khan 20",
    },

    { heading: "Optional and readonly members" },
    "`?` and `readonly` work as they do in any object type. Here `teacher` is left out at first and added later. `code` can never be changed.",
    {
      code: `interface Course {
  readonly code: string;
  title: string;
  teacher?: string;
}

const course: Course = { code: "TS-101", title: "TypeScript" };
course.teacher = "Ayesha Malik";

console.log(course);`,
      output: "{\"code\":\"TS-101\",\"title\":\"TypeScript\",\"teacher\":\"Ayesha Malik\"}",
    },

    { heading: "Methods" },
    "An interface can say which functions the object has. In the object below, `amount` needs no annotation. TypeScript takes its type from the interface.",
    {
      code: `interface Counter {
  count: number;
  add(amount: number): void;
  report(): string;
}

const counter: Counter = {
  count: 0,
  add(amount) {
    this.count += amount;
  },
  report() {
    return "Count is " + this.count;
  },
};

counter.add(5);
counter.add(2);
console.log(counter.report());`,
      output: "Count is 7",
    },

    { heading: "extends" },
    "`extends` makes a new interface from an old one. The new one has every member of the old one, plus its own.",
    {
      code: `interface Person {
  name: string;
  city: string;
}

interface Teacher extends Person {
  subject: string;
}

function greet(person: Person): string {
  return "Hello " + person.name + " from " + person.city;
}

const teacher: Teacher = { name: "Ayesha Malik", city: "Karachi", subject: "Math" };
console.log(greet(teacher));
console.log(teacher.subject);`,
      output: "Hello Ayesha Malik from Karachi\nMath",
    },
    "`greet` asks for a `Person`. A `Teacher` has everything a `Person` has, so it is accepted. An object that leaves out an inherited property is an error.",
    {
      code: `interface Person {
  name: string;
  city: string;
}

interface Teacher extends Person {
  subject: string;
}

const teacher: Teacher = { name: "Ayesha Malik", subject: "Math" };
// Error: Property 'city' is missing in type '{ name: string; subject: string; }' but required in type 'Teacher'.`,
    },
    "An interface can extend more than one interface. Separate the names with commas: `interface Monitor extends Student, Helper`.",

    { heading: "Members at a glance" },
    {
      table: [
        ["Member", "Example"],
        ["Property", "`name: string;`"],
        ["Optional property", "`email?: string;`"],
        ["Readonly property", "`readonly id: number;`"],
        ["Method", "`report(): string;`"],
        ["Building on another interface", "`interface Teacher extends Person { }`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `interface Student = { ... }`. An interface has no `=`.",
        "Using an interface for something that is not an object, such as a union. `string | number` needs a `type` alias.",
        "Forgetting the inherited properties when you make the object. A `Teacher` needs `name` and `city` too.",
        "Thinking an interface makes an object. It only describes one. You still write the object yourself.",
      ],
    },
    { note: "Like every type, an interface is removed before the code runs. It leaves nothing in the JavaScript." },
  ],
  code: `// A Student extends a Person and has a method.
// Try: add an optional \`email?: string\` to Person, give Omar one and print it.
interface Person {
  name: string;
  city: string;
}

interface Student extends Person {
  marks: number[];
  average(): number;
}

const omar: Student = {
  name: "Omar Ali",
  city: "Lahore",
  marks: [70, 80, 90],
  average() {
    let total = 0;
    for (const mark of this.marks) {
      total += mark;
    }
    return total / this.marks.length;
  },
};

console.log(omar.name, "from", omar.city);
console.log("Average:", omar.average());`,
  quiz: [
    ask("Which line starts an interface correctly?", ["`interface Student = {`", "`interface Student {`", "`interface: Student {`"], 1, "An interface has no `=` and no colon after the keyword."),
    ask("`interface Teacher extends Person { subject: string; }` What does a `Teacher` object need?", ["Only `subject`", "Only the members of `Person`", "The members of `Person` and `subject`"], 2, "`extends` copies every member of `Person` and adds the new ones."),
    ask("How does an interface say that an object has a function `report` that returns text?", ["`report(): string;`", "`report = string;`", "`function report: string;`"], 0, "A method is written with its parameters in brackets and then the return type."),
    ask("Can an interface describe `string | number`?", ["Yes, with `extends`", "No, an interface describes an object. Use a `type` alias", "Yes, with `?`"], 1, "Unions are named with `type`."),
  ],
};

export default lesson;
