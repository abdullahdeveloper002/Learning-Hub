import { ask } from "@/content/ask";

const lesson = {
  id: "map-filter-reduce",
  title: "Map, filter and reduce",
  minutes: 8,
  body: [
    { definition: "`map`, `filter` and `reduce` use one function on a whole group of items." },
    "You give them the function itself, often a `lambda`. `map` changes every item, `filter` keeps some of them, and `reduce` combines them into one value.",

    { heading: "Syntax" },
    { syntax: "map(function, items)\nfilter(function, items)\n\nfrom functools import reduce\nreduce(function, items)" },
    {
      table: [
        ["Part", "What it means"],
        ["`function`", "Passed without brackets. A `lambda` works well"],
        ["`items`", "A list or anything else you can loop over"],
        ["`list(...)`", "`map` and `filter` give values one at a time. Wrap them to get a list"],
        ["`from functools import reduce`", "`reduce` must be imported first"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "To change every item with a function you already have, such as `str`.",
        "To keep only the items that pass a test.",
        "To turn many values into one, such as a product or a largest value.",
      ],
    },

    { heading: "Examples" },
    "`map()` runs the function on each item.",
    {
      code: `numbers = [1, 2, 3, 4]
squares = map(lambda n: n * n, numbers)
print(list(squares))`,
      output: "[1, 4, 9, 16]",
    },
    "Watch `map(lambda n: n * 10, [1, 2, 3])` work through the items. `map` gives the results one by one, and `list()` collects them.",
    {
      steps: {
        lanes: ["numbers", "map results"],
        frames: [
          { lanes: [[1, 2, 3], []], note: "`map` has the function `lambda n: n * 10` and the items 1, 2 and 3." },
          { lanes: [[1, 2, 3], [10]], mark: [1], note: "The first item is 1. The lambda gives `1 * 10`, which is 10." },
          { lanes: [[1, 2, 3], [10, 20]], mark: [2], note: "The next item is 2. The lambda gives 20." },
          { lanes: [[1, 2, 3], [10, 20, 30]], mark: [3], note: "The last item is 3. The lambda gives 30." },
          { lanes: [[1, 2, 3], [10, 20, 30]], done: [10, 20, 30], note: "`list(...)` shows `[10, 20, 30]`. The first list is not changed." },
        ],
      },
    },
    "`filter()` keeps the items for which the function returns `True`.",
    {
      code: `marks = [35, 82, 47, 90]
passed = filter(lambda mark: mark >= 50, marks)
print(list(passed))`,
      output: "[82, 90]",
    },
    "`reduce()` takes the first two items, then uses that result with the next item, and so on.",
    {
      code: `from functools import reduce

total = reduce(lambda a, b: a + b, [1, 2, 3, 4])
print(total)`,
      output: "10",
    },
    { flow: ["1, 2, 3, 4", "3, 3, 4", "6, 4", "10"], caption: "reduce() with addition joins one pair at a time." },
    "Watch `reduce(lambda a, b: a + b, [1, 2, 4, 8])` join the items. The same idea works with the numbers 1, 2, 3, 4 above.",
    {
      steps: {
        frames: [
          { cells: [1, 2, 4, 8], note: "`reduce` starts with the whole list." },
          { cells: [1, 2, 4, 8], mark: [1, 2], note: "It takes the first two items, 1 and 2, and adds them: 3." },
          { cells: [3, 4, 8], mark: [3, 4], note: "3 takes the place of the pair. Now it takes 3 and the next item, 4, and adds them: 7." },
          { cells: [7, 8], mark: [7, 8], note: "7 takes their place. It adds 7 and 8: 15." },
          { cells: [15], done: [15], note: "One value is left, so `reduce` returns 15." },
        ],
      },
    },
    "`join()` needs text, so `map(str, ...)` turns numbers into text first. `\\n` puts each one on its own line.",
    {
      code: `table = [3 * n for n in range(1, 4)]
print("\\n".join(map(str, table)))`,
      output: "3\n6\n9",
    },

    { heading: "Which one to use" },
    {
      table: [
        ["Tool", "Gives", "Same idea as"],
        ["`map(f, items)`", "One result for each item", "`[f(x) for x in items]`"],
        ["`filter(f, items)`", "Only the items that pass", "`[x for x in items if f(x)]`"],
        ["`reduce(f, items)`", "One value", "A loop that keeps a running result"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Printing `map(...)` directly. You see an object, not the values. Use `list()`.",
        "Writing `map(str(), items)`. Pass the function without brackets: `str`.",
        "Forgetting to import `reduce`. This gives a `NameError`.",
      ],
    },
    { note: "For adding, `sum(items)` is simpler than `reduce`. For the biggest value, `max(items)` is simpler too." },

    { heading: "Practice" },
    {
      list: [
        "Make a list with the 7 times table. Join it into one string with each number on its own line.",
        "Use `filter()` to keep the numbers in a list that divide exactly by 5.",
        "Use `reduce()` to find the largest number in a list.",
      ],
    },
  ],
  code: `from functools import reduce

prices = [120, 45, 300, 80]

with_delivery = list(map(lambda p: p + 20, prices))
big = list(filter(lambda p: p > 100, prices))
total = reduce(lambda a, b: a + b, prices)

print(with_delivery)
print(big)
print(total)`,
  quiz: [
    ask("Which one keeps only some of the items?", ["`map`", "`filter`", "`reduce`"], 1, "`filter` keeps items for which the function is true."),
    ask("What does `list(map(len, [\"hi\", \"sun\"]))` give?", ["`[2, 3]`", "`5`", "`[\"hi\", \"sun\"]`"], 0, "`len` runs on each item."),
    ask("Where is `reduce` imported from?", ["`math`", "`random`", "`functools`"], 2, "Write `from functools import reduce`."),
    ask("What is `reduce(lambda a, b: a * b, [2, 3, 4])`?", ["`9`", "`24`", "`[6, 4]`"], 1, "2 × 3 = 6, then 6 × 4 = 24."),
  ],
};

export default lesson;
