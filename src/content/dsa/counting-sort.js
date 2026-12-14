import { ask } from "@/content/ask";

const lesson = {
  id: "counting-sort",
  title: "Counting sort",
  minutes: 9,
  body: [
    { definition: "Counting sort is a sorting algorithm for whole numbers that counts how many times each value appears and then uses the counts to put the values in order." },
    "Most sorting algorithms compare two items to decide which comes first. Counting sort never compares items with each other. It uses each value as an index in an array of counts.",
    "This can be very fast, but only when the values are whole numbers in a small range, such as test scores from 0 to 100. It does not work directly on decimals or on any text.",

    { cells: [2, 1, 3], under: ["count of 1", "count of 2", "count of 3"], caption: "The counts for `[3, 1, 2, 3, 1, 3]`. The value 1 appears twice, 2 once and 3 three times." },
    { cells: [1, 1, 2, 3, 3, 3], mark: [0, 1, 5], braces: [[0, 1, "1 twice"], [2, 2, "2 once"], [3, 5, "3 three times"]], caption: "Writing each value out as many times as it was counted gives the sorted list. No two items were compared." },

    { heading: "How it works" },
    {
      list: [
        "Find the smallest and largest values.",
        "Make an array of zeros with one place for every possible value between them.",
        "Walk through the list and add 1 to the count of each value.",
        "Walk through the counts from small to large.",
        "Write each value out as many times as it was counted.",
      ],
    },

    {
      steps: {
        lanes: ["List", "Counts", "Sorted"],
        frames: [
          { lanes: [["3", "1", "2", "3", "1", "3"], ["1:0", "2:0", "3:0"], []], note: "The list is on the left. Each value 1, 2 and 3 has a count of 0. Counts are shown as value:count." },
          { lanes: [["1", "2", "3", "1", "3"], ["1:0", "2:0", "3:1"], []], mark: ["3:1"], note: "Take 3 off the list. Add 1 to the count of 3. It is now 1." },
          { lanes: [["2", "3", "1", "3"], ["1:1", "2:0", "3:1"], []], mark: ["1:1"], note: "Take 1 off the list. Add 1 to the count of 1. It is now 1." },
          { lanes: [["3", "1", "3"], ["1:1", "2:1", "3:1"], []], mark: ["2:1"], note: "Take 2 off the list. Add 1 to the count of 2. It is now 1." },
          { lanes: [["1", "3"], ["1:1", "2:1", "3:2"], []], mark: ["3:2"], note: "Take 3 off the list. Add 1 to the count of 3. It is now 2." },
          { lanes: [["3"], ["1:2", "2:1", "3:2"], []], mark: ["1:2"], note: "Take 1 off the list. Add 1 to the count of 1. It is now 2." },
          { lanes: [[], ["1:2", "2:1", "3:3"], []], mark: ["3:3"], note: "Take 3 off the list. Add 1 to the count of 3. It is now 3." },
          { lanes: [[], ["1:2", "2:1", "3:3"], ["1", "1"]], mark: ["1:2"], note: "Write 1 out 2 times, because its count is 2." },
          { lanes: [[], ["1:2", "2:1", "3:3"], ["1", "1", "2"]], mark: ["2:1"], note: "Write 2 out 1 time, because its count is 1." },
          { lanes: [[], ["1:2", "2:1", "3:3"], ["1", "1", "2", "3", "3", "3"]], mark: ["3:3"], note: "Write 3 out 3 times, because its count is 3." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: `const min = Math.min(...list);
const max = Math.max(...list);
const counts = new Array(max - min + 1).fill(0);

for (const value of list) counts[value - min]++;

const sorted = [];
for (let i = 0; i < counts.length; i++) {
  for (let c = 0; c < counts[i]; c++) sorted.push(i + min);
}` },
    {
      table: [
        ["Part", "What it means"],
        ["`min`, `max`", "The ends of the range of values"],
        ["`max - min + 1`", "How many different values are possible. This is called `k`"],
        ["`counts[value - min]`", "The count for one value. Taking away `min` makes the index start at `0`, even with negative numbers"],
        ["`i + min`", "Turns the index back into the value"],
      ],
    },
    "The short form above is for a list that has at least one item.",

    { heading: "When to use counting sort" },
    {
      list: [
        "The values are whole numbers.",
        "The range `k` is not much bigger than the number of items `n`.",
        "You sort many items with few different values, such as ages or grades.",
        "As a step inside radix sort, which sorts numbers one digit at a time.",
      ],
    },

    { heading: "Examples" },
    "The count array records how often each value appears. Here the values are from 0 to 3.",
    {
      code: `const list = [2, 0, 3, 2, 2];
const counts = new Array(4).fill(0);

for (const value of list) counts[value]++;

console.log(counts);`,
      output: "[1,0,3,1]",
    },
    "Taking away the smallest value lets the same idea work with negative numbers.",
    {
      code: `function countingSort(list) {
  if (list.length === 0) return [];
  const min = Math.min(...list);
  const max = Math.max(...list);
  const counts = new Array(max - min + 1).fill(0);
  for (const value of list) counts[value - min]++;

  const sorted = [];
  for (let i = 0; i < counts.length; i++) {
    for (let c = 0; c < counts[i]; c++) sorted.push(i + min);
  }
  return sorted;
}

console.log(countingSort([3, -1, 2, -1, 0]));
console.log(countingSort([]));`,
      output: "[-1,-1,0,2,3]\n[]",
    },
    "To sort objects, the stable version turns the counts into running totals. Each total says where that group ends. It then reads the input from the back, so equal items keep their order.",
    {
      code: `const students = [
  { name: "Ana", grade: 2 },
  { name: "Ben", grade: 1 },
  { name: "Cai", grade: 2 },
  { name: "Dee", grade: 1 },
];

const counts = new Array(3).fill(0); // grades 0 to 2
for (const s of students) counts[s.grade]++;
for (let g = 1; g < counts.length; g++) counts[g] += counts[g - 1];

const sorted = new Array(students.length);
for (let i = students.length - 1; i >= 0; i--) {
  const s = students[i];
  counts[s.grade]--;
  sorted[counts[s.grade]] = s;
}

console.log(sorted.map((s) => s.name));`,
      output: `["Ben","Dee","Ana","Cai"]`,
    },

    { heading: "Time and space complexity" },
    "`n` is the number of items and `k` is the size of the range of values.",
    {
      table: [
        ["Version", "Time (best, average and worst)", "Extra space", "Stable"],
        ["Simple, writing a new list of numbers", "`O(n + k)`", "`O(n + k)`", "Not a question for plain numbers"],
        ["Simple, writing back into the input", "`O(n + k)`", "`O(k)`", "Not a question for plain numbers"],
        ["With running totals, for objects", "`O(n + k)`", "`O(n + k)`", "Yes"],
      ],
    },
    "When `k` is about the size of `n` or smaller, the time is `O(n)`. When `k` is huge, it is slow and wastes memory. Sorting just `[1, 1000000000]` would need a billion counts.",

    { heading: "Common mistakes" },
    {
      list: [
        "Using it when the range is far bigger than the list.",
        "Making the count array one place too short. The size is `max - min + 1`.",
        "Using `Math.max(...list)` on a very long array. It can throw an error. Find `min` and `max` with a loop instead.",
        "Using a negative number as an index. Take away `min` first.",
        "Using it on decimals such as `2.5`, which are not valid array indexes.",
        "In the stable version, reading the input from the front while counting down. Equal items then come out in reverse order.",
      ],
    },
    { note: "Counting sort can beat `O(n log n)` because it does not compare items. The price is that it only works for small ranges of whole numbers." },
  ],
  code: `const list = [4, 2, 2, 8, 3, 3, 1];
const max = Math.max(...list);
const counts = new Array(max + 1).fill(0); // for values 0 and up

for (const value of list) counts[value]++;
console.log("counts:", counts);

const sorted = [];
for (let value = 0; value < counts.length; value++) {
  for (let c = 0; c < counts[value]; c++) sorted.push(value);
  console.log("after value", value, sorted);
}`,
  quiz: [
    ask("Which data suits counting sort best?", ["Names of people", "A million ages from 0 to 120", "Ten prices with decimals"], 1, "Many whole numbers in a small range."),
    ask("What is its time cost, where `k` is the size of the range?", ["`O(n + k)`", "`O(n log n)`", "`O(n × k)`"], 0, "It walks the list once and the counts once."),
    ask("The values go from `5` to `9`. How many places does the count array need if you take away `min`?", ["`9`", "`4`", "`5`"], 2, "`9 - 5 + 1` is `5`."),
    ask("In the stable version, why read the input from the back?", ["So equal items keep their original order", "So it uses less memory", "So negative numbers work"], 0, "The last of the equal items is placed in the last slot of its group."),
  ],
};

export default lesson;
