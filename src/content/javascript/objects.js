import { ask } from "@/content/ask";

const lesson = {
  id: "objects",
  title: "Objects",
  minutes: 7,
  body: [
    { definition: "An object is a value that holds related data as pairs of a name and a value. Each pair is called a property, and its name is called a key." },
    "An object groups values under named keys. Read them with a dot, `user.name`, or brackets, `user[\"name\"]`.",

    {
      tree: ["user", "name", "age", ["address", "city", "zip"]],
      caption: "An object is a tree of keys. `user.address.city` follows one path down the tree.",
    },
    "A function stored in an object is called a method. Destructuring pulls values out into variables in one line.",

    "Watch an object change as you add, change and delete properties.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["name: Ana", "age: 20"], note: "`const user = { name: \"Ana\", age: 20 }` makes an object with two properties." },
          { cells: ["name: Ana", "age: 21"], mark: ["age: 21"], note: "`user.age = 21` changes the value of an existing property." },
          { cells: ["name: Ana", "age: 21", "city: Rome"], mark: ["city: Rome"], note: "`user.city = \"Rome\"` adds a new property." },
          { cells: ["age: 21", "city: Rome"], note: "`delete user.name` removes a property." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const object = {\n  key: value,\n  method() {\n    return this.key;\n  },\n};\n\nobject.key\nobject[\"key\"]\nobject.method()" },
    {
      table: [
        ["Part", "What it means"],
        ["`{ }`", "Creates the object"],
        ["`key: value`", "A property. Commas separate properties"],
        ["`method()`", "A function that belongs to the object"],
        ["`this`", "Inside a method, the object itself"],
        ["`object.key`", "Reads or changes a property"],
        ["`object[\"key\"]`", "The same, with the key given as a string"],
      ],
    },

    { heading: "When to use objects" },
    {
      list: [
        "To describe one thing with several details, such as a user or a product.",
        "To look up a value by its name.",
        "To keep data and the functions that use it together.",
        "To send or receive data as JSON.",
      ],
    },

    { heading: "Examples" },
    "You can add, change and remove properties after the object is made.",
    {
      code: `const car = { brand: "Fiat" };
car.year = 2020;
car.brand = "Honda";
console.log(car);
delete car.year;
console.log(car);`,
      output: `{"brand":"Honda","year":2020}\n{"brand":"Honda"}`,
    },
    "Use brackets when the key is stored in a variable.",
    {
      code: `const stock = { apples: 5, pears: 2 };
const wanted = "pears";
console.log(stock[wanted]);
console.log(stock.wanted);`,
      output: "2\nundefined",
    },
    "`Object.entries` gives each key with its value. `?.` stops safely when something is missing.",
    {
      code: `const marks = { math: 80, art: 95 };
for (const [subject, mark] of Object.entries(marks)) {
  console.log(subject, mark);
}

const user = {};
console.log(user.address?.city);`,
      output: "math 80\nart 95\nundefined",
    },

    { heading: "Object tools reference" },
    {
      table: [
        ["Write this", "What it does"],
        ["`Object.keys(obj)`", "An array of the keys"],
        ["`Object.values(obj)`", "An array of the values"],
        ["`Object.entries(obj)`", "An array of `[key, value]` pairs"],
        ["`\"key\" in obj`", "`true` if the property exists"],
        ["`delete obj.key`", "Removes a property"],
        ["`obj?.key`", "`undefined` instead of an error when `obj` is `null` or `undefined`"],
        ["`{ ...obj }`", "A shallow copy"],
        ["`Object.assign(target, source)`", "Copies properties into `target`"],
        ["`Object.freeze(obj)`", "Stops changes to its own properties"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `obj.name` when the key is in the variable `name`. Write `obj[name]`.",
        "Writing `const copy = obj`. Both names point to the same object.",
        "Reading a property of `undefined`, such as `user.address.city` when there is no address. This throws a `TypeError`.",
        "Using `=` instead of `:` inside the braces.",
      ],
    },
    { note: "When a variable has the same name as the key, you can write it once: `{ name }` means `{ name: name }`." },
  ],
  code: `const user = {
  name: "Muhammad Abdullah",
  skills: ["math", "code"],
  hello() {
    return "Hi, I'm " + this.name;
  },
};

console.log(user.name);
console.log(user.hello());

const { name, skills } = user;
console.log(name, skills.length);
console.log(Object.keys(user));`,
  quiz: [
    ask("How do you read the `name` key of `user`?", ["`user->name`", "`user.name`", "`user:name`"], 1, "Use a dot or brackets."),
    ask("What is a function inside an object called?", ["A method", "A key", "A loop"], 0, "`hello()` above is a method."),
    ask("What does `Object.keys({ a: 1, b: 2 })` give?", ["`[1, 2]`", "`2`", "`[\"a\", \"b\"]`"], 2, "It lists the key names as strings."),
    ask("The key name is in a variable `k`. How do you read it?", ["`obj.k`", "`obj[k]`", "`obj[\"k\"]`"], 1, "Brackets use the value inside the variable."),
  ],
};

export default lesson;
