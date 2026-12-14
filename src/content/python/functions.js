import { ask } from "@/content/ask";

const lesson = {
  id: "functions",
  title: "Functions",
  minutes: 10,
  body: [
    { definition: "A function is a named block of code that you can run whenever you need it." },
    "You define it once with `def`, then call it by its name. It can take values in, and it can give a result back with `return`.",

    "Watch the call stack while Python runs `total = add(2, 3)`.",
    {
      steps: {
        lanes: ["Call stack", "Result"],
        stack: [0],
        frames: [
          { lanes: [["module"], []], note: "The program starts. `module` is the main file." },
          { lanes: [["module", "add(2, 3)"], []], mark: ["add(2, 3)"], note: "Calling `add(2, 3)` puts a new call on top of the stack. `a` is 2 and `b` is 3." },
          { lanes: [["module", "add(2, 3)"], []], mark: ["add(2, 3)"], note: "Inside `add`, the line `return a + b` works out 2 + 3." },
          { lanes: [["module"], ["5"]], mark: ["5"], note: "The call ends and leaves the stack. It hands back 5." },
          { lanes: [["module"], ["total = 5"]], mark: ["total = 5"], note: "The answer is stored: `total` now refers to 5." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "def name(parameter, other=default):\n    block\n    return result\n\nname(argument)" },
    {
      table: [
        ["Part", "What it means"],
        ["`def`", "Starts a function definition"],
        ["`name`", "What you call the function"],
        ["`parameter`", "A name for a value that the function receives"],
        ["`other=default`", "A parameter with a value to use when none is given"],
        ["`return`", "Sends a result back and ends the function"],
        ["`argument`", "The real value you pass in when you call it"],
      ],
    },

    { flow: ["Call area(4, 5)", "width=4, height=5", "Body runs", "Returns 20"], caption: "What happens in one call" },

    { heading: "When to write a function" },
    {
      list: [
        "When you would otherwise copy the same lines.",
        "To split a big program into small pieces with clear names.",
        "To test one piece of work on its own.",
      ],
    },

    { heading: "Examples" },
    "`return` gives a value back, so you can store it or print it.",
    {
      code: `def area(width, height):
    return width * height

room = area(4, 5)
print(room)`,
      output: "20",
    },
    "A default value makes an argument optional. You can also name arguments when you call.",
    {
      code: `def greet(name, word="Hello"):
    return f"{word}, {name}!"

print(greet("Muhammad Abdullah"))
print(greet("Abdullah", "Welcome"))
print(greet(word="Hi", name="Abdullah"))`,
      output: "Hello, Muhammad Abdullah!\nWelcome, Abdullah!\nHi, Abdullah!",
    },
    "A `*` before a parameter collects any number of values into a tuple.",
    {
      code: `def total(*prices):
    return sum(prices)

print(total(5, 10))
print(total(1, 2, 3, 4))`,
      output: "15\n10",
    },

    { heading: "Built-in and your own" },
    {
      table: [
        ["Kind", "Who wrote it", "Examples"],
        ["Built-in", "Comes with Python", "`len()`, `print()`, `range()`"],
        ["User-defined", "You", "`area()`, `greet()`"],
      ],
    },
    "The `def` block is the function definition: it holds the instructions. Writing `greet()` later is the function call: it runs them.",
    "`print()` starts a new line after it. Give `end` to change that.",
    {
      code: `print("Hello", end=" ")
print("world")`,
      output: "Hello world",
    },

    { heading: "Kinds of parameters" },
    {
      table: [
        ["Form", "What it accepts", "Example call"],
        ["`def f(a)`", "One required value", "`f(1)`"],
        ["`def f(a=0)`", "One optional value", "`f()`"],
        ["`def f(*args)`", "Any number of values, as a tuple", "`f(1, 2, 3)`"],
        ["`def f(**kwargs)`", "Any named values, as a dictionary", "`f(x=1, y=2)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Printing inside the function when you need the result later. A function without `return` gives back `None`.",
        "Forgetting the brackets. `greet` is the function itself, `greet(\"Abdullah\")` runs it.",
        "Calling a function on a line above its `def`. Python does not know it yet.",
        "Using a list as a default, such as `items=[]`. The same list is shared by every call. Use `None` and make the list inside.",
      ],
    },
    { note: "A short text in triple quotes on the first line of a function is called a docstring. Use it to say what the function does." },

    { heading: "Practice" },
    {
      list: [
        "Write a function that greets the user with `Good day`.",
        "Write a function that returns the greatest of three numbers.",
        "Write a function that changes Celsius to Fahrenheit.",
        "How do you stop `print()` from adding a new line at the end?",
        "Write a function that changes inches to centimetres (1 inch is 2.54 cm).",
        "Write a function that removes a given word from a list and strips the spaces from the other words.",
        "Write a function that prints the multiplication table of a number.",
        "Write a function that prints `***`, `**`, `*` for `n = 3`.",
      ],
    },
  ],
  code: `def to_fahrenheit(celsius):
    """Change a temperature from Celsius to Fahrenheit."""
    return celsius * 9 / 5 + 32

for degrees in [0, 20, 37]:
    print(degrees, "C is", to_fahrenheit(degrees), "F")`,
  quiz: [
    ask("Which keyword defines a function?", ["`function`", "`def`", "`fun`"], 1, "`def` is short for define."),
    ask("What does a function return if it has no `return`?", ["`0`", "An empty string", "`None`"], 2, "Python gives back `None`."),
    ask("What does `def f(x, y=2): return x * y` give for `f(5)`?", ["`10`", "`5`", "An error"], 0, "`y` uses its default value, 2."),
    ask("In `greet(\"Abdullah\")`, what is `\"Abdullah\"`?", ["A parameter", "An argument", "A return value"], 1, "The argument is the real value passed to the parameter."),
  ],
};

export default lesson;
