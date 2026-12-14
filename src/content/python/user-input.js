import { ask } from "@/content/ask";

const lesson = {
  id: "user-input",
  title: "User input",
  minutes: 6,
  body: [
    { definition: "`input()` shows a question, waits for the person to type something and press Enter, and gives back what was typed." },
    "What you get back is always a string, even when the person types a number.",
    { note: "`input()` does not work in the playground on this site, because there is no keyboard for the program to read from. It stops with an error. Use a variable here, and try `input()` on your own computer." },

    "Watch what `input()` gives back, and why you need `int()`.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["input()"], note: "`age = input(\"Age? \")` shows the question and waits for the person to type." },
          { cells: ["\"12\""], mark: ["\"12\""], note: "The person types 12 and presses Enter. You get the string `\"12\"`, not the number." },
          { cells: ["int(\"12\")"], mark: ["int(\"12\")"], note: "`int(age)` turns the string into a number." },
          { cells: ["12"], mark: ["12"], note: "Now it is the number 12." },
          { cells: ["13"], mark: ["13"], note: "`age + 1` is 13. Without `int`, `\"12\" + 1` would stop with a `TypeError`." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "answer = input(\"question \")\nnumber = int(input(\"question \"))" },
    {
      table: [
        ["Part", "What it means"],
        ["`input`", "The function that reads one line of typing"],
        ["`\"question \"`", "Text shown before the cursor. The space at the end looks neater"],
        ["`answer`", "The variable that stores what was typed"],
        ["`int(...)`", "Turns the typed text into a whole number"],
      ],
    },

    { flow: ["input() waits", "You type 25", "You get \"25\"", "int() gives 25"], caption: "Typed text must be changed into a number" },

    { heading: "When to use input" },
    {
      list: [
        "In small programs that run in a terminal, such as a quiz or a calculator.",
        "When the program needs a value that you do not know while writing the code.",
      ],
    },

    { heading: "Examples" },
    "This program works on your own computer. It is not run here.",
    {
      code: `name = input("What is your name? ")
age = int(input("How old are you? "))
print(f"Hello {name}. Next year you will be {age + 1}.")`,
    },
    "In the playground, put the text in a variable. The rest of the code stays the same.",
    {
      code: `age_text = "15"
age = int(age_text)
print(age + 1)`,
      output: "16",
    },
    "People often type extra spaces or capital letters. Clean the text before you compare it.",
    {
      code: `answer = "  YES "
answer = answer.strip().lower()
print(answer == "yes")`,
      output: "True",
    },

    { heading: "Checking what was typed" },
    {
      table: [
        ["Code", "What it does"],
        ["`text.strip()`", "Removes spaces at both ends"],
        ["`text.lower()`", "Makes comparing easier"],
        ["`text.isdigit()`", "`True` if the text is made of digits only"],
        ["`int(text)`", "Makes a whole number"],
        ["`float(text)`", "Makes a decimal number"],
      ],
    },
    "`isdigit()` can protect `int()` from text that is not a number.",
    {
      code: `typed = "ten"

if typed.isdigit():
    print(int(typed) * 2)
else:
    print("Please type digits only.")`,
      output: "Please type digits only.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting that the result is text. `\"5\" * 3` gives `555`, not `15`.",
        "Adding a number to the answer without `int()` or `float()`. This gives a `TypeError`.",
        "Trusting the person to type a number. `int(\"abc\")` gives a `ValueError`.",
      ],
    },

    { heading: "Practice" },
    {
      list: [
        "On your computer, read a value with `input()` and print its `type()`.",
        "Read two numbers and print their average.",
        "Read a number and print its square.",
      ],
    },
  ],
  code: `# input() does not work here, so the answers are in variables.
name = "Muhammad Abdullah"
age_text = "21"

age = int(age_text)
print(f"Hello {name}.")
print(f"Next year you will be {age + 1}.")`,
  quiz: [
    ask("What type does `input()` give back?", ["`int`", "Whatever was typed", "`str`"], 2, "It always gives text."),
    ask("A person types `4`. What is `input() * 2`?", ["`\"44\"`", "`8`", "An error"], 0, "The answer is text, and `* 2` repeats text."),
    ask("How do you read a whole number?", ["`input.int()`", "`int(input())`", "`number(input())`"], 1, "Wrap `input()` in `int()`."),
    ask("What happens if you call `input()` in the playground here?", ["A box appears for typing", "It stops with an error", "It returns `0`"], 1, "The playground has no keyboard input, so use a variable instead."),
  ],
};

export default lesson;
