import { ask } from "@/content/ask";

const lesson = {
  id: "sets",
  title: "Sets",
  minutes: 8,
  body: [
    { definition: "A set is a group of values with no repeats and no fixed order." },
    "If you add a value that is already there, nothing happens. Because there is no order, a set has no positions, so you cannot write `s[0]`.",

    "Watch three set operators on the sets A and B.",
    {
      steps: {
        lanes: ["A", "B", "Result"],
        frames: [
          { lanes: [["2", "4", "6", "8"], ["6", "8", "10"], []], note: "A = {2, 4, 6, 8} and B = {6, 8, 10}. A set has no order, so the boxes are drawn sorted to be easy to read." },
          { lanes: [["2", "4", "6", "8"], ["6", "8", "10"], ["6", "8"]], mark: ["6", "8"], note: "`A & B` keeps what is in both: 6 and 8." },
          { lanes: [["2", "4", "6", "8"], ["6", "8", "10"], ["2", "4", "6", "8", "10"]], mark: ["10"], note: "`A | B` keeps everything from both. 6 and 8 appear only once." },
          { lanes: [["2", "4", "6", "8"], ["6", "8", "10"], ["2", "4"]], mark: ["2", "4"], note: "`A - B` keeps what is in A but not in B." },
          { lanes: [["2", "4", "6", "8"], ["6", "8", "10"], []], mark: ["6"], note: "`A.add(6)`: 6 is already in A, so nothing changes. A set never holds a repeat." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "name = {first, second, third}\nempty = set()\nfirst_set & second_set" },
    {
      table: [
        ["Part", "What it means"],
        ["`{ }`", "Curly brackets around values make a set"],
        ["`set()`", "Makes an empty set, or a set from other items"],
        ["`&`", "An operator that works on two sets: items in both"],
      ],
    },

    { cells: [2, 4, 6, 8, 10], mark: [2, 3], under: ["A", "A", "both", "both", "B"], caption: "A = {2, 4, 6, 8} and B = {6, 8, 10}. The marked values are in both." },

    { heading: "When to use a set" },
    {
      list: [
        "To remove repeated values from a list.",
        "To check quickly if something is already there.",
        "To compare two groups, for example who joined both classes.",
      ],
    },

    { heading: "Examples" },
    "A set keeps only one copy of each value. `sorted()` is used here to show the items in a known order.",
    {
      code: `votes = ["tea", "juice", "tea", "water", "tea"]
choices = set(votes)
print(len(choices))
print(sorted(choices))`,
      output: "3\n['juice', 'tea', 'water']",
    },
    "Add and remove values with set tools.",
    {
      code: `seen = set()
seen.add("A12")
seen.add("B07")
seen.add("A12")
seen.discard("Z99")
print(len(seen))
print("A12" in seen)`,
      output: "2\nTrue",
    },
    "Compare two groups.",
    {
      code: `maths = {"Abdullah", "Raj", "Lee"}
art = {"Lee", "Mia", "Abdullah"}

print(sorted(maths & art))
print(sorted(maths - art))
print(sorted(maths | art))`,
      output: "['Abdullah', 'Lee']\n['Raj']\n['Abdullah', 'Lee', 'Mia', 'Raj']",
    },

    { heading: "Set tools" },
    {
      table: [
        ["Code", "What it does"],
        ["`s.add(x)`", "Adds `x`"],
        ["`s.remove(x)`", "Removes `x`. Gives a `KeyError` if it is missing"],
        ["`s.discard(x)`", "Removes `x` if it is there. No error"],
        ["`a | b`", "Union: everything in either set"],
        ["`a & b`", "Intersection: only what is in both"],
        ["`a - b`", "Difference: in `a` but not in `b`"],
        ["`a ^ b`", "In one set but not in both"],
        ["`a <= b`", "`True` if every item of `a` is in `b`"],
      ],
    },

    "The same jobs have method names too. Some tools change the set itself.",
    {
      code: `a = {2, 4, 6, 8}
b = {6, 8, 10}

print(sorted(a.union(b)))
print(sorted(a.intersection(b)))
print(len(a))

a.remove(4)
a.pop()
print(len(a))
a.clear()
print(a)`,
      output: "[2, 4, 6, 8, 10]\n[6, 8]\n4\n2\nset()",
    },
    "`pop()` removes some item and gives it back. You cannot choose which one. To change a value in a set, remove the old one and add the new one.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using `{}` for an empty set. That makes an empty dictionary. Use `set()`.",
        "Expecting the items to stay in the order you wrote them.",
        "Putting a list inside a set. This gives a `TypeError`, because a list can change.",
      ],
    },
    { note: "To remove repeats but keep the first order of a list, use `list(dict.fromkeys(items))`." },

    { heading: "Practice" },
    {
      list: [
        "Read eight numbers and print each different number once.",
        "Can one set hold both `18` and `\"18\"`?",
        "Start with an empty set, add `20`, `20.0` and `\"20\"`. What is `len()` now?",
        "What is the type of `{}`?",
        "Can a set hold a list, such as `{8, 7, [1, 2]}`? Try it and read the error.",
      ],
    },
  ],
  code: `numbers = [4, 1, 4, 2, 1, 4]
unique = set(numbers)

print("Different numbers:", sorted(unique))
print("How many:", len(unique))

even = {2, 4, 6}
print("In both:", sorted(unique & even))`,
  quiz: [
    ask("How do you make an empty set?", ["`{}`", "`set()`", "`[]`"], 1, "`{}` is an empty dictionary."),
    ask("What is `len({5, 5, 5, 6})`?", ["`2`", "`4`", "`1`"], 0, "Repeats are stored only once."),
    ask("Which operator finds items that are in both sets?", ["`|`", "`-`", "`&`"], 2, "`&` is intersection."),
    ask("Which method removes a value without an error if it is missing?", ["`remove()`", "`delete()`", "`discard()`"], 2, "`remove()` raises a `KeyError` for a missing value."),
  ],
};

export default lesson;
