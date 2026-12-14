import { ask } from "@/content/ask";

const lesson = {
  id: "inheritance",
  title: "Inheritance",
  minutes: 11,
  body: [
    { definition: "Inheritance lets one class receive the methods and attributes of another class." },
    "The class that gives is the parent. The class that receives is the child. The child can add new things and can replace things it does not want as they are.",

    "Watch Python look for a method. It starts with the child and goes up.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["Puppy", "Dog", "Animal", "object"], note: "`Puppy` inherits from `Dog`, and `Dog` from `Animal`. Only `Animal` has a `speak` method." },
          { cells: ["Puppy", "Dog", "Animal", "object"], mark: ["Puppy"], note: "`p.speak()`: does `Puppy` have `speak`? No." },
          { cells: ["Puppy", "Dog", "Animal", "object"], done: ["Puppy"], mark: ["Dog"], note: "Does `Dog` have `speak`? No." },
          { cells: ["Puppy", "Dog", "Animal", "object"], done: ["Puppy", "Dog"], mark: ["Animal"], note: "`Animal` has `speak`. Python runs it and stops looking." },
          { cells: ["Puppy", "Dog", "Animal", "object"], mark: ["Puppy"], note: "Now `Dog` also has its own `speak`. Start again: `Puppy` has none." },
          { cells: ["Puppy", "Dog", "Animal", "object"], done: ["Puppy"], mark: ["Dog"], note: "`Dog` has `speak`, so Python runs that one. `Animal.speak` is never used. This is called overriding." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "class Child(Parent):\n    def __init__(self, value, extra):\n        super().__init__(value)\n        self.extra = extra" },
    {
      table: [
        ["Part", "What it means"],
        ["`Child(Parent)`", "The child gets everything the parent has"],
        ["`super()`", "A way to reach the parent's methods"],
        ["`super().__init__(value)`", "Lets the parent set up its own attributes"],
        ["`self.extra`", "Something only the child has"],
      ],
    },

    { heading: "Three shapes of inheritance" },
    "The parent is also called the base class, and the child the derived class.",
    {
      table: [
        ["Kind", "Meaning", "Written as"],
        ["Single", "One child, one parent", "`class B(A):`"],
        ["Multiple", "One child, two or more parents", "`class C(A, B):`"],
        ["Multilevel", "A child is the parent of another child", "`B(A)`, then `C(B)`"],
      ],
    },
    { tree: ["Employee", "Programmer"], caption: "Single inheritance" },
    { graph: { nodes: { Camera: [0, 0], Phone: [2, 0], SmartPhone: [1, 1.2] }, edges: [["Camera", "SmartPhone"], ["Phone", "SmartPhone"]], directed: true }, caption: "Multiple inheritance: two parents, one child" },
    { flow: ["Animal", "Pet", "Dog"], caption: "Multilevel inheritance: parent, child, grandchild" },

    { heading: "When to use inheritance" },
    {
      list: [
        "When one thing really is a special kind of another: a cat is an animal.",
        "When several classes would repeat the same code.",
        "To make your own type of error.",
      ],
    },

    { heading: "Examples" },
    "The child can use methods it never defined.",
    {
      code: `class Animal:
    def __init__(self, name):
        self.name = name

    def eat(self):
        return f"{self.name} is eating"

class Cat(Animal):
    def purr(self):
        return f"{self.name} purrs"

cat = Cat("Tofu")
print(cat.eat())
print(cat.purr())`,
      output: "Tofu is eating\nTofu purrs",
    },
    "A child can override a method by defining one with the same name.",
    {
      code: `class Shape:
    def describe(self):
        return f"A shape with area {self.area()}"

    def area(self):
        return 0

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2

print(Shape().describe())
print(Square(4).describe())`,
      output: "A shape with area 0\nA shape with area 16",
    },
    "Use `super()` to keep the parent's work and add to it.",
    {
      code: `class Employee:
    def __init__(self, name, pay):
        self.name = name
        self.pay = pay

class Manager(Employee):
    def __init__(self, name, pay, team_size):
        super().__init__(name, pay)
        self.team_size = team_size

boss = Manager("Muhammad Abdullah", 900, 6)
print(boss.name, boss.pay, boss.team_size)`,
      output: "Muhammad Abdullah 900 6",
    },
    "Your own error type is just a child of `Exception`.",
    {
      code: `class EmptyBasketError(Exception):
    pass

try:
    raise EmptyBasketError("Add something first")
except EmptyBasketError as error:
    print(error)`,
      output: "Add something first",
    },

    "With multiple inheritance, the child gets the methods of both parents. If both have the same method, the parent written first wins.",
    {
      code: `class Camera:
    def photo(self):
        return "Click"

class Phone:
    def call(self):
        return "Ring"

class SmartPhone(Camera, Phone):
    pass

phone = SmartPhone()
print(phone.photo())
print(phone.call())`,
      output: "Click\nRing",
    },
    "In multilevel inheritance, the last child has everything from the whole line.",
    {
      code: `class Animal:
    def breathe(self):
        return "breathing"

class Pet(Animal):
    def play(self):
        return "playing"

class Dog(Pet):
    def bark(self):
        return "woof"

dog = Dog()
print(dog.breathe(), dog.play(), dog.bark())`,
      output: "breathing playing woof",
    },

    { heading: "Inheritance tools" },
    {
      table: [
        ["Code", "What it does"],
        ["`class B(A):`", "`B` inherits from `A`"],
        ["`super().method()`", "Calls the parent's version"],
        ["`isinstance(obj, A)`", "`True` if `obj` is an `A` or a child of `A`"],
        ["`issubclass(B, A)`", "`True` if `B` is `A` or inherits from it"],
        ["`pass`", "An empty body: the child adds nothing"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing a child `__init__` and forgetting `super().__init__()`. The parent's attributes are then missing.",
        "Passing `self` again, as in `super().__init__(self, name)`. `super()` adds it for you.",
        "Using inheritance when one thing only has another. A car has an engine, it is not an engine: store the engine as an attribute.",
      ],
    },
    { note: "Keep family trees shallow. One or two levels are easy to follow, five are not." },

    { heading: "Practice" },
    {
      list: [
        "Make a 2D vector class, then use it to make a 3D vector class.",
        "Make `Pet` from `Animal`, then `Dog` from `Pet`. Give `Dog` a `bark()` method.",
      ],
    },
  ],
  code: `class Vehicle:
    def __init__(self, name, speed):
        self.name = name
        self.speed = speed

    def info(self):
        return f"{self.name} goes {self.speed} km/h"

class Bus(Vehicle):
    def __init__(self, name, speed, seats):
        super().__init__(name, speed)
        self.seats = seats

    def info(self):
        return super().info() + f" and has {self.seats} seats"

print(Vehicle("Bike", 20).info())
print(Bus("City bus", 60, 40).info())
print(isinstance(Bus("Van", 80, 8), Vehicle))`,
  quiz: [
    ask("How do you make `Puppy` inherit from `Dog`?", ["`class Puppy extends Dog:`", "`class Puppy: Dog`", "`class Puppy(Dog):`"], 2, "Put the parent in brackets after the child's name."),
    ask("What is `super()` used for?", ["Calling the parent's methods", "Making code run faster", "Creating a global"], 0, "It reaches the parent class."),
    ask("Parent and child both define `speak()`. Which runs for a child object?", ["The parent's", "The child's", "Both, always"], 1, "The child's method overrides the parent's."),
    ask("What is `isinstance(Cat(), Animal)` if `Cat` inherits from `Animal`?", ["`False`", "`True`", "An error"], 1, "A child object also counts as its parent type."),
  ],
};

export default lesson;
