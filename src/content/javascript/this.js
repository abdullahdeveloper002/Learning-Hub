import { ask } from "@/content/ask";

const lesson = {
  id: "this",
  title: "The this keyword",
  minutes: 7,
  body: [
    { definition: "`this` is a keyword that refers to an object. Which object it is depends on how the function is called." },
    "Inside a method, `this` means the object the method was called on.",

    {
      compare: [
        { title: "dog.speak()", tone: "good", lines: ["`this` is `dog`"] },
        { title: "cat.speak()", tone: "good", lines: ["`this` is `cat`"] },
        { title: "const f = dog.speak; f()", tone: "bad", lines: ["`this` is lost"] },
      ],
      caption: "`this` is decided by how the function is called, not by where it is written.",
    },
    "An arrow function has no `this` of its own. It uses the one from the code around it.",

    "Watch what `this` is for three calls.",
    {
      steps: {
        lanes: ["The call", "this is"],
        frames: [
          { lanes: [["dog.speak()"], ["dog"]], mark: ["dog"], note: "`dog.speak()` has `dog` before the dot, so inside `speak`, `this` is `dog`." },
          { lanes: [["cat.speak()"], ["cat"]], mark: ["cat"], note: "`cat.speak()` has `cat` before the dot, so `this` is `cat`. It is the same function with a different `this`." },
          { lanes: [["f()"], ["undefined"]], mark: ["undefined"], note: "`const f = dog.speak; f()` has nothing before the dot. `this` is lost. In strict code and in modules it is `undefined`." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const object = {\n  value: 1,\n  method() {\n    return this.value;\n  },\n};\n\nobject.method();\n\nfunc.call(thisValue, arg1);\nconst bound = func.bind(thisValue);" },
    {
      table: [
        ["Part", "What it means"],
        ["`this.value`", "The property `value` of the current object"],
        ["`object.method()`", "The object before the dot becomes `this`"],
        ["`call(thisValue, arg1)`", "Runs the function now with the `this` you choose"],
        ["`bind(thisValue)`", "Makes a new function with `this` fixed"],
      ],
    },

    { heading: "When to use this" },
    {
      list: [
        "In object methods that need the object's own data.",
        "In classes, to set and read the properties of each new object.",
        "To share one function between several objects.",
      ],
    },

    { heading: "Examples" },
    "The same function gives a different result for each object that calls it.",
    {
      code: `function intro() {
  return "I am " + this.name;
}

const cat = { name: "Milo", intro };
const dog = { name: "Fido", intro };
console.log(cat.intro());
console.log(dog.intro());`,
      output: "I am Milo\nI am Fido",
    },
    "A method that is passed around on its own loses its object. `bind` fixes `this`.",
    {
      code: `const user = {
  name: "Noor",
  greet() {
    return "Hello, " + this.name;
  },
};

const greet = user.greet.bind(user);
console.log(greet());`,
      output: "Hello, Noor",
    },
    "`call` and `apply` run a function with a chosen `this`. `apply` takes the arguments as an array.",
    {
      code: `function price(amount, unit) {
  return this.item + " costs " + amount + " " + unit;
}

const product = { item: "Tea" };
console.log(price.call(product, 3, "euros"));
console.log(price.apply(product, [4, "dollars"]));`,
      output: "Tea costs 3 euros\nTea costs 4 dollars",
    },

    { heading: "What this refers to" },
    {
      table: [
        ["How the code runs", "What this is"],
        ["`object.method()`", "`object`"],
        ["`new Thing()`", "The new object being built"],
        ["`func.call(x)`, `func.apply(x)`, `func.bind(x)`", "`x`"],
        ["A plain call, `func()`, in strict mode", "`undefined`"],
        ["A plain call outside strict mode", "The global object"],
        ["An arrow function", "The same `this` as the surrounding code"],
        ["A normal function used as an event listener", "The element that has the listener"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing an object method as an arrow function. It does not receive the object as `this`.",
        "Passing `user.greet` to a timer or event. Use `() => user.greet()` or `bind`.",
        "Using a normal function as a callback inside a method and expecting the same `this`. Use an arrow function there.",
      ],
    },
    { note: "To find `this`, look at where the function is called, not where it is written. Arrow functions are the exception." },
  ],
  code: `const player = {
  name: "Sam",
  score: 3,
  describe() {
    return \`\${this.name} has \${this.score}\`;
  },
  list(items) {
    return items.map((item) => \`\${this.name}: \${item}\`);
  },
};

console.log(player.describe());
console.log(player.list(["key", "map"]));`,
  quiz: [
    ask("In `player.describe()`, what is `this`?", ["`player`", "`describe`"], 0, "It is the object before the dot."),
    ask("Does an arrow function have its own `this`?", ["No", "Yes"], 0, "It borrows the surrounding one."),
    ask("What does `bind` return?", ["The result of calling the function", "The object", "A new function with `this` fixed"], 2, "`bind` does not call the function."),
    ask("What is `this` in `dog.bark()`?", ["`bark`", "`dog`", "The whole program"], 1, "It is the object before the dot."),
  ],
};

export default lesson;
