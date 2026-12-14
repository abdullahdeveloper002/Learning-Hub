import { ask } from "@/content/ask";

const lesson = {
  id: "decorators",
  title: "Decorators",
  minutes: 10,
  body: [
    { definition: "A decorator is a function that takes another function and gives back a changed version of it. You attach it with `@` on the line above." },
    "You have already met `@property` and `@staticmethod`. Those are decorators that come with Python. Here you learn how they work and how to write your own. A decorator is useful when you want to add the same extra step, such as printing, timing or checking, to many functions without editing each one.",

    { heading: "The idea behind it" },
    "In Python a function is a value. You can store it in a variable, pass it to another function and return it from a function. A decorator uses all three.",
    {
      code: `def say_hello():
    return "hello"

greeting = say_hello      # no brackets: the function itself
print(greeting())
print(greeting.__name__)`,
      output: "hello\nsay_hello",
    },

    { heading: "Syntax" },
    { syntax: "def decorator(func):\n    def wrapper(*args, **kwargs):\n        # code before\n        result = func(*args, **kwargs)\n        # code after\n        return result\n    return wrapper\n\n@decorator\ndef my_function():\n    ..." },
    {
      table: [
        ["Part", "What it means"],
        ["`func`", "The original function that is being decorated"],
        ["`wrapper`", "A new function that runs your extra code and calls `func`"],
        ["`*args, **kwargs`", "Lets the wrapper accept any arguments and pass them on"],
        ["`return wrapper`", "The decorator hands back the new function"],
        ["`@decorator`", "Short for `my_function = decorator(my_function)`"],
      ],
    },

    { heading: "When to use a decorator" },
    {
      list: [
        "To log, time or count calls to many functions.",
        "To check something before a function runs, such as a login.",
        "To remember results so a slow function is not repeated.",
      ],
    },

    { heading: "Examples" },
    "This decorator changes the result of a function to capital letters.",
    {
      code: `def shout(func):
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        return result.upper()
    return wrapper

@shout
def greet(name):
    return f"hello, {name}"

print(greet("sara"))`,
      output: "HELLO, SARA",
    },
    {
      sequence: {
        actors: ["Caller", "wrapper", "greet"],
        steps: [
          ["Caller", "wrapper", "greet('sara')"],
          ["wrapper", "greet", "same arguments"],
          ["greet", "wrapper", "'hello, sara'", "reply"],
          ["wrapper", "Caller", "'HELLO, SARA'", "reply"],
        ],
      },
      caption: "After `@shout`, the name `greet` points to `wrapper`. The wrapper calls the real `greet` inside.",
    },
    "Watch the call stack when `greet(\"sara\")` runs after `@shout`. The name `greet` now points to `wrapper`.",
    {
      steps: {
        stack: true,
        frames: [
          { cells: [], note: "The program is about to run `print(greet(\"sara\"))`. The call stack is empty." },
          { cells: ["wrapper"], mark: ["wrapper"], note: "You call `greet(\"sara\")`, but `greet` is now the wrapper. So `wrapper` goes on the call stack." },
          { cells: ["wrapper", "greet"], mark: ["greet"], note: "The wrapper calls the real `greet` with the same arguments." },
          { cells: ["wrapper"], mark: ["wrapper"], note: "The real `greet` returns `\"hello, sara\"` and leaves the stack. The wrapper has that result." },
          { cells: [], note: "The wrapper changes the result with `upper()` and returns `\"HELLO, SARA\"`. That is what `print` shows." },
        ],
      },
    },
    "`@shout` above `def greet` does the same as writing `greet = shout(greet)` after the function. It is only a shorter way to write it.",

    { heading: "Keep the function's name" },
    "A wrapper hides the original name. `functools.wraps` copies the name and the docstring back, so error messages and help stay correct. Use it in every decorator you write.",
    {
      code: `import functools

def log_calls(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}{args}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@log_calls
def add(a, b):
    """Add two numbers."""
    return a + b

add(2, 3)
print(add.__name__)`,
      output: "Calling add(2, 3)\nadd returned 5\nadd",
    },

    { heading: "A decorator with its own settings" },
    "To give a decorator an argument, such as `@repeat(3)`, add one more function around it. The outer function takes the setting and returns the real decorator.",
    {
      code: `import functools

def repeat(times):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def hello():
    print("Hello!")

hello()`,
      output: "Hello!\nHello!\nHello!",
    },
    {
      flow: [
        ["repeat(3)", "returns a decorator"],
        ["decorator(hello)", "returns a wrapper"],
        ["hello", "now means wrapper"],
      ],
      caption: "Three steps happen when Python reads `@repeat(3)`",
    },

    { heading: "A ready-made one: lru_cache" },
    "Python's `functools` module has useful decorators. `lru_cache` remembers the answers of a function. The same call a second time is answered from memory.",
    {
      code: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(30))
print(fib.cache_info().misses)`,
      output: "832040\n31",
    },
    "Without the cache, `fib(30)` would call itself more than a million times. With it, each number from 0 to 30 is worked out once, which is 31 calls.",

    { heading: "Words and tools" },
    {
      table: [
        ["Term", "Meaning"],
        ["Wrapper", "The new function inside a decorator"],
        ["`functools.wraps`", "Keeps the original name and docstring"],
        ["`@lru_cache`", "Remembers results of a function"],
        ["`@property`", "A built-in decorator for class attributes"],
        ["Stacking", "Several decorators on one function, applied from the bottom up"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `@shout()` for a decorator that takes no setting. Write `@shout`.",
        "Forgetting to `return result` in the wrapper. The function then gives back `None`.",
        "Forgetting `return wrapper` at the end of the decorator.",
        "Skipping `functools.wraps`, so every function is named `wrapper`.",
      ],
    },
    { note: "Decorators are not magic. If you are unsure, write it out by hand: `greet = shout(greet)`." },

    { heading: "Practice" },
    {
      list: [
        "Write `@timer` that prints how long a function took, using `time.perf_counter()`.",
        "Write `@require_positive` that raises `ValueError` if the first argument is below zero.",
        "Decorate a slow function with `@lru_cache` and compare the speed.",
      ],
    },
  ],
  code: `import functools

def log_calls(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"-> {func.__name__}{args}")
        result = func(*args, **kwargs)
        print(f"<- {result}")
        return result
    return wrapper

@log_calls
def multiply(a, b):
    return a * b

multiply(6, 7)
multiply(2, 5)`,
  quiz: [
    ask("What does `@decorator` above `def f()` do?", ["Deletes `f`", "Does the same as `f = decorator(f)`", "Runs `f` twice"], 1, "It is a short way to replace `f` with the changed version."),
    ask("Why do we write `*args, **kwargs` in a wrapper?", ["So it accepts any arguments and passes them on", "To make it faster", "To print them"], 0, "The wrapper does not know which arguments the function will get."),
    ask("What does `functools.wraps` do?", ["Copies the original function's name and docstring", "Makes the function run faster", "Adds a second decorator"], 0, "Without it, the function looks like `wrapper`."),
    ask("What does `@lru_cache` do?", ["Remembers results so repeated calls are quick", "Deletes old files", "Sorts a list"], 0, "A cached call with the same arguments is answered from memory."),
  ],
};

export default lesson;
