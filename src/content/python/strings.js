import { ask } from "@/content/ask";

const lesson = {
  id: "strings",
  title: "Strings",
  minutes: 13,
  body: [
    { definition: "A string is a piece of text: a row of characters inside quotes." },
    "Each character has a position, called an index. The first index is `0`, not `1`. A string cannot be changed after it is made, so string tools give you a new string.",

    "Watch how an index picks one letter and how a slice picks several.",
    {
      steps: {
        frames: [
          { cells: ["P", "y", "t", "h", "o", "n"], note: "`text = \"Python\"`. Each letter has an index, starting at 0." },
          { cells: ["P", "y", "t", "h", "o", "n"], mark: ["P"], labels: { "[0]": 0 }, note: "`text[0]` is `\"P\"`, the first letter." },
          { cells: ["P", "y", "t", "h", "o", "n"], mark: ["n"], labels: { "[-1]": 5 }, note: "`text[-1]` counts from the end, so it is `\"n\"`." },
          { cells: ["P", "y", "t", "h", "o", "n"], mark: ["y", "t", "h"], labels: { start: 1, stop: 4 }, note: "`text[1:4]` takes index 1, 2 and 3: `\"yth\"`. It stops before index 4." },
          { cells: ["P", "y", "t", "h", "o", "n"], mark: ["P", "y"], labels: { stop: 2 }, note: "`text[:2]` starts at the beginning and stops before index 2: `\"Py\"`." },
          { cells: ["P", "Y", "T", "H", "O", "N"], mark: ["Y", "T", "H", "O", "N"], note: "`text.upper()` does not change `text`. It gives back a new string in capitals." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "text[index]\ntext[start:stop]\ntext.method()" },
    {
      table: [
        ["Part", "What it means"],
        ["`text`", "A string, or a variable that holds one"],
        ["`[index]`", "Takes one character. Negative numbers count from the end"],
        ["`[start:stop]`", "Takes a slice, from `start` up to but not including `stop`"],
        ["`.method()`", "Runs a string tool, such as `.upper()`"],
      ],
    },

    { cells: ["P", "y", "t", "h", "o", "n"], mark: [0, 1, 2], under: ["0 / -6", "1 / -5", "2 / -4", "3 / -3", "4 / -2", "5 / -1"], caption: "Each box has two indexes. The marked ones are word[0:3]." },

    { heading: "When to use string tools" },
    {
      list: [
        "To clean up text that a person typed.",
        "To cut a part out of a longer text.",
        "To check if a word is inside a sentence.",
        "To split a line into separate words.",
      ],
    },

    { heading: "Examples" },
    "Use square brackets to take characters from a string.",
    {
      code: `word = "Python"
print(word[0])
print(word[-1])
print(word[0:3])
print(len(word))`,
      output: "P\nn\nPyt\n6",
    },
    "Methods return a new string. The old one stays the same.",
    {
      code: `name = "  muhammad abdullah  "
clean = name.strip().title()
print(clean)
print(len(name), len(clean))`,
      output: "Muhammad Abdullah\n21 17",
    },
    "`split()` breaks text into a list, and `join()` puts a list back together.",
    {
      code: `line = "red,green,blue"
colours = line.split(",")
print(colours)
print(" and ".join(colours))`,
      output: "['red', 'green', 'blue']\nred and green and blue",
    },

    { heading: "Three ways to write a string" },
    "Single quotes, double quotes and triple quotes all make a string. Triple quotes can hold several lines.",
    {
      code: `first = 'Abdullah'
second = "Abdullah"
third = '''Abdullah
Khan'''

print(first == second)
print(third)`,
      output: "True\nAbdullah\nKhan",
    },

    { heading: "Slicing with a step" },
    "A third number says how far to jump each time. You may leave out the start or the stop.",
    { syntax: "text[start:stop:step]" },
    {
      table: [
        ["Part", "If you leave it out"],
        ["`start`", "The slice begins at the first character"],
        ["`stop`", "The slice runs to the end"],
        ["`step`", "It is `1`: every character"],
      ],
    },
    {
      code: `word = "wonderful"

print(word[1:6:2])
print(word[:6])
print(word[6:])
print(word[::-1])`,
      output: "odr\nwonder\nful\nlufrednow",
    },

    { heading: "More string functions" },
    {
      code: `text = "i like tea. tea is hot."

print(len(text))
print(text.endswith("hot."))
print(text.count("tea"))
print(text.capitalize())
print(text.find("tea"))
print(text.replace("tea", "milk"))`,
      output: "23\nTrue\n2\nI like tea. tea is hot.\n7\ni like milk. milk is hot.",
    },
    "`capitalize()` makes only the first letter of the whole string a capital. `find()` gives the index of the first match.",

    { heading: "Escape sequences" },
    "A backslash starts an escape sequence: two characters in your code that stand for one character in the string.",
    {
      table: [
        ["You write", "You get"],
        ["`\\n`", "A new line"],
        ["`\\t`", "A tab space"],
        ["`\\'`", "A single quote"],
        ["`\\\"`", "A double quote"],
        ["`\\\\`", "One backslash"],
      ],
    },
    {
      code: `print("Line one\\nLine two")
print('It\\'s fine')
print("C:\\\\notes")
print("She said \\"hi\\"")`,
      output: "Line one\nLine two\nIt's fine\nC:\\notes\nShe said \"hi\"",
    },

    { heading: "Useful string tools" },
    {
      table: [
        ["Code", "What it gives"],
        ["`text.upper()`", "All capital letters"],
        ["`text.lower()`", "All small letters"],
        ["`text.strip()`", "No spaces at the start or end"],
        ["`text.replace(old, new)`", "Every `old` changed to `new`"],
        ["`text.split(mark)`", "A list of parts"],
        ["`text.find(part)`", "The index of `part`, or `-1` if it is not there"],
        ["`text.count(part)`", "How many times `part` appears"],
        ["`text.startswith(part)`", "`True` or `False`"],
        ["`part in text`", "`True` if the text contains `part`"],
        ["`len(text)`", "The number of characters"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling `text.upper()` and expecting `text` to change. Save the result: `text = text.upper()`.",
        "Trying `text[0] = \"J\"`. Strings cannot be changed, so this gives a `TypeError`.",
        "Using an index that is too big. This gives an `IndexError`.",
        "Mixing quotes: a string that opens with `\"` must also close with `\"`.",
      ],
    },
    { note: "Use three quotes, `\"\"\"`, for text that goes over several lines. Inside a normal string, `\\n` starts a new line." },

    { heading: "Practice" },
    {
      list: [
        "Read a name with `input()` and print it followed by `Good Afternoon`.",
        "Take a letter that contains `<NAME>` and `<DATE>`, and fill them in with `replace()`.",
        "Find out whether a string contains two spaces in a row.",
        "Replace those double spaces with single spaces.",
        "Print a short letter on several lines, using one string with `\\n` and `\\t`.",
      ],
    },
  ],
  code: `sentence = "learning python is fun"

print(sentence.title())
print(sentence.upper())
print(sentence.split())
print("Letter n appears", sentence.count("n"), "times")
print("python" in sentence)`,
  quiz: [
    ask("What is `\"cat\"[0]`?", ["`\"a\"`", "`\"cat\"`", "`\"c\"`"], 2, "The first index is `0`."),
    ask("What does `\"banana\"[1:4]` give?", ["`\"ana\"`", "`\"ban\"`", "`\"anan\"`"], 0, "It takes indexes 1, 2 and 3. The stop index is left out."),
    ask("What does `\"Hi\".upper()` give?", ["`\"hi\"`", "`\"HI\"`", "`\"Hi\"`"], 1, "`upper()` makes all letters capitals."),
    ask("Can you change one character of an existing string?", ["Yes, with square brackets", "Yes, with `.set()`", "No, you make a new string"], 2, "Strings are immutable, which means they cannot be changed."),
  ],
};

export default lesson;
