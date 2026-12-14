import { ask } from "@/content/ask";

const lesson = {
  id: "scope",
  title: "Scope",
  minutes: 7,
  body: [
    { definition: "Scope is the part of a program where a name can be used." },
    "A variable made inside a function is local: it only exists inside that function. A variable made outside all functions is global: the whole file can read it.",

    "Watch which names exist while a function runs.",
    {
      steps: {
        lanes: ["Global", "Local to f"],
        frames: [
          { lanes: [["x = 10"], []], note: "`x = 10` is made outside every function, so it is global." },
          { lanes: [["x = 10"], ["y = 5"]], mark: ["y = 5"], note: "Calling `f()` runs `y = 5` inside the function. `y` is local to `f`." },
          { lanes: [["x = 10"], ["y = 5"]], mark: ["x = 10"], note: "`print(x)` inside `f`: Python looks in the local names first, then the global ones. It finds `x` there and prints 10." },
          { lanes: [["x = 10"], []], note: "`f()` ends, and its local names disappear." },
          { lanes: [["x = 10"], []], note: "`print(y)` outside the function fails with `NameError: name 'y' is not defined`." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "name = value\n\ndef function():\n    global name\n    local_name = value" },
    {
      table: [
        ["Part", "What it means"],
        ["`name` outside", "A global variable"],
        ["`local_name`", "A local variable. It is gone when the function ends"],
        ["`global name`", "Says: when I assign to `name`, change the global one"],
        ["`nonlocal name`", "The same idea for a variable of an outer function"],
      ],
    },

    { heading: "Why scope matters" },
    {
      list: [
        "Two functions can use the same name without disturbing each other.",
        "It explains many `NameError` and `UnboundLocalError` messages.",
        "Local variables make a function easier to understand and test.",
      ],
    },

    { heading: "Examples" },
    "A function can read a global variable.",
    {
      code: `shop = "Corner Store"

def welcome():
    print("Welcome to", shop)

welcome()`,
      output: "Welcome to Corner Store",
    },
    "Assigning inside a function makes a new local name. The global one stays the same.",
    {
      code: `colour = "blue"

def paint():
    colour = "red"
    print("Inside:", colour)

paint()
print("Outside:", colour)`,
      output: "Inside: red\nOutside: blue",
    },
    "Often the clearest way is to pass a value in and return the new one.",
    {
      code: `def add_point(score):
    return score + 1

score = 0
score = add_point(score)
score = add_point(score)
print(score)`,
      output: "2",
    },
    "`nonlocal` lets an inner function change a variable of the function around it.",
    {
      code: `def make_counter():
    count = 0

    def step():
        nonlocal count
        count += 1
        return count

    return step

counter = make_counter()
print(counter())
print(counter())`,
      output: "1\n2",
    },

    { heading: "Where Python looks for a name" },
    {
      table: [
        ["Order", "Scope", "What is there"],
        ["1", "Local", "Names inside the current function"],
        ["2", "Enclosing", "Names in a function around this one"],
        ["3", "Global", "Names at the top level of the file"],
        ["4", "Built-in", "Ready-made names such as `print` and `len`"],
      ],
    },

    { layers: ["Built-in: print, len", "Global: the whole file", "Enclosing: outer function", "Local: this function"], caption: "Python looks from the inside box outwards" },

    { heading: "Common mistakes" },
    {
      list: [
        "Changing a global with `total += 1` inside a function, without `global`. This gives an `UnboundLocalError`.",
        "Using a local variable outside its function. This gives a `NameError`.",
        "Thinking that `if` and `for` blocks make a new scope. They do not: a name made there still exists after the block.",
      ],
    },
    { note: "Use `global` as little as you can. Parameters and `return` are easier to follow." },
  ],
  code: `level = 1

def show_level():
    bonus = 10
    print("Level", level, "bonus", bonus)

def level_up():
    global level
    level += 1

show_level()
level_up()
show_level()`,
  quiz: [
    ask("Where can a local variable be used?", ["Anywhere in the file", "Only inside its function", "Only before the function"], 1, "It exists only inside the function that made it."),
    ask("What is printed? `x = 1`, a function sets `x = 2`, you call it, then `print(x)`.", ["`2`", "An error", "`1`"], 2, "The function made its own local `x`."),
    ask("Which keyword lets a function change a global variable?", ["`global`", "`public`", "`extern`"], 0, "Write `global name` before assigning."),
    ask("Which of these creates a new scope?", ["A `for` loop", "An `if` block", "A function"], 2, "Functions (and classes) create scopes. Loops and `if` blocks do not."),
  ],
};

export default lesson;
