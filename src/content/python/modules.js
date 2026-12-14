import { ask } from "@/content/ask";

const lesson = {
  id: "modules",
  title: "Modules",
  minutes: 10,
  body: [
    { definition: "A module is a file of Python code that you can load and use in another program." },
    "Python comes with many ready-made modules, called the standard library. You can also write your own: every `.py` file is a module.",
    "Some examples here use lists, loops and functions, which are explained later. For now, look at the `import` lines.",

    "Watch what `import` puts in your names.",
    {
      steps: {
        lanes: ["math module", "Your names"],
        frames: [
          { lanes: [["sqrt", "pi", "floor"], []], note: "The `math` module holds ready-made tools. Your program does not know them yet." },
          { lanes: [["sqrt", "pi", "floor"], ["math"]], mark: ["math"], note: "`import math` adds one name, `math`, that leads to the whole module." },
          { lanes: [["sqrt", "pi", "floor"], ["math"]], mark: ["sqrt"], note: "`math.sqrt(16)` reaches into the module by name and gives back 4.0." },
          { lanes: [["sqrt", "pi", "floor"], ["math", "pi"]], mark: ["pi"], note: "`from math import pi` brings just `pi` into your names, so you can write `pi` without `math.`." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "import module\nimport module as short_name\nfrom module import name" },
    {
      table: [
        ["Part", "What it means"],
        ["`import module`", "Loads it. Use its tools as `module.name`"],
        ["`as short_name`", "Gives the module a shorter name in your code"],
        ["`from module import name`", "Loads one tool, so you can use `name` directly"],
      ],
    },

    { heading: "Built-in and external modules" },
    "Some modules come with Python. Others are written by other people, and you install them before you import them.",
    { tree: ["Modules", ["Built-in", "math", "os"], ["External", "flask", "numpy"]], caption: "Two kinds of module" },
    {
      table: [
        ["Kind", "How you get it", "Examples"],
        ["Built-in", "Already installed with Python", "`os`, `math`, `random`, `abc`"],
        ["External", "Install it with `pip`", "`flask`, `requests`, `numpy`, `tensorflow`"],
      ],
    },
    "`pip` is Python's package manager: it downloads and installs modules. Type these in a terminal, not in Python.",
    { syntax: "pip install flask\npip list\npip uninstall flask" },

    { heading: "When to use modules" },
    {
      list: [
        "To use work that is already done and tested, such as maths or dates.",
        "To split your own program into several files.",
        "To share the same functions between programs.",
      ],
    },

    { heading: "Examples" },
    "Import a whole module and use a dot to reach its tools.",
    {
      code: `import math

print(math.pi > 3.14)
print(math.factorial(5))`,
      output: "True\n120",
    },
    "Import only the names you need.",
    {
      code: `from statistics import mean, median

heights = [150, 160, 200]
print(mean(heights))
print(median(heights))`,
      output: "170\n160",
    },
    "A short name with `as` saves typing.",
    {
      code: `import collections as col

letters = col.Counter("banana")
print(letters["a"])
print(letters.most_common(1))`,
      output: "3\n[('a', 3)]",
    },

    "The `os` module talks to the operating system. `os.listdir()` gives the names inside a folder. This example makes a small folder first, so you know what is in it.",
    {
      code: `import os

os.makedirs("demo_folder", exist_ok=True)
for name in ["notes.txt", "marks.txt"]:
    with open(os.path.join("demo_folder", name), "w") as file:
        file.write("hello")

# List what is inside the folder.
for item in sorted(os.listdir("demo_folder")):
    print(item)`,
      output: "marks.txt\nnotes.txt",
    },
    "On your own computer, `os.listdir(\".\")` lists the folder you are working in.",

    { heading: "Your own module" },
    "Suppose a file called `tools.py` holds a function `shout()`. A second file in the same folder can use it. This needs two files, so try it on your own computer.",
    {
      code: `# main.py
import tools

print(tools.shout("hello"))`,
    },
    "Code under `if __name__ == \"__main__\":` runs only when you start that file directly, not when another file imports it.",
    {
      code: `def shout(text):
    return text.upper() + "!"

if __name__ == "__main__":
    print(shout("testing"))`,
      output: "TESTING!",
    },

    { heading: "Useful standard modules" },
    {
      table: [
        ["Module", "What it is for", "Example tool"],
        ["`math`", "Maths", "`math.sqrt()`"],
        ["`random`", "Random choices", "`random.choice()`"],
        ["`statistics`", "Averages", "`statistics.mean()`"],
        ["`datetime`", "Dates and times", "`datetime.date`"],
        ["`json`", "Reading and writing JSON", "`json.dumps()`"],
        ["`re`", "Searching text with patterns", "`re.findall()`"],
        ["`collections`", "More containers", "`collections.Counter`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Naming your own file like a standard module, for example `random.py`. Python then loads your file instead.",
        "Using a tool without the module name after `import math`. Write `math.sqrt`, not `sqrt`.",
        "Using `from module import *`. It brings in many names and it is unclear where they came from.",
      ],
    },
    { note: "Extra packages made by other people are installed with a tool called `pip`. The playground here uses the standard library only." },

    { heading: "Practice" },
    {
      list: [
        "Install an external module with `pip` and use it for something you like.",
        "Write a program that prints the contents of a folder with the `os` module.",
        "Add comments to that program that say what each part does.",
      ],
    },
  ],
  code: `import math
import random
from collections import Counter

random.seed(1)
colours = ["red", "green", "blue"]

print("Random colour:", random.choice(colours))
print("Dice roll:", random.randint(1, 6))
print("Circle area:", round(math.pi * 3 ** 2, 2))
print(Counter("mississippi").most_common(2))`,
  quiz: [
    ask("After `import math`, how do you use `sqrt`?", ["`sqrt(9)`", "`math.sqrt(9)`", "`math->sqrt(9)`"], 1, "Use the module name, a dot and the tool name."),
    ask("Which line lets you write `sqrt(9)` directly?", ["`from math import sqrt`", "`import sqrt`", "`import math as sqrt`"], 0, "`from ... import` brings in the name itself."),
    ask("What is a module?", ["A kind of loop", "A type of number", "A file of Python code you can import"], 2, "Any `.py` file can be a module."),
    ask("Why is it bad to name your file `random.py`?", ["The name is too long", "Files cannot use that name", "It hides the standard `random` module"], 2, "Python finds your file first and imports it instead."),
  ],
};

export default lesson;
