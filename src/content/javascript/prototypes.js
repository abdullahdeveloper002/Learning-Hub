import { ask } from "@/content/ask";

const lesson = {
  id: "prototypes",
  title: "Prototypes",
  minutes: 8,
  body: [
    { definition: "Every object has a hidden link to another object, called its prototype. When a property is missing on the object, JavaScript looks for it on the prototype." },
    "Programs often start with one thing and extend it. An admin is a user with a few extra powers. With prototypes, the admin object can use everything the user object has without copying it. This is called prototypal inheritance.",
    "In the language rules the hidden link is written `[[Prototype]]`. It points to another object or is `null`.",
    { flow: ["rabbit", "animal", "Object.prototype", "null"], caption: "The prototype chain: JavaScript searches from the first to the last" },

    "Watch how JavaScript searches the chain for a property.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["rabbit", "animal", "Object", "null"], labels: { look: 0 }, mark: ["rabbit"], note: "`rabbit.jumps`: JavaScript looks at `rabbit` first. It has `jumps`, so the search ends." },
          { cells: ["rabbit", "animal", "Object", "null"], labels: { look: 0 }, mark: ["rabbit"], note: "`rabbit.eats`: `rabbit` has no `eats` of its own. JavaScript follows the hidden link to the next object." },
          { cells: ["rabbit", "animal", "Object", "null"], labels: { look: 1 }, mark: ["animal"], done: ["rabbit"], note: "`animal` has `eats`, so the search ends and the answer is true." },
          { cells: ["rabbit", "animal", "Object", "null"], labels: { look: 2 }, mark: ["Object"], done: ["rabbit", "animal"], note: "`rabbit.fly`: not on `rabbit`, not on `animal`. Next is `Object.prototype` (shown here as Object). It is not there either." },
          { cells: ["rabbit", "animal", "Object", "null"], labels: { look: 3 }, mark: ["null"], done: ["rabbit", "animal", "Object"], note: "The chain ends at `null`. The property was not found anywhere, so the answer is `undefined`." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const child = Object.create(parent);\nconst child2 = { __proto__: parent, extra: 1 };\n\nObject.getPrototypeOf(child);" },
    {
      table: [
        ["Part", "What it means"],
        ["`Object.create(parent)`", "A new object whose prototype is `parent`"],
        ["`__proto__: parent`", "Sets the prototype inside `{ }`"],
        ["`Object.getPrototypeOf(obj)`", "Reads the prototype"],
      ],
    },

    { heading: "When prototypes matter" },
    {
      list: [
        "To understand how classes work underneath.",
        "To see why every array has `push` and every string has `trim`: the methods live on a prototype.",
        "To share methods between many objects without copying them.",
      ],
    },

    { heading: "Examples" },
    "An own property wins over the one on the prototype.",
    {
      code: `const user = {
  role: "member",
  greet() {
    return "Hi, " + this.name;
  },
};

const admin = Object.create(user);
admin.name = "Muhammad Abdullah";
admin.role = "admin";

console.log(admin.greet());
console.log(admin.role, user.role);
console.log(Object.getPrototypeOf(admin) === user);`,
      output: "Hi, Muhammad Abdullah\nadmin member\ntrue",
    },
    "A method that is found on the prototype still runs for the object you called it on, so `this` is that object. Inherited properties are not among the object's own keys.",
    {
      code: `const animal = {
  eats: true,
  walk() {
    return "walking";
  },
};

const rabbit = { __proto__: animal, jumps: true };

console.log(rabbit.eats, rabbit.walk());
console.log(Object.keys(rabbit));
console.log("eats" in rabbit, Object.hasOwn(rabbit, "eats"));`,
      output: `true walking\n["jumps"]\ntrue false`,
    },
    "Classes use the same system. Methods of a class are stored once, on its `prototype` property.",
    {
      code: `class Dog {
  bark() {
    return "Woof";
  }
}

const rex = new Dog();
console.log(Object.getPrototypeOf(rex) === Dog.prototype);
console.log(Object.hasOwn(rex, "bark"), Object.hasOwn(Dog.prototype, "bark"));`,
      output: "true\nfalse true",
    },

    { heading: "Prototype reference" },
    {
      table: [
        ["Write this", "What it does"],
        ["`Object.create(proto)`", "Makes an object with that prototype"],
        ["`Object.getPrototypeOf(obj)`", "Gives the prototype"],
        ["`Object.setPrototypeOf(obj, proto)`", "Changes it. This is slow, so avoid it"],
        ["`Object.hasOwn(obj, key)`", "Is the property on the object itself?"],
        ["`key in obj`", "Is it on the object or anywhere up the chain?"],
        ["`Constructor.prototype`", "The prototype given to objects made with `new`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking the properties are copied. They are looked up each time they are read.",
        "Mixing up `Dog.prototype` with the prototype of `Dog` itself.",
        "Expecting a write to change the prototype. `admin.role = \"admin\"` adds a property to `admin`.",
      ],
    },
    { note: "You will see `obj.__proto__` in older code. `Object.getPrototypeOf(obj)` is the modern way to read the prototype." },
  ],
  code: `const user = {
  login() {
    return this.name + " logged in";
  },
};

const admin = { __proto__: user, name: "Admin" };
const guest = { __proto__: user, name: "Guest" };

console.log(admin.login());
console.log(guest.login());
console.log(Object.keys(admin));`,
  quiz: [
    ask("Where does JavaScript look when a property is missing on an object?", ["In every other object", "On its prototype", "Nowhere, it is an error"], 1, "It follows the prototype chain."),
    ask("What does `Object.create(user)` make?", ["A copy of `user`", "A new object with `user` as its prototype", "A class"], 1, "Nothing is copied."),
    ask("What is at the end of a prototype chain?", ["`null`", "`undefined`", "`0`"], 0, "`Object.prototype` has `null` as its prototype."),
    ask("If an object and its prototype both have `role`, which one is read?", ["The prototype's", "Both", "The object's own"], 2, "The search stops at the first match."),
  ],
};

export default lesson;
