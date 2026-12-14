import { ask } from "@/content/ask";

const lesson = {
  id: "bit-manipulation",
  title: "Bit manipulation",
  minutes: 10,
  body: [
    { definition: "Bit manipulation means working directly with the `0` and `1` bits that make up a number, using operators such as `&`, `|`, `^`, `~`, `<<` and `>>`." },
    "A computer stores every whole number as bits. The number `5` is `101`: one four, no two, and one one. Bit operators work on those bits one by one, so they are very fast.",
    "In JavaScript, bit operators first turn a number into a 32-bit signed integer. Use them for whole numbers only.",

    { cells: [0, 1, 0, 1], under: ["8", "4", "2", "1"], mark: [1, 3], caption: "5 is 0101: the 4 bit and the 1 bit are on." },
    { cells: [0, 0, 1, 1], under: ["8", "4", "2", "1"], mark: [2, 3], caption: "3 is 0011: the 2 bit and the 1 bit are on." },
    { cells: [0, 0, 0, 1], under: ["8", "4", "2", "1"], mark: [3], caption: "5 & 3 is 0001, which is 1. AND keeps a bit only when both numbers have it." },

    { heading: "How it works" },
    {
      table: [
        ["Operator", "Name", "Rule", "Example"],
        ["`a & b`", "AND", "`1` only if both bits are `1`", "`5 & 3` is `1`"],
        ["`a | b`", "OR", "`1` if either bit is `1`", "`5 | 3` is `7`"],
        ["`a ^ b`", "XOR", "`1` if the bits differ", "`5 ^ 3` is `6`"],
        ["`~a`", "NOT", "Flips every bit", "`~5` is `-6`"],
        ["`a << n`", "Shift left", "Moves bits left, so it multiplies by `2ⁿ`", "`5 << 1` is `10`"],
        ["`a >> n`", "Shift right", "Moves bits right, so it divides by `2ⁿ` and rounds down", "`5 >> 1` is `2`"],
      ],
    },
    "XOR has two useful rules. A number XOR itself is `0`, and a number XOR `0` is itself. So pairs cancel each other out.",
    {
      flow: [["1 << 3", "the number 8"], ["n | 8", "turn the 8 bit on"], ["n & ~8", "turn it off"], ["n ^ 8", "flip it"]],
      caption: "A mask is a number with just the bit you care about turned on. Combine it with the three operators.",
    },

    { heading: "Syntax" },
    { syntax: `const isOn = (n >> i) & 1;
const turnOn = n | (1 << i);
const turnOff = n & ~(1 << i);
const flip = n ^ (1 << i);` },
    {
      table: [
        ["Part", "What it means"],
        ["`1 << i`", "A mask with only bit number `i` on. Bits are counted from `0` on the right"],
        ["`(n >> i) & 1`", "Moves bit `i` to the end and reads it"],
        ["`n | mask`", "Sets the bit"],
        ["`n & ~mask`", "Clears the bit"],
        ["`n ^ mask`", "Toggles the bit"],
      ],
    },

    { heading: "When to use bit tricks" },
    {
      list: [
        "Checking if a number is even or odd, or a power of two.",
        "Storing many yes or no flags in one number.",
        "Finding the one number that has no pair, using XOR.",
        "Looping over all subsets of a small set. Each number from `0` to `2ⁿ - 1` is one subset.",
        "Do not use them to look clever. Plain code is easier to read when speed does not matter.",
      ],
    },

    { heading: "Examples" },
    "The operators on `5` and `3`. `toString(2)` shows a number in binary.",
    {
      code: `console.log(5 & 3);
console.log(5 | 3);
console.log(5 ^ 3);
console.log(~5);
console.log(5 << 1);
console.log(5 >> 1);
console.log((13).toString(2));`,
      output: `1
7
6
-6
10
2
1101`,
    },
    "Reading, setting, clearing and flipping one bit of `13`, which is `1101`.",
    {
      code: `const n = 13;

console.log((n >> 1) & 1);   // bit 1 is off
console.log(n | (1 << 1));   // turn bit 1 on
console.log(n & ~(1 << 0));  // turn bit 0 off
console.log(n ^ (1 << 3));   // flip bit 3`,
      output: `0
15
12
5`,
    },
    "A power of two has exactly one bit on. Subtracting `1` flips that bit and all below it, so `n & (n - 1)` is `0`. The same trick, `n & (n - 1)`, removes the lowest bit that is on, which lets you count bits.",
    {
      code: `const isPowerOfTwo = (n) => n > 0 && (n & (n - 1)) === 0;

function countBits(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;
    count++;
  }
  return count;
}

console.log(isPowerOfTwo(16), isPowerOfTwo(18));
console.log(countBits(13));`,
      output: `true false
3`,
    },
    "XOR cancels pairs. Here every number appears twice, except one.",
    {
      code: `function single(numbers) {
  let result = 0;
  for (const n of numbers) result ^= n;
  return result;
}

console.log(single([4, 1, 2, 1, 2]));`,
      output: `4`,
    },

    { heading: "Time and space complexity" },
    {
      table: [
        ["Task", "Time", "Extra space"],
        ["One operator on one number", "`O(1)`", "`O(1)`"],
        ["Count bits with `n & (n - 1)`", "`O(k)`, where `k` is the number of bits that are on", "`O(1)`"],
        ["Find the single number with XOR", "`O(n)`", "`O(1)`"],
        ["Go through all subsets with a mask", "`O(2ⁿ)`", "`O(1)`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Mixing up `&` with `&&`. `&` works on bits, and `&&` works on true and false.",
        "Forgetting the brackets. `n & 1 === 0` does not work as you expect, because `===` is done first. Write `(n & 1) === 0`.",
        "Using bit tricks on numbers bigger than 32 bits or on decimals. The result is cut to a 32-bit integer.",
        "Expecting `~5` to be `2`. It is `-6`, because the sign bit flips too.",
        "Using `>>` on negative numbers when you want zero-filling. `>>>` fills with zeros.",
      ],
    },
    { note: "The main idea is: one number can hold many yes or no answers, and the operators change them all at once." },
  ],
  code: `const a = 5; // 0101
const b = 3; // 0011

console.log("a & b =", a & b);
console.log("a | b =", a | b);
console.log("a ^ b =", a ^ b);
console.log("a << 1 =", a << 1);
console.log("a >> 1 =", a >> 1);

console.log("5 in binary:", a.toString(2));
console.log("is 8 a power of two?", (8 & 7) === 0);
console.log("is 6 even?", (6 & 1) === 0);`,
  quiz: [
    ask("What is `6 & 3`? (`110` and `011`)", ["`2`", "`7`", "`5`"], 0, "Only the middle bit is on in both numbers."),
    ask("What does `n << 1` do?", ["Multiplies `n` by `2`", "Divides `n` by `2`", "Adds `1`"], 0, "Each shift to the left doubles the number."),
    ask("What is `7 ^ 7`?", ["`7`", "`0`", "`14`"], 1, "A number XOR itself is always `0`."),
    ask("Which check tells you that `n` is odd?", ["`(n & 1) === 1`", "`(n & 2) === 0`", "`n >> 1`"], 0, "The last bit is `1` for odd numbers."),
    ask("Why does `n & (n - 1)` equal `0` for a power of two?", ["Only one bit is on, and subtracting 1 turns it off and sets all lower bits", "It is always `0`", "Because `n` is even"], 0, "`1000 & 0111` is `0000`."),
  ],
};

export default lesson;
