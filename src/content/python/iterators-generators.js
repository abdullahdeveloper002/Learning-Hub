import { ask } from "@/content/ask";

const lesson = {
  id: "iterators-generators",
  title: "Iterators and generators",
  minutes: 9,
  body: [
    { definition: "An iterator gives values one at a time. A generator is an easy way to make an iterator, using a function with `yield`." },
    "A `for` loop uses an iterator behind the scenes. A generator makes each value only when it is asked for, so it does not need to keep them all in memory.",

    { heading: "Syntax" },
    { syntax: "iterator = iter(items)\nnext(iterator)\n\ndef generator():\n    yield value\n\n(expression for item in items)" },
    {
      table: [
        ["Part", "What it means"],
        ["`iter(items)`", "Gets an iterator from a list, string and so on"],
        ["`next(iterator)`", "Asks for the next value"],
        ["`yield value`", "Hands out a value and pauses the function here"],
        ["`( ... for ... )`", "A generator written in one line"],
      ],
    },

    { heading: "When to use a generator" },
    {
      list: [
        "When there are very many values and you need one at a time.",
        "When a series has no natural end.",
        "When you only need to go through the values once.",
      ],
    },

    { heading: "Examples" },
    "`next()` moves through an iterator step by step.",
    {
      code: `colours = iter(["red", "green"])
print(next(colours))
print(next(colours))
print(next(colours, "no more"))`,
      output: "red\ngreen\nno more",
    },
    "A generator function pauses at each `yield` and continues from there next time.",
    {
      code: `def countdown(start):
    while start > 0:
        yield start
        start -= 1

for number in countdown(3):
    print(number)`,
      output: "3\n2\n1",
    },
    "Watch `for number in countdown(3)`. The generator runs only when the loop asks for a value, and it pauses at every `yield`.",
    {
      steps: {
        lanes: ["Generator", "Handed out"],
        stack: [0],
        frames: [
          { lanes: [["not started"], []], note: "`countdown(3)` makes a generator. No code inside it has run yet." },
          { lanes: [["running"], []], mark: ["running"], note: "The `for` loop asks for a value. The generator starts and runs until it reaches `yield`." },
          { lanes: [["paused"], [3]], mark: [3], note: "It reaches `yield start`, and `start` is 3. It hands out 3 and pauses. The loop prints 3." },
          { lanes: [["running"], [3]], mark: ["running"], note: "The loop asks again. The generator wakes up right after the `yield` and runs `start -= 1`, so `start` is 2." },
          { lanes: [["paused"], [3, 2]], mark: [2], note: "It reaches `yield` again, hands out 2 and pauses." },
          { lanes: [["running"], [3, 2]], mark: ["running"], note: "Asked again, it wakes up and `start` becomes 1." },
          { lanes: [["paused"], [3, 2, 1]], mark: [1], note: "It hands out 1 and pauses." },
          { lanes: [["finished"], [3, 2, 1]], done: [3, 2, 1], note: "Asked once more, `start` becomes 0. `start > 0` is false, so the function ends. The generator is finished and the loop stops." },
        ],
      },
    },
    {
      sequence: {
        actors: ["for loop", "countdown(3)"],
        steps: [
          ["for loop", "countdown(3)", "next()"],
          ["countdown(3)", "for loop", "yield 3", "reply"],
          ["for loop", "countdown(3)", "next()"],
          ["countdown(3)", "for loop", "yield 2", "reply"],
          ["for loop", "countdown(3)", "next()"],
          ["countdown(3)", "for loop", "yield 1", "reply"],
          ["countdown(3)", "for loop", "nothing left: stop", "reply"],
        ],
      },
      caption: "The loop asks, the generator answers with `yield` and pauses. At the end the loop stops by itself.",
    },
    "A generator can be endless, because you decide when to stop asking.",
    {
      code: `def even_numbers():
    number = 0
    while True:
        yield number
        number += 2

evens = even_numbers()
print([next(evens) for _ in range(4)])`,
      output: "[0, 2, 4, 6]",
    },
    "A generator can be used only once.",
    {
      code: `squares = (n * n for n in range(4))
print(sum(squares))
print(sum(squares))`,
      output: "14\n0",
    },

    { heading: "Making your own iterator class" },
    "A class becomes an iterator when it has `__iter__` and `__next__`. Raising `StopIteration` says there is nothing left.",
    {
      code: `class UpTo:
    def __init__(self, limit):
        self.number = 0
        self.limit = limit

    def __iter__(self):
        return self

    def __next__(self):
        if self.number >= self.limit:
            raise StopIteration
        self.number += 1
        return self.number

print(list(UpTo(3)))`,
      output: "[1, 2, 3]",
    },

    { heading: "Words and tools" },
    {
      table: [
        ["Term", "Meaning"],
        ["Iterable", "Something you can loop over: list, string, dictionary"],
        ["Iterator", "The object that hands out the values one by one"],
        ["Generator", "An iterator made with `yield` or a generator expression"],
        ["`StopIteration`", "The signal that there are no more values"],
        ["`list(generator)`", "Collects the remaining values into a list"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling a generator function and expecting the values. `countdown(3)` gives a generator object. Loop over it.",
        "Looping over the same generator twice. The second time it is empty.",
        "Calling `list()` on an endless generator. It never finishes.",
      ],
    },
    { note: "`return` ends a function for good. `yield` only pauses it." },
  ],
  code: `def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

for number in fibonacci():
    if number > 50:
        break
    print(number)`,
  quiz: [
    ask("Which keyword makes a function a generator?", ["`yield`", "`return`", "`next`"], 0, "A function containing `yield` is a generator function."),
    ask("What does `next()` do?", ["Starts the iterator again", "Gives the next value", "Skips to the end"], 1, "It asks the iterator for one more value."),
    ask("What is `list(x for x in (1, 2))` if you run it on the same generator a second time?", ["`[1, 2]`", "An error", "`[]`"], 2, "A generator is used up after one pass."),
    ask("Why can a generator save memory?", ["It stores values on disk", "It makes the numbers smaller", "It creates values only when asked"], 2, "It does not build the whole list first."),
  ],
};

export default lesson;
