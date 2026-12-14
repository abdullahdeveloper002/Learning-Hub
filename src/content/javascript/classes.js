import { ask } from "@/content/ask";

const lesson = {
  id: "classes",
  title: "Classes",
  minutes: 11,
  body: [
    { definition: "A class is a plan for making objects that have the same kind of data and methods. Each object made from it is called an instance." },
    "A class is a template for objects. `constructor` sets up each new one, and `extends` builds on another class.",
    "A method is written once in the class and shared by every instance.",

    "Watch two objects share one method.",
    {
      steps: {
        lanes: ["Class (written once)", "Objects made with new"],
        frames: [
          { lanes: [["Dog", "speak()"], []], note: "The class `Dog` holds the method `speak()`. It is written once." },
          { lanes: [["Dog", "speak()"], ["rex"]], mark: ["rex"], note: "`new Dog(\"Rex\")` makes an object. It keeps its own `name`." },
          { lanes: [["Dog", "speak()"], ["rex", "max"]], mark: ["max"], note: "`new Dog(\"Max\")` makes a second object with its own `name`." },
          { lanes: [["Dog", "speak()"], ["rex", "max"]], mark: ["speak()", "rex"], note: "`rex.speak()` does not find `speak` on `rex`, so it uses the one on the class. It returns \"Rex barks\"." },
          { lanes: [["Dog", "speak()"], ["rex", "max"]], mark: ["speak()", "max"], note: "`max.speak()` uses the same method and returns \"Max barks\". The method is shared. Only the data is separate." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "class Name extends Parent {\n  field = value;\n\n  constructor(parameter) {\n    super(parameter);\n    this.property = parameter;\n  }\n\n  method() {\n    return this.property;\n  }\n}\n\nconst object = new Name(argument);" },
    {
      table: [
        ["Part", "What it means"],
        ["`class Name`", "Creates the class. Names usually start with a capital letter"],
        ["`extends Parent`", "Optional. Takes over the methods of another class"],
        ["`field = value`", "A property that every instance starts with"],
        ["`constructor`", "Runs once for each new object"],
        ["`super(...)`", "Runs the parent's constructor"],
        ["`new Name()`", "Makes an instance"],
      ],
    },

    { tree: ["Animal", "Dog", "Monkey"], caption: "Dog and Monkey both extend Animal" },

    { heading: "When to use classes" },
    {
      list: [
        "When you need many objects of the same kind, such as users or game pieces.",
        "When data and the actions on it belong together.",
        "When one kind of thing is a special version of another.",
      ],
    },

    { heading: "Examples" },
    "Each instance has its own data.",
    {
      code: `class Counter {
  count = 0;

  add() {
    this.count += 1;
  }
}

const a = new Counter();
const b = new Counter();
a.add();
a.add();
console.log(a.count, b.count);
console.log(a instanceof Counter);`,
      output: "2 0\ntrue",
    },
    "A `#` makes a field private. A getter is a method that you read like a property.",
    {
      code: `class Account {
  #balance = 0;

  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }

  get balance() {
    return this.#balance;
  }
}

const account = new Account();
account.deposit(50);
account.deposit(-10);
console.log(account.balance);`,
      output: "50",
    },
    "In a child class, `super` reaches the parent. A `static` method is called on the class itself.",
    {
      code: `class Shape {
  constructor(name) {
    this.name = name;
  }
  describe() {
    return "A " + this.name;
  }
}

class Square extends Shape {
  constructor(side) {
    super("square");
    this.side = side;
  }
  describe() {
    return super.describe() + " with side " + this.side;
  }
  static unit() {
    return new Square(1);
  }
}

console.log(new Square(4).describe());
console.log(Square.unit().describe());`,
      output: "A square with side 4\nA square with side 1",
    },

    "A child class can write its own version of a parent method. This is called method overriding. Inside it, `super.method()` still runs the parent's version.",
    {
      code: `class Animal {
  constructor(name) {
    this.name = name;
  }
  run() {
    console.log(this.name + " runs");
  }
}

class Monkey extends Animal {
  hide() {
    console.log(this.name + " hides");
  }
  run() {
    super.run();
    this.hide();
  }
}

new Monkey("Momo").run();`,
      output: "Momo runs\nMomo hides",
    },
    "If a child class has no `constructor`, JavaScript adds one for you that passes every argument to the parent: `constructor(...args) { super(...args); }`. If you write your own, call `super()` before you use `this`.",
    {
      code: `class Animal {
  constructor(name) {
    this.name = name;
  }
}

class Monkey extends Animal {}

const momo = new Monkey("Momo");
console.log(momo.name);
console.log(momo instanceof Monkey, momo instanceof Animal);`,
      output: "Momo\ntrue true",
    },
    "A getter runs when you read a property, and a setter runs when you give it a value, so the setter can check it. Store the real value under another name, such as `_name`.",
    {
      code: `class Person {
  constructor(name) {
    this.name = name; // this calls the setter
  }
  get name() {
    return this._name;
  }
  set name(value) {
    if (value.trim() === "") {
      console.log("A name cannot be empty");
      return;
    }
    this._name = value;
  }
}

const person = new Person("Muhammad Abdullah");
person.name = "   ";
console.log(person.name);`,
      output: "A name cannot be empty\nMuhammad Abdullah",
    },

    { heading: "Class keyword reference" },
    {
      table: [
        ["Keyword", "What it does"],
        ["`class`", "Declares a class"],
        ["`constructor`", "Sets up a new instance"],
        ["`new`", "Creates an instance"],
        ["`extends`", "Inherits from a parent class"],
        ["`super`", "Reaches the parent's constructor or methods"],
        ["`static`", "Belongs to the class, not to instances"],
        ["`get` / `set`", "Methods used like properties"],
        ["`#name`", "A private field or method"],
        ["`instanceof`", "Checks whether an object comes from a class"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `new`. Calling a class like a function throws a `TypeError`.",
        "Using `this` in a child constructor before calling `super()`.",
        "Putting commas between methods. A class body does not use them.",
        "Using a class before the line that declares it.",
        "Giving a getter and the stored property the same name, such as `return this.name` inside `get name()`. It calls itself until the program stops.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Make a `User` class with a constructor and a few methods.",
        "Make a `Complex` class for complex numbers. The constructor sets the real and the imaginary part.",
        "Add a method that adds two complex numbers.",
        "Use getters and setters for the two parts.",
        "Make a `Student` class from a `Human` class and override one method.",
        "Use `instanceof` to check whether a student is also a `Human`.",
      ],
    },
    { note: "If you only need one object, a plain object with `{ }` is simpler than a class." },
  ],
  code: `class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return \`\${this.name} makes a sound\`;
  }
}

class Dog extends Animal {
  speak() {
    return \`\${this.name} barks\`;
  }
}

console.log(new Animal("Generic").speak());
console.log(new Dog("Rex").speak());`,
  quiz: [
    ask("What does `constructor` do?", ["Sets up a new object", "Deletes it"], 0, "It runs when you use `new`."),
    ask("What does `extends` mean?", ["Inherit from a class", "Make it bigger"], 0, "`Dog` gets what `Animal` has."),
    ask("Which keyword creates an instance of a class?", ["`make`", "`class`", "`new`"], 2, "`new Dog(\"Rex\")` builds one object."),
    ask("What must a child constructor call before using `this`?", ["`this()`", "`super()`", "`new()`"], 1, "`super()` runs the parent constructor."),
  ],
};

export default lesson;
