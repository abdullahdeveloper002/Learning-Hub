import { ask } from "@/content/ask";

const lesson = {
  id: "type-hints",
  title: "Type hints",
  minutes: 9,
  body: [
    { definition: "A type hint is a small note in your code that says what kind of value a variable, an argument or a return value should be." },
    "Python does not need type hints. They are for people and for tools. A person reads `age: int` and knows at once that `age` is a whole number. A checker tool reads the same note and warns you before you run the program if you pass the wrong thing.",
    {
      compare: [
        { title: "Without hints", tone: "plain", lines: ["`def area(w, h):`", "What are `w` and `h`?", "Numbers? Text? You must read the code to find out."] },
        { title: "With hints", tone: "good", lines: ["`def area(w: float, h: float) -> float:`", "Two numbers go in.", "A number comes out. Clear at a glance."] },
      ],
      caption: "The same function, with and without type hints",
    },

    { heading: "Syntax" },
    { syntax: "name: type = value\n\ndef function(argument: type, other: type = default) -> return_type:\n    ...\n\nnumbers: list[int]\nprices: dict[str, float]\nvalue: int | None" },
    {
      table: [
        ["Part", "What it means"],
        ["`age: int`", "A variable or argument that should be a whole number"],
        ["`-> str`", "The function should return text"],
        ["`-> None`", "The function returns nothing useful"],
        ["`list[int]`", "A list that holds whole numbers"],
        ["`dict[str, float]`", "A dictionary with text keys and decimal values"],
        ["`tuple[int, str]`", "A tuple with exactly one whole number, then one text"],
        ["`int | None`", "Either a whole number or `None` (Python 3.10 and later)"],
      ],
    },

    { heading: "When to use type hints" },
    {
      list: [
        "On functions that other people (or you, next month) will call.",
        "In bigger projects, where a wrong type is hard to find by reading.",
        "When you use an editor or a checker that can read them and warn you early.",
      ],
    },

    { heading: "Examples" },
    "Hints go after a colon. The arrow `->` marks what the function gives back.",
    {
      code: `def greet(name: str, times: int = 1) -> str:
    return (f"Hello, {name}! " * times).strip()

print(greet("Muhammad Abdullah", 2))`,
      output: "Hello, Muhammad Abdullah! Hello, Muhammad Abdullah!",
    },
    "Python does not enforce hints. They are notes, not rules. This wrong call still runs:",
    {
      code: `def double(n: int) -> int:
    return n * 2

print(double("ab"))`,
      output: "abab",
    },
    "Because nothing stops you at run time, people use a checker such as `mypy` or the checker in their editor. It reads the hints and reports the mistake without running the program.",
    {
      flow: [
        ["Write code", "with type hints"],
        ["Run a checker", "such as mypy"],
        ["Read the report", "wrong types are listed"],
        ["Fix it", "before the program runs"],
      ],
      caption: "A checker finds type mistakes early",
    },
    "Collections say what they hold. A value that might be missing is written with `| None`.",
    {
      code: `def average(numbers: list[int]) -> float:
    return sum(numbers) / len(numbers)

def find_age(ages: dict[str, int], name: str) -> int | None:
    return ages.get(name)

ages = {"Ali": 30}
print(average([1, 2, 3, 4]))
print(find_age(ages, "Ali"))
print(find_age(ages, "Sara"))`,
      output: "2.5\n30\nNone",
    },
    "Variables can have hints too, and you can give a long type a short name.",
    {
      code: `Point = tuple[float, float]

def distance_from_origin(point: Point) -> float:
    x, y = point
    return (x ** 2 + y ** 2) ** 0.5

home: Point = (3.0, 4.0)
print(distance_from_origin(home))`,
      output: "5.0",
    },
    "You can read the hints of a function at run time. This is how some tools and libraries use them.",
    {
      code: `def add(a: int, b: int) -> int:
    return a + b

print(add.__annotations__)`,
      output: "{'a': <class 'int'>, 'b': <class 'int'>, 'return': <class 'int'>}",
    },

    { heading: "Running a checker" },
    "`mypy` is a separate package. Type these lines in a terminal, not in Python.",
    { syntax: "pip install mypy\nmypy app.py" },
    "If `app.py` calls `double(\"ab\")` where `n: int` is expected, `mypy` prints a message about an argument with the wrong type. Your code is unchanged. It is only checked.",

    { heading: "Words and tools" },
    {
      table: [
        ["Term", "Meaning"],
        ["Annotation", "Another name for a type hint"],
        ["`typing` module", "Holds more types, such as `Callable` and `Any`"],
        ["`Callable`", "A hint for a function that is passed around"],
        ["`Any`", "Any type at all. The checker stops checking that value"],
        ["`mypy`", "A tool that checks hints without running the code"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking hints stop wrong values. At run time Python ignores them.",
        "Forgetting `None` when a function can return nothing. Write `int | None`.",
        "Using old names such as `List[int]` in new code. `list[int]` is simpler.",
        "Using `Any` everywhere. It switches the checking off.",
      ],
    },
    { note: "Add hints slowly. Start with function arguments and return values, where they help the most." },

    { heading: "Practice" },
    {
      list: [
        "Add hints to three of your old functions.",
        "Write a function `first_word(text: str) -> str | None` that returns `None` for empty text.",
        "Install `mypy`, pass a wrong type on purpose and read the message.",
      ],
    },
  ],
  code: `def total_price(prices: list[float], tax: float = 0.1) -> float:
    return round(sum(prices) * (1 + tax), 2)

def first_word(text: str) -> str | None:
    words = text.split()
    return words[0] if words else None

print(total_price([10.0, 20.0]))
print(first_word("hello world"))
print(first_word(""))
print(total_price.__annotations__)`,
  quiz: [
    ask("What does `-> str` after a function's brackets mean?", ["The function takes text", "The function returns text", "The function prints text"], 1, "The arrow shows the return type."),
    ask("What happens if you pass the wrong type to a function with hints?", ["Python always stops with an error", "Python runs it anyway; a checker would warn you", "The hint changes the value"], 1, "Hints are notes. Python does not enforce them."),
    ask("How do you write 'a whole number or nothing'?", ["`int or None`", "`int | None`", "`int & None`"], 1, "The `|` sign means 'or' in a type hint."),
    ask("Which tool reads type hints without running your program?", ["`pip`", "`mypy`", "`print`"], 1, "`mypy` is a type checker."),
  ],
};

export default lesson;
