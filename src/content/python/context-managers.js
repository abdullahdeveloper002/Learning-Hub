import { ask } from "@/content/ask";

const lesson = {
  id: "context-managers",
  title: "Context managers",
  minutes: 9,
  body: [
    { definition: "A context manager sets something up, lets you use it inside a `with` block, and always cleans it up afterwards, even when an error happens." },
    "You already use one: `with open(\"notes.txt\") as file:` closes the file for you. This lesson shows how it works and how to make your own for anything that must be closed, unlocked or put back.",
    {
      compare: [
        {
          title: "Without with",
          tone: "bad",
          lines: ["`file = open(...)`", "`... your code ...`", "`file.close()`", "An error in the middle skips the close."],
        },
        {
          title: "With with",
          tone: "good",
          lines: ["`with open(...) as file:`", "`    ... your code ...`", "The file is closed at the end, always."],
        },
      ],
      caption: "`with` makes sure the clean-up step is never forgotten",
    },

    "Watch the three parts of a `with` block, first when all goes well and then when there is an error.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["__enter__", "with body", "__exit__"], note: "`with Manager():` runs three parts, in this order." },
          { cells: ["__enter__", "with body", "__exit__"], mark: ["__enter__"], note: "`__enter__` runs first. It sets things up." },
          { cells: ["__enter__", "with body", "__exit__"], done: ["__enter__"], mark: ["with body"], note: "Then the body of the `with` block runs." },
          { cells: ["__enter__", "with body", "__exit__"], done: ["__enter__", "with body"], mark: ["__exit__"], note: "`__exit__` runs last. It cleans up." },
          { cells: ["__enter__", "with body", "__exit__"], done: ["__enter__"], mark: ["with body"], note: "Now the body raises a `ValueError`." },
          { cells: ["__enter__", "with body", "__exit__"], done: ["__enter__"], mark: ["__exit__"], note: "`__exit__` still runs, and it is told about the error. The clean-up happens even when something goes wrong." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "with thing as name:\n    # use name here\n\nclass Thing:\n    def __enter__(self):\n        return value\n    def __exit__(self, exc_type, exc, traceback):\n        return False\n\nfrom contextlib import contextmanager\n\n@contextmanager\ndef thing():\n    # set up\n    yield value\n    # clean up" },
    {
      table: [
        ["Part", "What it means"],
        ["`with ... as name`", "Starts the block and stores what `__enter__` gives back"],
        ["`__enter__`", "Runs at the start. Sets things up"],
        ["`__exit__`", "Runs at the end, also after an error. Cleans up"],
        ["`return False`", "Let an error carry on. `True` would hide it"],
        ["`@contextmanager`", "Builds a context manager from a short generator function"],
      ],
    },

    { heading: "When to use a context manager" },
    {
      list: [
        "To close files, network connections and database connections.",
        "To lock something and always unlock it.",
        "To change a setting for a moment and always change it back.",
        "To time a block of code.",
      ],
    },

    { heading: "Examples" },
    "A class with `__enter__` and `__exit__` can be used in `with`. Watch the order of the messages.",
    {
      code: `class Greeting:
    def __enter__(self):
        print("Start")
        return "ready"

    def __exit__(self, exc_type, exc, traceback):
        print("Clean up")
        return False

with Greeting() as state:
    print("Inside, state is", state)
print("After")`,
      output: "Start\nInside, state is ready\nClean up\nAfter",
    },
    {
      flow: [
        ["__enter__", "set up"],
        ["Your block", "the code inside with"],
        ["__exit__", "always runs, even on an error"],
      ],
      caption: "The three steps of every `with`",
    },
    "If an error happens inside the block, `__exit__` still runs first. Then the error carries on.",
    {
      code: `try:
    with Greeting():
        raise ValueError("oops")
except ValueError as error:
    print("Caught:", error)`,
      output: "Start\nClean up\nCaught: oops",
    },
    "Writing a whole class is long. `contextlib.contextmanager` turns a small generator into a context manager. Everything before `yield` is the set-up. Everything after it is the clean-up.",
    {
      code: `from contextlib import contextmanager

@contextmanager
def tag(name):
    print(f"<{name}>")
    try:
        yield
    finally:
        print(f"</{name}>")

with tag("p"):
    print("Hello")`,
      output: "<p>\nHello\n</p>",
    },
    "Use `try` and `finally` around `yield`, so the clean-up runs even after an error.",
    "A useful ready-made one is `suppress`. It ignores the error kinds you name.",
    {
      code: `from contextlib import suppress

with suppress(FileNotFoundError):
    open("missing.txt")
    print("never printed")

print("Program goes on")`,
      output: "Program goes on",
    },
    "You can open several in one `with`.",
    {
      syntax: "with open(\"in.txt\") as source, open(\"out.txt\", \"w\") as target:\n    target.write(source.read())",
    },

    { heading: "Words and tools" },
    {
      table: [
        ["Term", "Meaning"],
        ["Context manager", "An object that works in a `with` statement"],
        ["Resource", "Something that must be released, such as a file or a connection"],
        ["`contextlib`", "Standard module with helpers such as `contextmanager` and `suppress`"],
        ["`ExitStack`", "Manages a changing number of context managers"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `yield` in a `@contextmanager` function. It must yield exactly once.",
        "Putting the clean-up after `yield` without `try` and `finally`. An error then skips it.",
        "Returning `True` from `__exit__` by accident. That hides every error.",
        "Using the object after the `with` block, when it is already closed.",
      ],
    },
    { note: "Whenever you open or lock something, ask: what must happen at the end? If the answer is 'always', use `with`." },

    { heading: "Practice" },
    {
      list: [
        "Write a `timer()` context manager that prints how many seconds the block took.",
        "Write one that prints `Entering` and `Leaving`. Raise an error inside and see both lines.",
        "Open a file for reading with `with` and print its lines.",
      ],
    },
  ],
  code: `from contextlib import contextmanager
import time

@contextmanager
def timer(label):
    start = time.perf_counter()
    try:
        yield
    finally:
        seconds = time.perf_counter() - start
        print(f"{label} took {seconds:.4f} seconds")

with timer("Counting"):
    total = sum(range(100000))
    print("Total:", total)`,
  quiz: [
    ask("When does `__exit__` run?", ["Only when there is no error", "At the end of the `with` block, also after an error", "Before `__enter__`"], 1, "Clean-up must happen every time."),
    ask("What does `with open(\"a.txt\") as file:` do for you?", ["Closes the file at the end", "Deletes the file", "Makes the file larger"], 0, "The file is closed even if an error happens."),
    ask("In a `@contextmanager` function, what separates set-up from clean-up?", ["`return`", "`yield`", "`break`"], 1, "Code before `yield` is the set-up, code after it is the clean-up."),
    ask("What does `suppress(FileNotFoundError)` do?", ["Ignores that kind of error inside the block", "Creates the missing file", "Stops the program"], 0, "The block ends quietly and the program carries on."),
  ],
};

export default lesson;
