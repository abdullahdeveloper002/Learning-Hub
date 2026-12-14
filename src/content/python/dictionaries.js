import { ask } from "@/content/ask";

const lesson = {
  id: "dictionaries",
  title: "Dictionaries",
  minutes: 10,
  body: [
    { definition: "A dictionary stores pairs of a key and a value. You use the key to find the value." },
    "It works like a phone book: you look up a name and get a number. Each key appears only once. Pairs stay in the order you added them.",

    "Watch a dictionary: look up a key, add a pair, change a value and delete a pair.",
    {
      steps: {
        lanes: ["Keys", "Values"],
        frames: [
          { lanes: [["apple", "pear"], ["3", "5"]], note: "`stock = {\"apple\": 3, \"pear\": 5}`. Each key is joined to one value." },
          { lanes: [["apple", "pear"], ["3", "5"]], mark: ["pear", "5"], note: "`stock[\"pear\"]` finds the key `pear` and gives back its value, 5." },
          { lanes: [["apple", "pear", "plum"], ["3", "5", "8"]], mark: ["plum", "8"], note: "`stock[\"plum\"] = 8` adds a new pair, because there was no key `plum`." },
          { lanes: [["apple", "pear", "plum"], ["4", "5", "8"]], mark: ["apple", "4"], note: "`stock[\"apple\"] = 4` changes the value. A key appears only once, so it replaces the 3." },
          { lanes: [["apple", "plum"], ["4", "8"]], note: "`del stock[\"pear\"]` removes the key and its value." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "name = {key: value, key2: value2}\nname[key]\nname[key] = new_value" },
    {
      table: [
        ["Part", "What it means"],
        ["`{ }`", "Marks a dictionary. `{}` alone is an empty one"],
        ["`key`", "Used to find a value. Often a string or a number"],
        ["`:`", "Joins a key to its value"],
        ["`name[key]`", "Reads the value for that key"],
        ["`name[key] = new_value`", "Changes the value, or adds a new pair"],
      ],
    },

    { graph: { nodes: { name: [0, 0], Abdullah: [2, 0], city: [0, 1], Lahore: [2, 1], marks: [0, 2], "[92, 98]": [2, 2] }, edges: [["name", "Abdullah"], ["city", "Lahore"], ["marks", "[92, 98]"]], directed: true }, caption: "Each key points to its value." },

    { heading: "When to use a dictionary" },
    {
      list: [
        "To describe one thing with named details, such as a user.",
        "To look something up by name instead of by position.",
        "To count how often things appear.",
      ],
    },

    { heading: "Examples" },
    "Read, change and add pairs.",
    {
      code: `pet = {"name": "Milo", "age": 3}
print(pet["name"])
pet["age"] = 4
pet["kind"] = "cat"
print(pet)`,
      output: "Milo\n{'name': 'Milo', 'age': 4, 'kind': 'cat'}",
    },
    "`get()` is safe when a key may be missing.",
    {
      code: `prices = {"pen": 2, "bag": 15}
print(prices.get("pen"))
print(prices.get("hat"))
print(prices.get("hat", 0))`,
      output: "2\nNone\n0",
    },
    "Use `items()` to loop over keys and values together.",
    {
      code: `marks = {"Abdullah": 81, "Noor": 94}

for name, mark in marks.items():
    print(f"{name}: {mark}")`,
      output: "Abdullah: 81\nNoor: 94",
    },
    "Counting is a common job for a dictionary.",
    {
      code: `counts = {}

for letter in "hello":
    counts[letter] = counts.get(letter, 0) + 1

print(counts)`,
      output: "{'h': 1, 'e': 1, 'l': 2, 'o': 1}",
    },

    { heading: "What to remember" },
    {
      list: [
        "A dictionary can be changed: add, replace or remove pairs.",
        "You look values up by key, not by position.",
        "A key appears only once. Writing it again replaces the old value.",
        "Pairs keep the order you added them in (Python 3.7 and later).",
      ],
    },
    "`update()` adds or replaces several pairs at once.",
    {
      code: `student = {"name": "Muhammad Abdullah", "city": "Lahore", "marks": [92, 98]}
student.update({"city": "Karachi", "friend": "Sara"})

print(list(student.keys()))
print(student["city"])
print(student["marks"])`,
      output: "['name', 'city', 'marks', 'friend']\nKarachi\n[92, 98]",
    },

    { heading: "Dictionary tools" },
    {
      table: [
        ["Code", "What it does"],
        ["`d.get(key, default)`", "The value, or `default` if the key is missing"],
        ["`d.keys()`", "All keys"],
        ["`d.values()`", "All values"],
        ["`d.items()`", "All pairs"],
        ["`d.pop(key)`", "Removes the pair and returns its value"],
        ["`del d[key]`", "Removes the pair"],
        ["`key in d`", "`True` if the key exists"],
        ["`d | other`", "A new dictionary with both joined"],
        ["`len(d)`", "The number of pairs"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Reading a missing key with `d[key]`. This gives a `KeyError`.",
        "Checking `value in d`. That looks at keys only. Use `value in d.values()`.",
        "Forgetting the quotes around a text key. `d[name]` looks for a variable called `name`.",
      ],
    },
    { note: "A dictionary can hold lists and other dictionaries as values, so you can describe quite complex data." },

    { heading: "Practice" },
    {
      list: [
        "Make a dictionary of words in another language with their English meanings. Let the user look one up.",
        "Start with an empty dictionary. Let four friends enter their favourite language, with their name as the key.",
        "What happens if two friends have the same name?",
        "What happens if two friends choose the same language?",
      ],
    },
  ],
  code: `phone_book = {"Abdullah": "555-0101", "Tom": "555-0147"}
phone_book["Wei"] = "555-0199"

print("Abdullah:", phone_book["Abdullah"])
print("Entries:", len(phone_book))

for name, number in phone_book.items():
    print(name, number)`,
  quiz: [
    ask("How do you read the value for the key `\"id\"` in `user`?", ["`user.0`", "`user(\"id\")`", "`user[\"id\"]`"], 2, "Put the key in square brackets."),
    ask("What does `{\"a\": 1}.get(\"b\", 5)` give?", ["`5`", "`1`", "An error"], 0, "The key is missing, so the default is returned."),
    ask("What does `\"x\" in d` check?", ["The values", "The keys", "Both"], 1, "`in` looks at keys."),
    ask("What happens when you assign to a key that already exists?", ["A second pair is added", "The old value is replaced", "An error"], 1, "Keys are unique."),
  ],
};

export default lesson;
