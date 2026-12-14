import { ask } from "@/content/ask";

const lesson = {
  id: "dataclasses-enums",
  title: "Dataclasses and enums",
  minutes: 10,
  body: [
    { definition: "A dataclass is a class that mostly holds data. Python writes the boring methods for you. An enum is a fixed set of named choices." },
    "A normal class that only stores a few values still needs `__init__`, `__repr__` and `__eq__`. That is a lot of typing. The `@dataclass` decorator writes them from a list of fields. An enum solves a different problem: stopping typing mistakes in values such as `\"done\"` and `\"Done\"`.",
    {
      compare: [
        {
          title: "Normal class",
          tone: "plain",
          lines: ["Write `__init__` and copy every field.", "Write `__repr__` to print it nicely.", "Write `__eq__` to compare two objects.", "About 12 lines for 3 fields."],
        },
        {
          title: "@dataclass",
          tone: "good",
          lines: ["List the fields with their types.", "`__init__`, `__repr__` and `__eq__` are made for you.", "About 4 lines for 3 fields."],
        },
      ],
      caption: "The same idea, with less code",
    },

    { heading: "Syntax" },
    { syntax: "from dataclasses import dataclass, field\n\n@dataclass\nclass Name:\n    field_one: type\n    field_two: type = default\n    items: list[int] = field(default_factory=list)\n\nfrom enum import Enum\n\nclass Colour(Enum):\n    RED = 1\n    GREEN = 2" },
    {
      table: [
        ["Part", "What it means"],
        ["`@dataclass`", "Builds `__init__`, `__repr__` and `__eq__` from the fields"],
        ["`name: str`", "A field. The type is a hint, but the field must have one"],
        ["`= default`", "A value used when none is given"],
        ["`field(default_factory=list)`", "A fresh empty list for each object"],
        ["`frozen=True`", "The object cannot be changed after it is made"],
        ["`Enum`", "A class whose members are the only allowed values"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "Dataclass: for records such as a student, a product or a point.",
        "Enum: for a small fixed set, such as status, level, direction or weekday.",
      ],
    },

    { heading: "Dataclass examples" },
    "Write the fields once. Creating, printing and comparing work at once.",
    {
      code: `from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    age: int
    grades: list[int] = field(default_factory=list)

sara = Student("Sara", 20)
sara.grades.append(90)
print(sara)
print(sara == Student("Sara", 20, [90]))`,
      output: "Student(name='Sara', age=20, grades=[90])\nTrue",
    },
    "Use `field(default_factory=list)` for a list or dictionary. A plain `= []` is refused, because all objects would share one list.",
    {
      cells: ["name", "age", "grades"],
      under: ["str", "int", "list[int]"],
      labels: { 0: "required", 1: "required", 2: "has a default" },
      caption: "The fields of `Student`, in order. This order is also the order of the arguments.",
    },
    "`frozen=True` makes the object read only. It is also hashable, so it can be a dictionary key or live in a set.",
    {
      code: `from dataclasses import dataclass, asdict

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(2, 3)
print(asdict(p))
try:
    p.x = 10
except Exception as error:
    print(type(error).__name__)`,
      output: "{'x': 2, 'y': 3}\nFrozenInstanceError",
    },
    "`__post_init__` runs right after `__init__`. It is a good place to check or fill in values.",
    {
      code: `from dataclasses import dataclass

@dataclass
class Rectangle:
    width: float
    height: float

    def __post_init__(self):
        if self.width <= 0 or self.height <= 0:
            raise ValueError("Sizes must be above zero")

    def area(self):
        return self.width * self.height

print(Rectangle(3, 4).area())`,
      output: "12",
    },

    { heading: "Enum examples" },
    "Each member has a name and a value. Compare members with `is` or `==`.",
    {
      code: `from enum import Enum

class Status(Enum):
    TODO = 1
    DOING = 2
    DONE = 3

task = Status.DONE
print(task)
print(task.name, task.value)
print(Status(2))
print(task is Status.DONE)`,
      output: "Status.DONE\nDONE 3\nStatus.DOING\nTrue",
    },
    "You can loop over an enum. A typo in a member name is an error at once, while a typo in a text such as `\"donee\"` goes unnoticed.",
    {
      code: `for status in Status:
    print(status.value, status.name)

try:
    Status.FINISHED
except AttributeError:
    print("No such status")`,
      output: "1 TODO\n2 DOING\n3 DONE\nNo such status",
    },
    "Dataclasses and enums work well together.",
    {
      code: `from dataclasses import dataclass
from enum import Enum

class Priority(Enum):
    LOW = 1
    HIGH = 2

@dataclass
class Task:
    title: str
    priority: Priority = Priority.LOW

print(Task("Write notes", Priority.HIGH))`,
      output: "Task(title='Write notes', priority=<Priority.HIGH: 2>)",
    },

    { heading: "Words and tools" },
    {
      table: [
        ["Term", "Meaning"],
        ["Field", "One piece of data in a dataclass"],
        ["`asdict(obj)`", "Turns a dataclass object into a dictionary"],
        ["`order=True`", "Lets objects be sorted by their fields"],
        ["Member", "One named choice in an enum"],
        ["`auto()`", "Gives enum members numbers for you"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `grades: list[int] = []`. Use `field(default_factory=list)`.",
        "Putting a field without a default after one with a default. It raises `TypeError`.",
        "Forgetting the field types. A name without a type is not a field.",
        "Comparing an enum with its value: `Status.DONE == 3` is `False`. Compare members, or use `.value`.",
      ],
    },
    { note: "For simple data that needs no methods, a dataclass is easier than a dictionary. Typos in field names are caught early." },

    { heading: "Practice" },
    {
      list: [
        "Make a `Book` dataclass with title, author and pages. Print one.",
        "Add `order=True` and sort a list of books by pages with `sorted`.",
        "Make an enum `Level` with `EASY`, `MEDIUM` and `HARD`, and use it in a game class.",
      ],
    },
  ],
  code: `from dataclasses import dataclass, field
from enum import Enum

class Level(Enum):
    EASY = 1
    HARD = 2

@dataclass
class Player:
    name: str
    level: Level = Level.EASY
    scores: list[int] = field(default_factory=list)

    def best(self):
        return max(self.scores, default=0)

player = Player("Ali")
player.scores += [40, 75, 60]
print(player)
print("Best:", player.best())`,
  quiz: [
    ask("What does `@dataclass` write for you?", ["`__init__`, `__repr__` and `__eq__`", "A database", "The whole program"], 0, "These are the methods a plain data class needs."),
    ask("How do you give a dataclass field an empty list as default?", ["`items: list = []`", "`items: list = field(default_factory=list)`", "`items = list`"], 1, "Each object then gets its own new list."),
    ask("What does `frozen=True` do?", ["The object cannot be changed after it is made", "It deletes the object", "It makes the class faster"], 0, "Changing a field raises an error."),
    ask("What is an enum good for?", ["A fixed set of named choices", "Reading files", "Making loops faster"], 0, "It prevents typing mistakes in values such as statuses."),
  ],
};

export default lesson;
