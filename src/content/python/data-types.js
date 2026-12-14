import { ask } from "@/content/ask";

const lesson = {
  id: "data-types",
  title: "Data types",
  minutes: 8,
  body: [
    { definition: "A data type tells Python what kind of value something is, and so what you can do with it." },
    "You can add two numbers, and you can join two pieces of text, but you cannot add a number to text. Python knows the type of every value without you writing it.",

    "Every value has a type. Watch Python name the type of four values.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["42", "3.14", "\"hi\"", "True"], note: "Four values. Python knows the type of each one." },
          { cells: ["42", "3.14", "\"hi\"", "True"], mark: ["42"], labels: { int: 0 }, note: "`type(42)` is `int`: a whole number." },
          { cells: ["42", "3.14", "\"hi\"", "True"], mark: ["3.14"], labels: { int: 0, float: 1 }, note: "`type(3.14)` is `float`: a number with a decimal point." },
          { cells: ["42", "3.14", "\"hi\"", "True"], mark: ["\"hi\""], labels: { int: 0, float: 1, str: 2 }, note: "`type(\"hi\")` is `str`: text." },
          { cells: ["42", "3.14", "\"hi\"", "True"], mark: ["True"], labels: { int: 0, float: 1, str: 2, bool: 3 }, note: "`type(True)` is `bool`: either `True` or `False`." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "type(value)\nint(value)\nstr(value)" },
    {
      table: [
        ["Part", "What it means"],
        ["`type(value)`", "Gives the type of the value"],
        ["`int(value)`", "Makes a whole number from the value"],
        ["`str(value)`", "Makes text from the value"],
        ["`value`", "The value you are asking about or changing"],
      ],
    },

    { tree: ["value", ["number", "int", "float"], "str", "bool", "None"], caption: "The basic kinds of value" },

    { heading: "When to check or change types" },
    {
      list: [
        "When a number arrives as text, for example from a form or a file.",
        "When you want to join a number to a piece of text.",
        "When an error message says something about the wrong type.",
      ],
    },

    { heading: "Examples" },
    "`type()` shows the type of a value. Python calls a type a class.",
    {
      code: `print(type(42))
print(type(3.5))
print(type("hello"))
print(type(True))`,
      output: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>",
    },
    "The same sign can do different work for different types.",
    {
      code: `print(2 + 3)
print("2" + "3")`,
      output: "5\n23",
    },
    "Change the type when you need to. Here text becomes a number, and a number becomes text.",
    {
      code: `boxes = "4"
total = int(boxes) * 6
print("Total eggs: " + str(total))`,
      output: "Total eggs: 24",
    },

    { heading: "Typecasting" },
    "Changing a value from one type to another is called typecasting. A value written straight into the code is a literal: `31` is a number literal and `\"31\"` is a string literal.",
    {
      code: `a = str(31)
b = int("32")
c = float(32)

print(a, type(a))
print(b, type(b))
print(c, type(c))`,
      output: "31 <class 'str'>\n32 <class 'int'>\n32.0 <class 'float'>",
    },

    { heading: "The main types" },
    {
      table: [
        ["Type", "What it holds", "Example"],
        ["`int`", "A whole number", "`7`"],
        ["`float`", "A number with a decimal point", "`7.5`"],
        ["`str`", "Text", "`\"seven\"`"],
        ["`bool`", "A yes or no value", "`True`"],
        ["`NoneType`", "No value", "`None`"],
        ["`list`", "Items in order, which can change", "`[1, 2, 3]`"],
        ["`tuple`", "Items in order, which cannot change", "`(1, 2)`"],
        ["`set`", "Items with no repeats", "`{1, 2}`"],
        ["`dict`", "Pairs of key and value", "`{\"a\": 1}`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Joining text and a number with `+`. This gives a `TypeError`.",
        "Calling `int()` on text that is not a whole number, such as `\"3.5\"` or `\"ten\"`. This gives a `ValueError`.",
        "Thinking `int()` rounds. `int(9.9)` is `9`, because the decimal part is cut off.",
      ],
    },
    { note: "When something behaves strangely, print `type(x)`. Often a value you expected to be a number is really text." },
  ],
  code: `age = 25
height = 1.7
city = "Lahore"
is_student = False

print(type(age))
print(type(height))
print(type(city))
print(type(is_student))`,
  quiz: [
    ask("What type is `\"100\"`?", ["`str`", "`int`", "`float`"], 0, "The quotes make it text."),
    ask("What does `int(7.8)` give?", ["`8`", "`7.8`", "`7`"], 2, "`int()` cuts off the decimal part. It does not round."),
    ask("What does `\"1\" + \"1\"` give?", ["`2`", "`\"11\"`", "An error"], 1, "`+` joins two pieces of text."),
    ask("Which value means \"no value\"?", ["`0`", "`\"\"`", "`None`"], 2, "`None` is the special value for nothing."),
  ],
};

export default lesson;
