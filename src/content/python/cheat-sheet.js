import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "Python cheat sheet",
  minutes: 8,
  body: [
    { definition: "A cheat sheet is one page with the Python from this course, grouped by what you want to do. Keep it open while you practise." },

    { heading: "Values and variables" },
    {
      table: [
        ["Code", "What it does"],
        ["`print(\"Hi\", name)`", "Shows values on the screen, with a space between them"],
        ["`age = 19`", "Makes a variable called `age`"],
        ["`a, b = 1, 2`", "Sets two variables in one line"],
        ["`age += 1`", "Adds 1 to `age`"],
        ["`type(age)`", "Tells you the type, such as `int` or `str`"],
        ["`int(\"5\")`, `float(\"2.5\")`", "Turns text into a number"],
        ["`str(5)`", "Turns a number into text"],
        ["`# a note`", "A comment. Python skips it"],
      ],
    },

    { heading: "Numbers" },
    {
      table: [
        ["Code", "What it does"],
        ["`7 / 2`", "Divides. Gives `3.5`"],
        ["`7 // 2`", "Divides and drops the decimal part. Gives `3`"],
        ["`7 % 2`", "The remainder. Gives `1`"],
        ["`7 ** 2`", "Power. Gives `49`"],
        ["`round(3.14159, 2)`", "Rounds to 2 decimal places. Gives `3.14`"],
        ["`abs(-7)`", "The number without its minus sign. Gives `7`"],
        ["`min(7, 2)`, `max(7, 2)`", "The smallest and the largest"],
        ["`math.sqrt(16)`", "Square root. Needs `import math` first"],
      ],
    },

    { heading: "Compare and combine" },
    {
      table: [
        ["Code", "What it does"],
        ["`a == b`, `a != b`", "Equal, not equal"],
        ["`a < b`, `a >= b`", "Less than, greater than or equal"],
        ["`a and b`", "`True` when both are true"],
        ["`a or b`", "`True` when at least one is true"],
        ["`not a`", "Turns `True` into `False` and back"],
        ["`x in items`", "`True` when `x` is inside the list, string, set or dictionary keys"],
        ["`x is None`", "`True` when `x` has no value"],
      ],
    },

    { heading: "Strings" },
    {
      table: [
        ["Code", "What it does"],
        ["`text[0]`, `text[-1]`", "The first and the last character"],
        ["`text[1:4]`", "A slice: the characters at positions 1, 2 and 3"],
        ["`len(text)`", "How many characters"],
        ["`text.upper()`, `text.lower()`", "A copy in capital or small letters"],
        ["`text.strip()`", "A copy without spaces at both ends"],
        ["`text.replace(old, new)`", "A copy with every `old` changed to `new`"],
        ["`text.split(\",\")`", "Breaks the text into a list at each comma"],
        ["`\", \".join(words)`", "Joins a list of strings into one string"],
        ["`f\"{name} is {age}\"`", "Puts values inside text"],
        ["`f\"{price:.2f}\"`", "Shows a number with 2 decimal places"],
      ],
    },
    "A string cannot be changed. Every string method gives back a new string.",

    { heading: "Lists" },
    {
      table: [
        ["Code", "What it does"],
        ["`items = [3, 1, 2]`", "Makes a list"],
        ["`items[0]`", "Reads the first item"],
        ["`items.append(x)`", "Adds `x` at the end"],
        ["`items.insert(0, x)`", "Adds `x` at position 0"],
        ["`items.remove(x)`", "Removes the first `x`"],
        ["`items.pop()`", "Removes the last item and gives it back"],
        ["`items.sort()`", "Sorts the list itself"],
        ["`sorted(items)`", "Gives a new sorted list and leaves `items` alone"],
        ["`items[1:3]`", "A new list with the items at positions 1 and 2"],
        ["`items.copy()`", "A separate copy of the list"],
      ],
    },

    { heading: "Tuples and sets" },
    {
      table: [
        ["Code", "What it does"],
        ["`point = (3, 4)`", "Makes a tuple. It cannot be changed"],
        ["`x, y = point`", "Unpacks the tuple into two variables"],
        ["`seen = {1, 2, 3}`", "Makes a set. It has no repeats"],
        ["`set(items)`", "Makes a set from a list, so repeats go away"],
        ["`seen.add(x)`", "Adds `x` to the set"],
        ["`a | b`", "Everything in `a` or `b`"],
        ["`a & b`", "Only what is in both"],
        ["`a - b`", "What is in `a` but not in `b`"],
      ],
    },

    { heading: "Dictionaries" },
    {
      table: [
        ["Code", "What it does"],
        ["`user = {\"name\": \"Sara\"}`", "Makes a dictionary with one key and its value"],
        ["`user[\"name\"]`", "Reads a value. A missing key gives a `KeyError`"],
        ["`user.get(\"city\", \"?\")`", "Reads a value, or gives `\"?\"` when the key is missing"],
        ["`user[\"age\"] = 22`", "Adds a key, or changes its value"],
        ["`del user[\"age\"]`", "Removes a key"],
        ["`\"name\" in user`", "`True` when the key exists"],
        ["`user.keys()`, `user.values()`", "All the keys, all the values"],
        ["`user.items()`", "All the pairs, ready for a `for` loop"],
      ],
    },

    { heading: "Choose and repeat" },
    {
      table: [
        ["Code", "What it does"],
        ["`if x > 0:`", "Runs the block under it when the condition is true"],
        ["`elif x == 0:`", "Checks another condition when the one before was false"],
        ["`else:`", "Runs when nothing above was true"],
        ["`\"even\" if n % 2 == 0 else \"odd\"`", "Picks one of two values in one line"],
        ["`for item in items:`", "Runs the block once for each item"],
        ["`for i in range(5):`", "Counts 0, 1, 2, 3, 4"],
        ["`while n > 0:`", "Repeats as long as the condition is true"],
        ["`break`", "Leaves the loop now"],
        ["`continue`", "Jumps to the next round of the loop"],
        ["`enumerate(items)`", "Gives each item with its position"],
        ["`zip(names, ages)`", "Walks through two lists side by side"],
      ],
    },
    "Indentation matters. The lines that belong to an `if`, a loop or a function are moved in by four spaces.",

    { heading: "Functions" },
    {
      table: [
        ["Code", "What it does"],
        ["`def add(a, b):`", "Starts a function with two parameters"],
        ["`return a + b`", "Sends the answer back and ends the function"],
        ["`def greet(name=\"friend\"):`", "A parameter with a default value"],
        ["`def total(*args):`", "Accepts any number of values, as a tuple"],
        ["`def show(**kwargs):`", "Accepts any named values, as a dictionary"],
        ["`lambda x: x * 2`", "A small function with no name"],
        ["`yield value`", "Makes the function a generator that gives values one at a time"],
      ],
    },

    { heading: "Build new lists" },
    {
      table: [
        ["Code", "What it does"],
        ["`[x * 2 for x in items]`", "A new list with every item doubled"],
        ["`[x for x in items if x > 0]`", "A new list with only the items that pass"],
        ["`{name: len(name) for name in names}`", "A new dictionary, built the same way"],
        ["`sorted(names, key=len)`", "Sorts by the result of a function, here the length"],
        ["`sorted(items, reverse=True)`", "Sorts from largest to smallest"],
        ["`list(map(f, items))`", "Uses `f` on every item"],
        ["`list(filter(f, items))`", "Keeps the items where `f` gives `True`"],
        ["`sum(items)`, `len(items)`", "The total and the number of items"],
      ],
    },

    { heading: "Classes" },
    {
      table: [
        ["Code", "What it does"],
        ["`class Student:`", "Starts a class"],
        ["`def __init__(self, name):`", "Runs when a new object is made"],
        ["`self.name = name`", "Stores a value on the object"],
        ["`sara = Student(\"Sara\")`", "Makes an object"],
        ["`def __str__(self):`", "Decides what `print(sara)` shows"],
        ["`class Monitor(Student):`", "A class that inherits from `Student`"],
        ["`super().__init__(name)`", "Calls the same method of the parent class"],
        ["`isinstance(sara, Student)`", "`True` when the object is of that class"],
        ["`@property`", "Lets you read a method like an attribute, with no brackets"],
        ["`@dataclass`", "Writes `__init__` and more for a class that holds data"],
      ],
    },

    { heading: "Errors" },
    {
      table: [
        ["Code", "What it does"],
        ["`try:`", "Starts a block that may fail"],
        ["`except ValueError:`", "Runs when that kind of error happens"],
        ["`except ValueError as error:`", "The same, and keeps the error in a variable"],
        ["`else:`", "Runs when there was no error"],
        ["`finally:`", "Runs every time, error or not"],
        ["`raise ValueError(\"message\")`", "Starts an error yourself"],
        ["`assert total == 10`", "Stops with an error when the condition is false"],
      ],
    },

    { heading: "Files and JSON" },
    {
      table: [
        ["Code", "What it does"],
        ["`with open(\"notes.txt\") as file:`", "Opens a file for reading and closes it for you"],
        ["`file.read()`", "The whole file as one string"],
        ["`for line in file:`", "Reads the file one line at a time"],
        ["`open(\"notes.txt\", \"w\")`", "Opens for writing. Old text is removed"],
        ["`open(\"notes.txt\", \"a\")`", "Opens for adding at the end"],
        ["`file.write(text)`", "Writes text into the file"],
        ["`json.dumps(data)`", "Turns a dictionary or list into JSON text"],
        ["`json.loads(text)`", "Turns JSON text back into Python values"],
      ],
    },

    { heading: "Modules and packages" },
    {
      table: [
        ["Code", "What it does"],
        ["`import random`", "Loads a module. Use it as `random.choice(items)`"],
        ["`from math import sqrt`", "Loads one name, so you can write `sqrt(9)`"],
        ["`import datetime as dt`", "Loads a module under a shorter name"],
        ["`python app.py`", "Runs a program from the terminal"],
        ["`python -m venv myenv`", "Makes a virtual environment for one project"],
        ["`pip install requests`", "Installs a package"],
        ["`pip freeze > requirements.txt`", "Saves the list of installed packages"],
      ],
    },
    { note: "Do not learn this page by heart. Look things up here while you build something, and the common ones will stay with you." },
  ],
  code: `# Several rows of the sheet in one small program.
# Change the marks, or add a student, and run it again.
marks = {"Sara Khan": [82, 91, 77], "Omar Ali": [45, 60, 38]}

def average(numbers):
    return sum(numbers) / len(numbers)

for name, scores in marks.items():
    result = "pass" if average(scores) >= 50 else "fail"
    print(f"{name}: {average(scores):.1f} {result}")

best = max(marks, key=lambda name: average(marks[name]))
print("Best:", best.upper())
print("All marks:", sorted([m for scores in marks.values() for m in scores], reverse=True))`,
  quiz: [
    ask("What does `7 // 2` give?", ["`3.5`", "`3`", "`1`"], 1, "`//` divides and drops the decimal part."),
    ask("Which line reads a dictionary value without an error when the key is missing?", ["`user.get(\"city\", \"?\")`", "`user[\"city\"]`", "`user.city`"], 0, "`get` gives the default value when the key is not there."),
    ask("What is the difference between `items.sort()` and `sorted(items)`?", ["There is none", "`sorted(items)` only works on strings", "`sort()` changes the list, `sorted()` gives a new one"], 2, "`sorted` leaves the first list alone."),
  ],
};

export default lesson;
