import { ask } from "@/content/ask";

const lesson = {
  id: "object-types",
  title: "Object types",
  minutes: 9,
  body: [
    { definition: "An object type lists the properties an object must have, and the type of each one." },
    "Most data in a program is objects: a student, a product, an order. With an object type, TypeScript catches a missing property, a wrong value and a misspelled name.",
    {
      tree: ["student", ["name", "string"], ["age", "number"], ["city?", "string"]],
      caption: "Each property has a name and a type. The `?` marks a property that may be left out.",
    },

    { heading: "Syntax" },
    { syntax: "{ property: type; optional?: type; readonly fixed: type }" },
    {
      table: [
        ["Part", "What it means"],
        ["`name: string`", "A property that must be there"],
        ["`city?: string`", "An optional property. It may be left out"],
        ["`readonly id: number`", "A property that may not be changed after the object is made"],
        ["`;`", "Separates the properties. A comma works too"],
      ],
    },

    { heading: "A typed object" },
    {
      code: `const student: { name: string; age: number } = {
  name: "Sara Khan",
  age: 20,
};

console.log(student.name, student.age);`,
      output: "Sara Khan 20",
    },
    {
      code: `const student: { name: string; age: number } = {
  name: "Sara Khan",
};
// Error: Property 'age' is missing in type '{ name: string; }' but required in type '{ name: string; age: number; }'.

console.log(student.nam);
// Error: Property 'nam' does not exist on type '{ name: string; age: number; }'. Did you mean 'name'?`,
    },

    { heading: "Optional properties" },
    "An optional property may be `undefined`. Check it before you use it. If you call `student.city.toUpperCase()` without the check, TypeScript reports that `student.city` is possibly `undefined`.",
    {
      code: `function label(student: { name: string; city?: string }) {
  if (student.city) {
    return student.name + " from " + student.city.toUpperCase();
  }
  return student.name;
}

console.log(label({ name: "Ayesha Malik", city: "Karachi" }));
console.log(label({ name: "Omar Ali" }));`,
      output: "Ayesha Malik from KARACHI\nOmar Ali",
    },

    { heading: "readonly properties" },
    {
      code: `const account: { readonly id: number; owner: string } = { id: 7, owner: "Sara Khan" };

account.owner = "Sara K.";
console.log(account);`,
      output: "{\"id\":7,\"owner\":\"Sara K.\"}",
    },
    {
      code: `const account: { readonly id: number; owner: string } = { id: 7, owner: "Sara Khan" };

account.id = 8;
// Error: Cannot assign to 'id' because it is a read-only property.`,
    },

    { heading: "Extra properties" },
    "When you write an object directly where a type is expected, TypeScript also refuses properties that the type does not list. This catches spelling mistakes.",
    {
      code: `const student: { name: string; age: number } = {
  name: "Sara Khan",
  age: 20,
  grade: "A",
  // Error: Object literal may only specify known properties, and 'grade' does not exist in type '{ name: string; age: number; }'.
};`,
    },
    "This check is only for an object written on the spot. An object that is already in a variable may have more properties than the type asks for. TypeScript looks at the shape: are the needed properties there, with the right types?",
    {
      code: `function show(student: { name: string }) {
  console.log(student.name);
}

const sara = { name: "Sara Khan", age: 20 };
show(sara);`,
      output: "Sara Khan",
    },

    { heading: "Index signatures" },
    "Sometimes you do not know the property names in advance, only what kind of values they hold. An index signature describes that. Read `[subject: string]: number` as: any string key, with a number as its value.",
    {
      code: `const marks: { [subject: string]: number } = {};

marks["math"] = 85;
marks["art"] = 92;
console.log(marks, marks["math"]);`,
      output: "{\"math\":85,\"art\":92} 85",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Mixing up a type and a value. `{ name: string }` is a type. `{ name: \"Sara\" }` is a value.",
        "Using an optional property without checking it first.",
        "Thinking `readonly` protects the object while the program runs. It is a check by TypeScript only.",
        "Writing the same long object type in many places. The lesson on type aliases shows how to give it a name.",
      ],
    },
  ],
  code: `// An object type with a readonly and an optional property.
// Try: give Omar a city, or add a \`marks: number\` property.
function card(student: { readonly id: number; name: string; city?: string }) {
  const place = student.city ?? "city not given";
  return "#" + student.id + " " + student.name + " (" + place + ")";
}

console.log(card({ id: 1, name: "Sara Khan", city: "Lahore" }));
console.log(card({ id: 2, name: "Omar Ali" }));`,
  quiz: [
    ask("What does the `?` mean in `{ name: string; city?: string }`?", ["`city` may be any type", "`city` may be left out", "`city` may not be changed"], 1, "`?` makes a property optional."),
    ask("What does `readonly id: number` stop?", ["Reading `id`", "Leaving `id` out", "Giving `id` a new value later"], 2, "A readonly property is set when the object is made and not after."),
    ask("A variable has the type `{ name: string; age: number }`. You write `{ name: \"Sara\", age: 20, grade: \"A\" }` directly into it. What happens?", ["A type error: `grade` is not in the type", "It is fine, extra properties are always allowed", "`grade` is removed"], 0, "An object written on the spot may only have the properties the type lists."),
    ask("What does `{ [key: string]: number }` describe?", ["An array of numbers", "An object with exactly one property named `key`", "An object with any string keys, each holding a number"], 2, "It is an index signature: the names are not known, the value type is."),
  ],
};

export default lesson;
