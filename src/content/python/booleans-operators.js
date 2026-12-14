import { ask } from "@/content/ask";

const lesson = {
  id: "booleans-operators",
  title: "Booleans and operators",
  minutes: 9,
  body: [
    { definition: "A Boolean is a value that is either `True` or `False`. Comparisons give Booleans." },
    "Programs use Booleans to make choices. You can join several of them with `and`, `or` and `not`.",

    "Watch Python work out `age > 12 and age < 20`, first for 15 and then for 25.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["15 > 12", "and", "15 < 20"], note: "`age` is 15. Python works out each side of `and`." },
          { cells: ["True", "and", "15 < 20"], mark: ["True"], note: "15 > 12 is `True`." },
          { cells: ["True", "and", "True"], mark: ["and"], note: "15 < 20 is `True` too." },
          { cells: ["True"], mark: ["True"], note: "`and` needs both sides to be `True`. They are, so the answer is `True`." },
          { cells: ["25 > 12", "and", "25 < 20"], note: "Now `age` is 25." },
          { cells: ["True", "and", "False"], mark: ["False"], note: "25 > 12 is `True`, but 25 < 20 is `False`." },
          { cells: ["False"], mark: ["False"], note: "One side is `False`, so `and` gives `False`." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "value1 == value2\ncondition1 and condition2\nnot condition" },
    {
      table: [
        ["Part", "What it means"],
        ["`==`", "Asks if two values are equal"],
        ["`condition`", "Anything that can be true or false"],
        ["`and`", "True only when both sides are true"],
        ["`not`", "Turns `True` into `False`, and `False` into `True`"],
      ],
    },

    { heading: "Four families of operators" },
    "An operator is a sign or word that works on values.",
    { tree: ["Operator", "Maths", "Assign", "Compare", "Logic"], caption: "Arithmetic, assignment, comparison and logical operators" },
    {
      table: [
        ["Family", "Operators", "What they do"],
        ["Arithmetic", "`+ - * / // % **`", "Calculate"],
        ["Assignment", "`= += -= *= /=`", "Give or change a variable"],
        ["Comparison (relational)", "`== != > < >= <=`", "Compare, giving `True` or `False`"],
        ["Logical", "`and or not`", "Join or reverse conditions"],
      ],
    },
    {
      code: `points = 10      # assignment
points += 5      # add 5
points -= 3      # take 3 away
points *= 2      # double
print(points)`,
      output: "24",
    },

    { heading: "When to use them" },
    {
      list: [
        "To decide what to do in an `if` statement.",
        "To keep a loop running while something is true.",
        "To check a rule, such as an age limit or a password length.",
      ],
    },

    { heading: "Examples" },
    "A comparison gives `True` or `False`.",
    {
      code: `print(5 > 3)
print(5 == 3)
print("cat" != "dog")`,
      output: "True\nFalse\nTrue",
    },
    "Use `and` when every rule must pass, and `or` when one is enough.",
    {
      code: `age = 20
has_ticket = False

print(age >= 18 and has_ticket)
print(age >= 18 or has_ticket)
print(not has_ticket)`,
      output: "False\nTrue\nTrue",
    },
    "Python lets you chain comparisons, just like in maths.",
    {
      code: `mark = 72
print(0 <= mark <= 100)`,
      output: "True",
    },

    { heading: "Comparison and logic operators" },
    {
      table: [
        ["Operator", "Meaning", "Example"],
        ["`==`", "Equal to", "`4 == 4` is `True`"],
        ["`!=`", "Not equal to", "`4 != 4` is `False`"],
        ["`>` and `<`", "Greater than, less than", "`4 < 9` is `True`"],
        ["`>=` and `<=`", "Or equal to", "`4 >= 4` is `True`"],
        ["`and`", "Both must be true", "`True and False` is `False`"],
        ["`or`", "At least one must be true", "`True or False` is `True`"],
        ["`not`", "The opposite", "`not True` is `False`"],
        ["`in`", "Is inside", "`\"a\" in \"cat\"` is `True`"],
        ["`is`", "Is the very same object", "`x is None`"],
      ],
    },

    { heading: "How and, or, not answer" },
    {
      table: [
        ["`a`", "`b`", "`a and b`", "`a or b`", "`not a`"],
        ["`True`", "`True`", "`True`", "`True`", "`False`"],
        ["`True`", "`False`", "`False`", "`True`", "`False`"],
        ["`False`", "`True`", "`False`", "`True`", "`True`"],
        ["`False`", "`False`", "`False`", "`False`", "`True`"],
      ],
    },

    { heading: "Truthy and falsy values" },
    "Every value counts as true or false in a condition. These count as false: `False`, `None`, `0`, `0.0`, empty text, and empty lists, tuples, sets and dictionaries. Almost everything else counts as true.",
    {
      code: `print(bool(0))
print(bool("hello"))
print(bool([]))
print(bool("False"))`,
      output: "False\nTrue\nFalse\nTrue",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `=` when you mean `==`. One `=` stores a value, two compare.",
        "Writing `x == 1 or 2`. It is always true. Write `x == 1 or x == 2`, or `x in (1, 2)`.",
        "Writing `true` or `false` with a small letter. Python needs `True` and `False`.",
      ],
    },
    { note: "`not` is worked out first, then `and`, then `or`. Add brackets when you mix them, so nobody has to guess." },

    { heading: "Practice" },
    {
      list: ["Set `a = 34` and `b = 80`. Use a comparison to find out whether `a` is greater than `b`."],
    },
  ],
  code: `age = 16
with_adult = True

print("Adult:", age >= 18)
print("Teenager:", 13 <= age <= 19)
print("Can enter:", age >= 18 or with_adult)
print("Alone:", not with_adult)`,
  quiz: [
    ask("What does `10 != 10` give?", ["`True`", "`False`", "An error"], 1, "`!=` asks if the values are different, and they are not."),
    ask("What does `True and False` give?", ["`False`", "`True`", "`None`"], 0, "`and` needs both sides to be true."),
    ask("Which value counts as false?", ["`\"0\"`", "`-1`", "`[]`"], 2, "An empty list is falsy. The text `\"0\"` is not empty."),
    ask("Which line checks that `n` is 1 or 2?", ["`n == 1 or 2`", "`n = 1 or n = 2`", "`n in (1, 2)`"], 2, "`in` checks if `n` is one of the values."),
  ],
};

export default lesson;
