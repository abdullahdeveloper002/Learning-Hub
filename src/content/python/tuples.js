import { ask } from "@/content/ask";

const lesson = {
  id: "tuples",
  title: "Tuples",
  minutes: 7,
  body: [
    { definition: "A tuple holds several values in order, like a list, but it cannot be changed after it is made." },
    "Use a tuple for values that belong together, such as a point on a map or a date made of day, month and year.",

    "Watch a tuple get unpacked, and see what happens when you try to change it.",
    {
      steps: {
        frames: [
          { cells: ["10", "20", "30"], note: "`point = (10, 20, 30)`: three items at index 0, 1 and 2." },
          { cells: ["10", "20", "30"], labels: { x: 0, y: 1, z: 2 }, note: "`x, y, z = point` unpacks the tuple. Each name gets one item." },
          { cells: ["10", "20", "30"], mark: ["10"], note: "`point[0] = 99` is not allowed. Python stops with `TypeError: 'tuple' object does not support item assignment`." },
          { cells: ["99", "20", "30"], mark: ["99"], note: "To get a different tuple, make a new one: `point = (99, 20, 30)`." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "name = (first, second, third)\nsingle = (value,)\na, b, c = name" },
    {
      table: [
        ["Part", "What it means"],
        ["`( )`", "Usually written around a tuple"],
        ["`,`", "This is what really makes a tuple"],
        ["`(value,)`", "A tuple with one item needs the comma"],
        ["`a, b, c = name`", "Unpacking: each name gets one item"],
      ],
    },

    { heading: "When to use a tuple" },
    {
      list: [
        "For a small group of values that should stay as they are.",
        "To return more than one value from a function.",
        "As a key in a dictionary, which a list cannot be.",
      ],
    },

    { heading: "Examples" },
    "You read a tuple just like a list.",
    {
      code: `point = (3, 7)
print(point[0])
print(len(point))
print(point)`,
      output: "3\n2\n(3, 7)",
    },
    "Unpacking puts the items into separate names.",
    {
      code: `student = ("Muhammad Abdullah", 17, "Karachi")
name, age, city = student
print(f"{name} ({age}) lives in {city}.")`,
      output: "Muhammad Abdullah (17) lives in Karachi.",
    },
    {
      cells: ["Muhammad Abdullah", "17", "Karachi"],
      under: ["name", "age", "city"],
      labels: { 0: "[0]", 1: "[1]", 2: "[2]" },
      mark: [0, 1, 2],
      caption: "Unpacking gives each item of the tuple its own name, in order.",
    },
    "A function can return two results at once. Here they arrive as a tuple.",
    {
      code: `def smallest_and_biggest(numbers):
    return min(numbers), max(numbers)

low, high = smallest_and_biggest([8, 2, 11, 5])
print(low, high)`,
      output: "2 11",
    },
    "A star collects the items that are left.",
    {
      code: `first, *others = (1, 2, 3, 4)
print(first)
print(others)`,
      output: "1\n[2, 3, 4]",
    },

    { heading: "List or tuple" },
    {
      table: [
        ["Question", "List", "Tuple"],
        ["Written with", "`[ ]`", "`( )`"],
        ["Can change", "Yes", "No"],
        ["Can be a dictionary key", "No", "Yes, if its items can be keys too"],
        ["Typical use", "Many similar items", "A few related values"],
      ],
    },
    { heading: "What a tuple can do" },
    {
      table: [
        ["Code", "What it gives"],
        ["`len(t)`", "The number of items"],
        ["`t.count(x)`", "How many times `x` appears"],
        ["`t.index(x)`", "The position of the first `x`"],
        ["`x in t`", "`True` or `False`"],
        ["`t + other`", "A new tuple with both joined"],
      ],
    },

    {
      code: `empty = ()
one = (5,)
a = (4, 1, 4, 2)

print(empty, one)
print(type((5)))
print(a.count(4))
print(a.index(4))`,
      output: "() (5,)\n<class 'int'>\n2\n0",
    },
    "Trying to change an item shows that a tuple is immutable.",
    {
      code: `point = (3, 7)

try:
    point[0] = 10
except TypeError:
    print("A tuple cannot be changed.")`,
      output: "A tuple cannot be changed.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `(5)` for a one-item tuple. That is just the number 5. Write `(5,)`.",
        "Trying to change an item. This gives a `TypeError`.",
        "Unpacking into the wrong number of names. This gives a `ValueError`.",
      ],
    },
    { note: "If you find that you need to change a tuple, you probably wanted a list. `list(t)` makes one from it." },

    { heading: "Practice" },
    {
      list: [
        "Check for yourself that a tuple cannot be changed.",
        "Count the zeros in `(0, 5, 0, 3, 0, 1)`.",
      ],
    },
  ],
  code: `book = ("The Quiet River", 2019, 240)
title, year, pages = book

print("Title:", title)
print("Year:", year)
print("Pages:", pages)
print(book)`,
  quiz: [
    ask("Can you change an item in a tuple?", ["Yes", "No", "Only the first one"], 1, "Tuples are immutable."),
    ask("Which one is a tuple with one item?", ["`(9,)`", "`(9)`", "`[9]`"], 0, "The comma makes it a tuple."),
    ask("After `x, y = (4, 6)`, what is `y`?", ["`4`", "`(4, 6)`", "`6`"], 2, "Each name gets one item in order."),
    ask("What does a function give back with `return a, b`?", ["Only `a`", "A list", "A tuple"], 2, "The comma packs the two values into a tuple."),
  ],
};

export default lesson;
