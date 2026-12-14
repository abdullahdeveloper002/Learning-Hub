import { ask } from "@/content/ask";

const lesson = {
  id: "errors",
  title: "Errors and exceptions",
  minutes: 10,
  body: [
    { definition: "An exception is an error that happens while a program is running. If nothing handles it, the program stops." },
    "You can catch an exception with `try` and `except`, so your program can respond and carry on. A `SyntaxError` is different: it is found before the program starts.",

    "Watch which parts run. First `int(\"abc\")` fails, then `int(\"5\")` works.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["try", "except", "else", "finally"], mark: ["try"], note: "Python starts in the `try` block and runs `int(\"abc\")`." },
          { cells: ["try", "except", "else", "finally"], mark: ["try"], note: "`int(\"abc\")` raises a `ValueError`. The rest of the `try` block is skipped." },
          { cells: ["try", "except", "else", "finally"], done: ["try"], mark: ["except"], note: "Python jumps to the `except ValueError` block and runs it." },
          { cells: ["try", "except", "else", "finally"], done: ["try", "except"], mark: ["finally"], note: "`finally` runs next. `else` was skipped, because there was an error." },
          { cells: ["try", "except", "else", "finally"], mark: ["try"], note: "Now `int(\"5\")`. It works, so there is no error." },
          { cells: ["try", "except", "else", "finally"], done: ["try"], mark: ["else"], note: "No error, so `else` runs. `except` is skipped." },
          { cells: ["try", "except", "else", "finally"], done: ["try", "else"], mark: ["finally"], note: "`finally` runs again. It always runs, with an error or without." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "try:\n    risky code\nexcept ErrorType as error:\n    what to do\nelse:\n    runs if there was no error\nfinally:\n    always runs" },
    {
      table: [
        ["Part", "What it means"],
        ["`try`", "The code that might fail"],
        ["`except ErrorType`", "Runs when that kind of error happens"],
        ["`as error`", "Optional. Saves the error so you can read its message"],
        ["`else`", "Optional. Runs only when nothing failed"],
        ["`finally`", "Optional. Runs in every case, for cleaning up"],
      ],
    },

    { flow: ["Run try", "except or else", "finally", "Carry on"], caption: "except runs after an error, else when there was none" },

    { heading: "When to catch errors" },
    {
      list: [
        "When data comes from outside, such as typing or a file.",
        "When you know what could go wrong and what to do about it.",
      ],
    },

    { heading: "Examples" },
    "Without `try`, `int(\"two\")` would stop the program.",
    {
      code: `try:
    number = int("two")
    print(number)
except ValueError:
    print("That is not a number.")

print("The program goes on.")`,
      output: "That is not a number.\nThe program goes on.",
    },
    "You can have several `except` parts, and `finally` always runs.",
    {
      code: `def share(total, people):
    try:
        result = total / people
    except ZeroDivisionError as error:
        print("Problem:", error)
    else:
        print("Each gets", result)
    finally:
        print("Done")

share(10, 4)
share(10, 0)`,
      output: "Each gets 2.5\nDone\nProblem: division by zero\nDone",
    },
    "Use `raise` to report a problem yourself.",
    {
      code: `def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
    return age

try:
    set_age(-4)
except ValueError as error:
    print(error)`,
      output: "Age cannot be negative",
    },

    "Give each kind of error its own `except`. Python uses the first one that matches, so put `except Exception` last: it catches the rest.",
    {
      code: `def divide(a, b):
    try:
        print(a / b)
    except ZeroDivisionError:
        print("Cannot divide by zero")
    except TypeError:
        print("Numbers only")
    except Exception as error:
        print("Something else:", error)

divide(8, 2)
divide(8, 0)
divide(8, "2")`,
      output: "4.0\nCannot divide by zero\nNumbers only",
    },

    { heading: "Common exceptions" },
    {
      table: [
        ["Exception", "When it happens"],
        ["`NameError`", "A name does not exist"],
        ["`TypeError`", "A value has the wrong type"],
        ["`ValueError`", "The type is right but the value is not"],
        ["`IndexError`", "A list position does not exist"],
        ["`KeyError`", "A dictionary key does not exist"],
        ["`ZeroDivisionError`", "Division by zero"],
        ["`FileNotFoundError`", "A file to be opened does not exist"],
        ["`AttributeError`", "An object has no such method or attribute"],
      ],
    },

    { heading: "Reading an error message" },
    {
      list: [
        "Read the last line first: it gives the type of error and the reason.",
        "Then look at the line numbers above it to find the place.",
        "In a long message, the line nearest the bottom is where the error happened.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `except:` with no type. It hides every error, including your own typing mistakes.",
        "Putting a lot of code inside `try`. Keep only the lines that can fail.",
        "Catching an error and doing nothing. The problem then stays hidden.",
      ],
    },
    { note: "To catch two kinds of error in one place, use brackets: `except (ValueError, TypeError):`." },

    { heading: "Practice" },
    {
      list: [
        "Open `1.txt`, `2.txt` and `3.txt`. For a missing file, print a message and carry on.",
        "Print `a / b` for two whole numbers. When `b` is 0, print `Infinite` by handling `ZeroDivisionError`.",
      ],
    },
  ],
  code: `values = ["10", "5", "apple", "0"]

for text in values:
    try:
        print(100 / int(text))
    except ValueError:
        print(text, "is not a number")
    except ZeroDivisionError:
        print("Cannot divide by zero")

print("Finished")`,
  quiz: [
    ask("Which block handles an error from `try`?", ["`catch`", "`rescue`", "`except`"], 2, "Python uses `except`."),
    ask("Which exception does `int(\"abc\")` raise?", ["`ValueError`", "`NameError`", "`IndexError`"], 0, "The value cannot be turned into a number."),
    ask("When does the `finally` block run?", ["Only after an error", "Always", "Only without an error"], 1, "It is used for cleaning up in every case."),
    ask("How do you raise an error yourself?", ["`throw ValueError()`", "`raise ValueError(\"message\")`", "`error ValueError`"], 1, "The keyword is `raise`."),
  ],
};

export default lesson;
