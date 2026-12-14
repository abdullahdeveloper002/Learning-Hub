import { ask } from "@/content/ask";

const lesson = {
  id: "classes",
  title: "Classes and objects",
  minutes: 12,
  body: [
    { definition: "A class is a plan for making objects. An object holds its own data and has functions that work with that data." },
    "From one class you can make many objects. A function inside a class is called a method. A value stored on an object is called an attribute.",

    { heading: "Object-oriented programming" },
    "Solving a problem by making objects is called object-oriented programming, or OOP. You write the code once in a class and reuse it. This follows the DRY rule: do not repeat yourself.",
    {
      table: [
        ["Idea", "Meaning"],
        ["Abstraction", "You use a method without knowing how it works inside"],
        ["Encapsulation", "Data and the methods that use it are kept together in one object"],
      ],
    },
    "To design a class, look at the words in the problem.",
    {
      table: [
        ["In the problem", "In the code", "Example"],
        ["Noun", "Class", "`Employee`"],
        ["Describing word or detail", "Attribute", "`name`, `age`, `salary`"],
        ["Verb", "Method", "`get_salary()`, `give_raise()`"],
      ],
    },

    "Watch objects being made from one class.",
    {
      steps: {
        lanes: ["Class", "Objects"],
        frames: [
          { lanes: [["Dog"], []], note: "`class Dog:` is the plan. No dog exists yet." },
          { lanes: [["Dog"], ["Rex"]], mark: ["Rex"], note: "`d1 = Dog(\"Rex\")` builds an object from the plan." },
          { lanes: [["Dog"], ["Rex", "Mia"]], mark: ["Mia"], note: "`d2 = Dog(\"Mia\")` builds a second object. Each object keeps its own name." },
          { lanes: [["Dog"], ["Rex", "Mia"]], mark: ["Rex"], note: "`d1.speak()` runs the method on Rex. Inside it, `self` is Rex." },
          { lanes: [["Dog"], ["Rex", "Mia"]], mark: ["Mia"], note: "`d2.speak()` uses the same plan, but now `self` is Mia." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "class Name:\n    def __init__(self, value):\n        self.value = value\n\n    def method(self):\n        return self.value\n\nthing = Name(value)" },
    {
      table: [
        ["Part", "What it means"],
        ["`class Name:`", "Defines the plan. Class names start with a capital"],
        ["`__init__`", "Runs when a new object is made, to set it up"],
        ["`self`", "The object itself. It is the first parameter of a method"],
        ["`self.value`", "An attribute stored on this object"],
        ["`Name(value)`", "Makes a new object. You do not pass `self`"],
      ],
    },

    { tree: ["Student", "Abdullah", "Sara", "Max"], caption: "One Student class, three objects. Each object has its own data." },

    { heading: "When to use a class" },
    {
      list: [
        "When some data and the actions on it belong together.",
        "When you need many things of the same kind, such as accounts or players.",
        "When a dictionary with extra functions around it is getting messy.",
      ],
    },

    { heading: "Examples" },
    "Each object keeps its own values.",
    {
      code: `class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        return f"{self.name} says woof"

first = Dog("Rex")
second = Dog("Luna")
print(first.bark())
print(second.bark())`,
      output: "Rex says woof\nLuna says woof",
    },
    "Methods can change the data of the object.",
    {
      code: `class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

account = Account("Muhammad Abdullah")
account.deposit(50)
account.deposit(25)
print(account.owner, account.balance)`,
      output: "Muhammad Abdullah 75",
    },
    "Add `__str__` to choose what `print()` shows for an object.",
    {
      code: `class Book:
    def __init__(self, title, pages):
        self.title = title
        self.pages = pages

    def __str__(self):
        return f"{self.title} ({self.pages} pages)"

print(Book("Sea Stories", 180))`,
      output: "Sea Stories (180 pages)",
    },

    { heading: "Class and object attributes" },
    "A value written directly in the class is shared by all objects.",
    {
      code: `class Student:
    school = "City School"

    def __init__(self, name):
        self.name = name

a = Student("Abdullah")
b = Student("Max")
print(a.school, "-", a.name)
print(b.school, "-", b.name)`,
      output: "City School - Abdullah\nCity School - Max",
    },
    {
      table: [
        ["Word", "Meaning", "Example"],
        ["Class", "The plan", "`Student`"],
        ["Object", "One thing made from the plan", "`a = Student(\"Abdullah\")`"],
        ["Attribute", "Data on an object or class", "`a.name`"],
        ["Method", "A function that belongs to a class", "`account.deposit(5)`"],
        ["`__init__`", "Sets up a new object", "Called by `Student(\"Abdullah\")`"],
        ["`__str__`", "Text form of an object", "Used by `print(a)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `self` in a method. Calling it then gives a `TypeError`.",
        "Writing `name = name` in `__init__` instead of `self.name = name`. Nothing is saved.",
        "Using a list as a class attribute. All objects then share the same list.",
        "Writing `_init_` with one underscore. It needs two on each side.",
      ],
    },
    { note: "An attribute whose name starts with `_` is meant for use inside the class only. Python does not block access, it is an agreement." },

    { heading: "Practice" },
    {
      list: [
        "Make a `Programmer` class that stores details of programmers at one company.",
        "Make a `Calculator` class that gives the square, cube and square root of a number.",
        "Make a `Train` class with methods to book a ticket, show the free seats and show the fare.",
      ],
    },
  ],
  code: `class Player:
    def __init__(self, name):
        self.name = name
        self.points = 0

    def score(self, amount):
        self.points += amount

    def __str__(self):
        return f"{self.name}: {self.points}"

one = Player("Abdullah")
two = Player("Leo")

one.score(10)
two.score(4)
one.score(5)

print(one)
print(two)`,
  quiz: [
    ask("What is `self`?", ["The class name", "The object the method is working on", "A global variable"], 1, "Python passes the object in as the first argument."),
    ask("When does `__init__` run?", ["When a new object is made", "When the program ends", "Every time a method is called"], 0, "It sets up the new object."),
    ask("How do you make an object from the class `Car`?", ["`new Car()`", "`Car.new`", "`Car()`"], 2, "Call the class like a function. Python has no `new` keyword."),
    ask("Which method controls what `print(obj)` shows?", ["`__print__`", "`__init__`", "`__str__`"], 2, "`print()` uses the text returned by `__str__`."),
  ],
};

export default lesson;
