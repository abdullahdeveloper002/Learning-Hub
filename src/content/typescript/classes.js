import { ask } from "@/content/ask";

const lesson = {
  id: "classes",
  title: "Classes",
  minutes: 10,
  body: [
    { definition: "A class is a plan for making objects that hold data and the methods that work on it. TypeScript adds types to the data, and words that say who may use each part." },
    "You know classes from JavaScript. In TypeScript you must list the properties of a class with their types before you use them. The properties declared in a class are called fields. You can also close parts of a class to the outside, so other code cannot break them.",
    {
      layers: ["public", "protected", "private"],
      caption: "`public`: any code. `protected`: the class and its child classes. `private`: only the class itself.",
    },

    { syntax: "class Name {\n  field: Type;\n  private other: Type = value;\n\n  constructor(parameter: Type) {\n    this.field = parameter;\n  }\n\n  method(): ReturnType {\n    ...\n  }\n}" },

    { heading: "Typed fields and a constructor" },
    "A field is declared as `name: Type;`. Give it a starting value with `=`, or set it in the constructor. The constructor runs when you write `new Student(...)`, and its parameters are typed like those of any function.",
    {
      code: `class Student {
  fullName: string;
  marks: number[] = [];

  constructor(fullName: string) {
    this.fullName = fullName;
  }

  addMark(mark: number): void {
    this.marks.push(mark);
  }

  average(): number {
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
  }
}

const sara = new Student("Sara Khan");
sara.addMark(80);
sara.addMark(90);
console.log(sara.fullName, sara.average());`,
      output: "Sara Khan 85",
    },
    "Every field must get a value, at its declaration or in the constructor. If you forget, TypeScript tells you.",
    {
      code: `class Student {
  fullName: string;
  // Error: Property 'fullName' has no initializer and is not definitely assigned in the constructor.
}`,
    },

    { heading: "public, private, protected, readonly" },
    {
      table: [
        ["Word", "Who may use the field or method"],
        ["`public`", "Any code. This is the default, so it is usually not written"],
        ["`private`", "Only code inside this class"],
        ["`protected`", "This class and classes that extend it"],
        ["`readonly`", "Can be read by all, but set only at its declaration or in the constructor"],
      ],
    },
    "Here the balance can only change through `deposit`, which checks the amount first.",
    {
      code: `class Account {
  readonly owner: string;
  private balance: number = 0;

  constructor(owner: string) {
    this.owner = owner;
  }

  deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
    }
  }

  report(): string {
    return this.owner + " has Rs " + this.balance;
  }
}

const account = new Account("Omar Ali");
account.deposit(500);
account.deposit(-100);
console.log(account.report());`,
      output: "Omar Ali has Rs 500",
    },
    {
      code: `class Account {
  readonly owner: string = "Omar Ali";
  private balance: number = 0;
}

const account = new Account();

account.balance = 1000000;
// Error: Property 'balance' is private and only accessible within class 'Account'.

account.owner = "Someone else";
// Error: Cannot assign to 'owner' because it is a read-only property.`,
    },

    { heading: "Parameter properties" },
    "Declaring a field, taking a parameter and copying one to the other is a lot of writing. Put `public`, `private`, `protected` or `readonly` before a constructor parameter, and TypeScript does all three steps for you.",
    {
      code: `class Product {
  constructor(
    public title: string,
    private price: number,
    readonly code: string,
  ) {}

  label(): string {
    return this.title + " (" + this.code + "): Rs " + this.price;
  }
}

const pen = new Product("Pen", 50, "P-101");
console.log(pen.label());
console.log(pen.title);`,
      output: "Pen (P-101): Rs 50\nPen",
    },

    { heading: "implements" },
    "`implements` is a promise that a class has everything an interface asks for. If a method is missing or has the wrong type, the class itself shows an error.",
    {
      code: `interface Printable {
  print(): string;
}

class Invoice implements Printable {
  constructor(private total: number) {}

  print(): string {
    return "Invoice total: Rs " + this.total;
  }
}

class Ticket implements Printable {
  constructor(private seat: string) {}

  print(): string {
    return "Seat " + this.seat;
  }
}

const papers: Printable[] = [new Invoice(1200), new Ticket("B7")];
for (const paper of papers) {
  console.log(paper.print());
}`,
      output: "Invoice total: Rs 1200\nSeat B7",
    },

    { heading: "A short word on abstract" },
    "An `abstract` class is a half-finished parent. You cannot make an object from it with `new`. It can hold finished methods, and `abstract` methods with no body that every child class must write.",
    {
      code: `abstract class Shape {
  abstract area(): number;

  describe(): string {
    return "Area is " + this.area();
  }
}

class Square extends Shape {
  constructor(private side: number) {
    super();
  }

  area(): number {
    return this.side * this.side;
  }
}

console.log(new Square(4).describe());`,
      output: "Area is 16",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `this.something` without declaring the field first. In TypeScript every field is declared in the class.",
        "Thinking `private` hides a field when the program runs. It is checked by TypeScript only. For a field that is hidden in JavaScript too, use a name that starts with `#`, such as `#balance`.",
        "Forgetting the word before a constructor parameter. `constructor(title: string) {}` makes no field. `constructor(public title: string) {}` does.",
        "Thinking `implements` gives the class the methods of the interface. It only checks. You still write every method.",
      ],
    },
  ],
  code: `interface Describable {
  describe(): string;
}

class Course implements Describable {
  private students: string[] = [];

  constructor(
    readonly title: string,
    private seats: number,
  ) {}

  enrol(student: string): boolean {
    if (this.students.length >= this.seats) {
      return false;
    }
    this.students.push(student);
    return true;
  }

  describe(): string {
    return this.title + ": " + this.students.length + " of " + this.seats + " seats taken";
  }
}

// Try: change the seats to 3 and see who gets in.
const course = new Course("TypeScript", 2);
console.log(course.enrol("Sara Khan"));
console.log(course.enrol("Omar Ali"));
console.log(course.enrol("Ayesha Malik"));
console.log(course.describe());`,
  quiz: [
    ask("What does `constructor(public title: string) {}` do?", ["It declares the field `title` and gives it the value passed in", "It only takes a parameter and throws it away", "It makes `title` a global variable"], 0, "A word such as `public` before a parameter makes it a parameter property."),
    ask("Who can use a `private` field?", ["Any code that has the object", "Only code inside the same class", "The class and its child classes"], 1, "`protected` also allows child classes. `private` allows only the class itself."),
    ask("What does `class Invoice implements Printable` do?", ["It copies the methods of `Printable` into `Invoice`", "It makes `Invoice` a child class of `Printable`", "It checks that `Invoice` has everything `Printable` asks for"], 2, "`implements` only checks the shape. The class writes the methods itself."),
    ask("What is true about an `abstract` class?", ["It cannot have methods", "You cannot make an object from it with `new`", "It cannot be extended"], 1, "It is a parent for other classes. Only its finished child classes can be created."),
  ],
};

export default lesson;
