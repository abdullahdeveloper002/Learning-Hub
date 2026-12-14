import { ask } from "@/content/ask";

const lesson = {
  id: "hash-maps",
  title: "Hash maps",
  minutes: 8,
  body: [
    { definition: "A hash map is a data structure that stores key and value pairs and can usually find a value from its key in constant time." },
    "A hash map stores key and value pairs and finds a key in `O(1)` on average. In JavaScript, use `Map`.",
    "Inside, a hash function turns each key into a number that picks a storage place. Two keys can pick the same place, which is called a collision. Collisions are why the worst case is slower than the average.",
    "A common trick: remember what you have seen so you never need a second loop.",

    { flow: [["Key", "'apple'"], ["Hash function", "makes a number, say 7"], ["Place", "7 % 5 = 2"], ["Bucket 2", "holds the value"]], caption: "How a hash map finds a place. The same key always gives the same place, so lookup goes straight there." },
    { cells: ["-", "-", "apple", "pear, kiwi", "-"], mark: [3], labels: { 3: "collision" }, caption: "Five buckets. Two keys, `pear` and `kiwi`, landed in bucket 3. The map compares the keys inside that bucket." },

    { heading: "How it works" },
    {
      list: [
        "To store a pair, the map hashes the key to choose a place.",
        "It puts the key and value in that place. If the key is already stored, the value is replaced.",
        "To look up a key, it hashes the key again and goes straight to the same place.",
        "If several keys share a place, it compares them to find the right one.",
        "`Map` does all of this for you.",
      ],
    },

    {
      steps: {
        lanes: ["To add", "Bucket 0", "Bucket 1", "Bucket 2", "Bucket 3", "Bucket 4"],
        frames: [
          { lanes: [["plum", "pear", "kiwi"], [], [], [], [], []], note: "Three keys to store in five buckets. A bucket is a place that can hold keys." },
          { lanes: [["pear", "kiwi"], [], [], ["plum"], [], []], mark: ["plum"], note: "The hash function turns plum into 7. 7 % 5 = 2. Put plum in bucket 2." },
          { lanes: [["kiwi"], [], [], ["plum"], ["pear"], []], mark: ["pear"], note: "The hash function turns pear into 13. 13 % 5 = 3. Put pear in bucket 3." },
          { lanes: [[], [], [], ["plum"], ["pear", "kiwi"], []], mark: ["kiwi", "pear"], note: "The hash function turns kiwi into 8. 8 % 5 = 3. Bucket 3 already holds pear. This is a collision, so both keys stay in bucket 3." },
          { lanes: [[], [], [], ["plum"], ["pear", "kiwi"], []], mark: ["kiwi"], done: ["pear"], note: "To find kiwi: hash it again to get 8, and 8 % 5 = 3. Go straight to bucket 3. Compare the keys there: pear is not kiwi, then kiwi is. Found." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const map = new Map();

map.set(key, value);
map.get(key);
map.has(key);
map.delete(key);
map.size;

for (const [key, value] of map) { }` },
    {
      table: [
        ["Part", "What it means"],
        ["`set(key, value)`", "Adds a pair, or replaces the value of an existing key"],
        ["`get(key)`", "Returns the value, or `undefined` if the key is missing"],
        ["`has(key)`", "True if the key is stored"],
        ["`delete(key)`", "Removes the pair"],
        ["`size`", "The number of pairs"],
      ],
    },

    { heading: "When to use a hash map" },
    {
      list: [
        "To look something up by a name or id.",
        "To count how often each item appears.",
        "To group items that share something.",
        "To remember values already seen. If you need no values, use a `Set`.",
      ],
    },

    { heading: "Examples" },
    "Count how often each letter appears.",
    {
      code: `const counts = new Map();

for (const letter of "banana") {
  counts.set(letter, (counts.get(letter) ?? 0) + 1);
}

console.log(counts);`,
      output: `{"b":1,"a":3,"n":2}`,
    },
    "A `Set` finds the first value that appears for a second time.",
    {
      code: `function firstRepeat(list) {
  const seen = new Set();
  for (const item of list) {
    if (seen.has(item)) return item;
    seen.add(item);
  }
  return null;
}

console.log(firstRepeat([3, 1, 4, 1, 5, 3]));`,
      output: "1",
    },
    "A map of lists can group words by their first letter.",
    {
      code: `const groups = new Map();

for (const word of ["apple", "banana", "avocado"]) {
  const key = word[0];
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(word);
}

console.log(groups);`,
      output: `{"a":["apple","avocado"],"b":["banana"]}`,
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Operation", "Average", "Worst case"],
        ["`set`", "`O(1)`", "`O(n)`"],
        ["`get` and `has`", "`O(1)`", "`O(n)`"],
        ["`delete`", "`O(1)`", "`O(n)`"],
        ["Visit every pair", "`O(n)`", "`O(n)`"],
      ],
    },
    "A map with `n` pairs takes `O(n)` space.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `map[key] = value`. That sets a plain property, not a map entry. Use `set`.",
        "Using `if (map.get(key))` when the value can be 0. Use `has` to ask whether the key exists.",
        "Expecting two objects that look the same to be the same key. Object keys are compared by identity.",
        "Using a plain object for keys that users type. Names such as `constructor` already exist on it.",
      ],
    },
    { note: "If you search the same list inside a loop, a `Map` or `Set` can often remove the inner search." },
  ],
  code: `// Which two positions add up to target?
function twoSum(numbers, target) {
  const seen = new Map(); // value -> position

  for (let i = 0; i < numbers.length; i++) {
    const need = target - numbers[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(numbers[i], i);
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([3, 2, 4], 6));`,
  quiz: [
    ask("Average cost of looking up a key?", ["`O(1)`", "`O(n)`", "`O(n²)`"], 0, "The key is turned into a position directly."),
    ask("Why does `twoSum` need only one loop?", ["The array is small", "The map remembers earlier values", "It guesses"], 1, "Each lookup replaces a whole inner loop."),
    ask("What does `map.get` return for a key that is not stored?", ["`null`", "`0`", "`undefined`"], 2, "Use `has` if you need to tell a missing key from a stored `undefined`."),
    ask("You only need to remember which values you have seen. What fits best?", ["A `Set`", "A sorted array", "A stack"], 0, "A `Set` stores values without extra data and checks them quickly."),
  ],
};

export default lesson;
