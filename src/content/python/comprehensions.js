import { ask } from "@/content/ask";

const lesson = {
  id: "comprehensions",
  title: "Comprehensions",
  minutes: 7,
  body: [
    { definition: "A comprehension builds a new list, set or dictionary from other items in a single line." },
    "It does the same job as a loop that appends to an empty list, but it is shorter. Read it as: give me this, for each item, if this is true.",

    { heading: "Syntax" },
    { syntax: "[expression for item in items]\n[expression for item in items if condition]\n{key: value for item in items}" },
    {
      table: [
        ["Part", "What it means"],
        ["`expression`", "What goes into the new list"],
        ["`for item in items`", "The loop that provides the items"],
        ["`if condition`", "Optional. Keeps only items that pass"],
        ["`[ ]` or `{ }`", "Square brackets make a list, curly ones a set or dictionary"],
      ],
    },

    { cells: [1, 7, 12, 11, 22], mark: [2, 3, 4], caption: "[n for n in numbers if n > 8] keeps the marked items" },

    { heading: "When to use a comprehension" },
    {
      list: [
        "To change every item, such as doubling all prices.",
        "To keep only some items, such as the passing marks.",
        "To build a dictionary from a list.",
      ],
    },

    { heading: "Examples" },
    "First the long way with a loop, then the same thing as a comprehension.",
    {
      code: `squares = []
for n in range(1, 5):
    squares.append(n * n)
print(squares)

print([n * n for n in range(1, 5)])`,
      output: "[1, 4, 9, 16]\n[1, 4, 9, 16]",
    },
    "An `if` at the end filters the items.",
    {
      code: `marks = [35, 72, 48, 90]
passed = [mark for mark in marks if mark >= 50]
print(passed)`,
      output: "[72, 90]",
    },
    "Watch `[n * 10 for n in numbers if n % 2 == 0]` build a new list from `numbers = [1, 2, 3, 4]`. It looks at each `n`, checks the `if`, and only then adds the result.",
    {
      steps: {
        lanes: ["numbers", "result"],
        frames: [
          { lanes: [[1, 2, 3, 4], []], note: "`numbers` has four items. The result starts as an empty list." },
          { lanes: [[1, 2, 3, 4], []], mark: [1], note: "`n` is 1. Is `1 % 2 == 0`? No, so 1 is skipped." },
          { lanes: [[1, 2, 3, 4], [20]], mark: [2], note: "`n` is 2. `2 % 2 == 0` is true, so `2 * 10` is added: 20." },
          { lanes: [[1, 2, 3, 4], [20]], mark: [3], note: "`n` is 3. `3 % 2 == 0` is false, so 3 is skipped." },
          { lanes: [[1, 2, 3, 4], [20, 40]], mark: [4], note: "`n` is 4. `4 % 2 == 0` is true, so `4 * 10` is added: 40." },
          { lanes: [[1, 2, 3, 4], [20, 40]], done: [20, 40], note: "Done. The comprehension gives a new list, `[20, 40]`. `numbers` is not changed." },
        ],
      },
    },
    "To choose between two results for every item, put `if` and `else` before the `for`.",
    {
      code: `marks = [35, 72]
results = ["pass" if m >= 50 else "fail" for m in marks]
print(results)`,
      output: "['fail', 'pass']",
    },
    "Curly brackets with `key: value` make a dictionary.",
    {
      code: `words = ["sun", "river"]
lengths = {word: len(word) for word in words}
print(lengths)`,
      output: "{'sun': 3, 'river': 5}",
    },

    { heading: "Kinds of comprehension" },
    {
      table: [
        ["Kind", "Example", "Result"],
        ["List", "`[x * 2 for x in (1, 2)]`", "`[2, 4]`"],
        ["Set", "`{x % 2 for x in range(5)}`", "`{0, 1}`"],
        ["Dictionary", "`{x: x * x for x in (2, 3)}`", "`{2: 4, 3: 9}`"],
        ["Generator", "`sum(x for x in range(4))`", "`6`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Putting `else` after the `for`. An `if` at the end cannot have an `else`.",
        "Expecting round brackets to make a tuple. `(x for x in items)` makes a generator.",
        "Packing too much into one line. If it is hard to read, use a normal loop.",
      ],
    },
    { note: "Use a comprehension to build something. If you only want to do an action, such as printing, use a `for` loop." },

    { heading: "Practice" },
    {
      list: [
        "Use a list comprehension to build the multiplication table of a number that the user enters.",
        "Save that table in a file called `Tables.txt`.",
      ],
    },
  ],
  code: `prices = [12, 5, 30, 8]

with_tax = [price * 1.1 for price in prices]
cheap = [price for price in prices if price < 10]
labels = {price: "big" if price > 10 else "small" for price in prices}

print([round(p, 2) for p in with_tax])
print(cheap)
print(labels)`,
  quiz: [
    ask("What does `[n + 1 for n in [1, 2, 3]]` give?", ["`[2, 3, 4]`", "`[1, 2, 3, 1]`", "`9`"], 0, "1 is added to every item."),
    ask("What does `[n for n in range(6) if n % 2 == 0]` give?", ["`[1, 3, 5]`", "`[2, 4, 6]`", "`[0, 2, 4]`"], 2, "It keeps the even numbers below 6."),
    ask("Which brackets make a dictionary comprehension?", ["`[ ]`", "`{ }` with `key: value`", "`( )`"], 1, "Curly brackets with a colon make a dictionary."),
    ask("Where does `if ... else` go to choose between two values?", ["After the `for` part", "Before the `for` part", "Outside the brackets"], 1, "It is part of the expression."),
  ],
};

export default lesson;
