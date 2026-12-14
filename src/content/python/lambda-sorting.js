import { ask } from "@/content/ask";

const lesson = {
  id: "lambda-sorting",
  title: "Lambda and sorting",
  minutes: 8,
  body: [
    { definition: "A lambda is a very small function without a name, written in one line." },
    "It is mostly used where a function is needed for a moment, for example to tell `sorted()` what to sort by.",

    { heading: "Syntax" },
    { syntax: "lambda parameters: expression\nsorted(items, key=function, reverse=False)" },
    {
      table: [
        ["Part", "What it means"],
        ["`lambda`", "Starts a small function"],
        ["`parameters`", "The values it receives"],
        ["`expression`", "One calculation. Its result is returned without `return`"],
        ["`key`", "A function that gives the value to sort each item by"],
        ["`reverse`", "`True` sorts from biggest to smallest"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "To sort items by a detail, such as price or name length.",
        "To find the item with the highest or lowest value.",
        "When the function is so short that a name would add nothing.",
      ],
    },

    { heading: "Examples" },
    "A lambda does the same as a short `def`.",
    {
      code: `double = lambda n: n * 2
add = lambda a, b: a + b

print(double(6))
print(add(2, 3))`,
      output: "12\n5",
    },
    "Without `key`, text is sorted by character, and capital letters come first. A `key` changes that.",
    {
      code: `words = ["banana", "Cherry", "fig"]
print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=len))`,
      output: "['Cherry', 'banana', 'fig']\n['banana', 'Cherry', 'fig']\n['fig', 'banana', 'Cherry']",
    },
    {
      flow: [
        ["['banana', 'Cherry', 'fig']", "the items"],
        ["[6, 6, 3]", "the key of each item"],
        ["['fig', 'banana', 'Cherry']", "items ordered by their keys"],
      ],
      via: ["key=len", "sort"],
      caption: "`sorted` calls the `key` function once for each item, then orders the items by those results. Equal keys keep their order.",
    },
    "Watch `sorted(numbers, key=abs)` on `[-5, 2, -1, 4]`. The function `abs` gives the size of a number without its sign.",
    {
      steps: {
        lanes: ["numbers", "sorted result"],
        frames: [
          { lanes: [[-5, 2, -1, 4], []], note: "`sorted` starts with these four items. It never changes this list." },
          { lanes: [[-5, 2, -1, 4], []], note: "It calls `abs` once for each item. The keys are 5, 2, 1 and 4. It sorts by the keys, not by the items." },
          { lanes: [[-5, 2, -1, 4], [-1]], mark: [-1], note: "The smallest key is 1, and it belongs to -1. So -1 goes first." },
          { lanes: [[-5, 2, -1, 4], [-1, 2]], mark: [2], note: "The next key is 2, which belongs to 2." },
          { lanes: [[-5, 2, -1, 4], [-1, 2, 4]], mark: [4], note: "The next key is 4, which belongs to 4." },
          { lanes: [[-5, 2, -1, 4], [-1, 2, 4, -5]], mark: [-5], note: "The biggest key is 5, which belongs to -5. It goes last." },
          { lanes: [[-5, 2, -1, 4], [-1, 2, 4, -5]], done: [-1, 2, 4, -5], note: "`sorted` gave a new list, `[-1, 2, 4, -5]`. The first list is the same as before." },
        ],
      },
    },
    "Use a lambda to sort dictionaries or tuples by one part.",
    {
      code: `books = [("Dune", 12), ("Emma", 7), ("Ulysses", 15)]
by_price = sorted(books, key=lambda book: book[1])
print(by_price)
print(max(books, key=lambda book: book[1]))`,
      output: "[('Emma', 7), ('Dune', 12), ('Ulysses', 15)]\n('Ulysses', 15)",
    },
    "Return a tuple from `key` to sort by two things. Here: highest score first, then name.",
    {
      code: `players = [("Kim", 8), ("Abdullah", 9), ("Bo", 8)]
ranked = sorted(players, key=lambda p: (-p[1], p[0]))
print(ranked)`,
      output: "[('Abdullah', 9), ('Bo', 8), ('Kim', 8)]",
    },

    { heading: "Sorting tools" },
    {
      table: [
        ["Code", "What it does"],
        ["`sorted(items)`", "Returns a new sorted list"],
        ["`items.sort()`", "Sorts a list in place"],
        ["`reverse=True`", "Biggest first"],
        ["`key=len`", "Sorts by length"],
        ["`min(items, key=f)`", "The item with the smallest key"],
        ["`max(items, key=f)`", "The item with the biggest key"],
        ["`reversed(items)`", "Goes through the items backwards, without sorting"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling the key function yourself: write `key=len`, not `key=len()`.",
        "Trying to put several lines or a `return` inside a lambda. Use `def` instead.",
        "Sorting numbers and text together. Python cannot compare them and gives a `TypeError`.",
      ],
    },
    { note: "Python's sort is stable: items with equal keys keep the order they had before." },
  ],
  code: `cities = [("Cairo", 22), ("Oslo", 1), ("Delhi", 25), ("Lima", 19)]

warmest_first = sorted(cities, key=lambda city: city[1], reverse=True)

for name, temperature in warmest_first:
    print(name, temperature)

print("Shortest name:", min(cities, key=lambda city: len(city[0])))`,
  quiz: [
    ask("What does `(lambda x: x + 3)(4)` give?", ["`4`", "`7`", "`x + 3`"], 1, "The lambda receives 4 and returns 4 + 3."),
    ask("What does the `key` argument of `sorted()` do?", ["Chooses what to sort each item by", "Chooses which items to remove", "Locks the list"], 0, "The function is called once for each item."),
    ask("What does `sorted([3, 1, 2], reverse=True)` give?", ["`[1, 2, 3]`", "`[2, 1, 3]`", "`[3, 2, 1]`"], 2, "`reverse=True` puts the biggest first."),
    ask("What can a lambda contain?", ["Many lines", "A loop with `for ...:`", "One expression"], 2, "For anything longer, use `def`."),
  ],
};

export default lesson;
