import { ask } from "@/content/ask";

const lesson = {
  id: "generators",
  title: "Generators",
  minutes: 8,
  body: [
    { definition: "A generator is a function that can pause and continue later. It gives out values one at a time." },
    "A normal function runs to the end and returns once. A generator stops at each `yield`, hands out a value and waits. When you ask for the next value, it goes on from the same place, with its variables unchanged.",
    "Calling a generator does not run its code. It gives you a generator object, and each call to `next()` on that object runs the code up to the next `yield`.",

    {
      sequence: {
        actors: ["Your code", "Generator"],
        steps: [
          ["Your code", "Generator", "next()"],
          ["Generator", "Your code", "yield 1 (paused)", "reply"],
          ["Your code", "Generator", "next()"],
          ["Generator", "Your code", "done: true", "reply"],
        ],
      },
      caption: "The generator runs only when you call `next()`. It pauses at each `yield` and waits.",
    },

    "Watch a generator pause and continue.",
    {
      steps: {
        lanes: ["Generator", "You get"],
        frames: [
          { lanes: [["not started"], []], note: "`const g = gen()` does not run any of the code. It gives you a generator that waits." },
          { lanes: [["at yield 1"], ["1"]], mark: ["at yield 1", "1"], note: "`g.next()` runs the code up to the first `yield`. It hands out 1 and pauses there." },
          { lanes: [["at yield 2"], ["1", "2"]], mark: ["at yield 2", "2"], note: "`g.next()` again continues from the same place. It runs to the next `yield` and hands out 2." },
          { lanes: [["finished"], ["1", "2", "3 (done)"]], mark: ["finished", "3 (done)"], note: "The next `g.next()` runs `return 3`. The result is 3 with `done: true`. The generator is finished." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "function* name() {\n  yield first;\n  yield second;\n}\n\nconst gen = name();\ngen.next(); // { value: first, done: false }" },
    {
      table: [
        ["Part", "What it means"],
        ["`function*`", "The star makes it a generator"],
        ["`yield`", "Hands out a value and pauses here"],
        ["`gen`", "The generator object. It remembers where it paused"],
        ["`next()`", "Runs on to the next `yield`"],
        ["`value`", "What was yielded"],
        ["`done`", "`true` when the function has finished"],
      ],
    },

    { heading: "When to use generators" },
    {
      list: [
        "To make a series of values only when each one is needed.",
        "To describe a series with no end, such as ID numbers.",
        "To let `for...of` loop over your own data.",
        "When a simple array is enough, use the array. It is easier to read.",
      ],
    },

    { heading: "Examples" },
    "The messages show when the code runs: only when you call `next()`.",
    {
      code: `function* colors() {
  console.log("start");
  yield "red";
  console.log("resumed");
  yield "blue";
}

const gen = colors();
console.log("created");
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().done);`,
      output: "created\nstart\nred\nresumed\nblue\ntrue",
    },
    "`for...of` and the spread `...` call `next()` for you, and stop when `done` is `true`.",
    {
      code: `function* range(start, end) {
  for (let n = start; n <= end; n++) {
    yield n;
  }
}

for (const n of range(1, 3)) {
  console.log(n);
}
console.log([...range(5, 8)]);`,
      output: "1\n2\n3\n[5,6,7,8]",
    },
    "An endless loop is safe here, because the generator pauses after every value.",
    {
      code: `function* ids() {
  let id = 1;
  while (true) {
    yield id;
    id++;
  }
}

const nextId = ids();
console.log(nextId.next().value);
console.log(nextId.next().value);
console.log(nextId.next().value);`,
      output: "1\n2\n3",
    },

    { heading: "Generator reference" },
    {
      table: [
        ["Code", "What it does"],
        ["`yield value`", "Hands out one value and pauses"],
        ["`yield* other`", "Hands out all values of another generator or list, one by one"],
        ["`return value`", "Ends the generator. `for...of` does not include this value"],
        ["`gen.next()`", "Gives an object with `value` and `done`"],
        ["`gen.next(input)`", "Continues, and `input` becomes the result of the paused `yield`"],
        ["`for (const x of gen)`", "Loops over the yielded values"],
        ["`[...gen]`", "Collects the yielded values into an array"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Leaving out the star. `yield` is then not understood.",
        "Expecting `name()` to run the code. It only creates the generator object.",
        "Looping over the same generator object twice. After it is done, it gives no more values.",
        "Spreading a generator that never ends. The program cannot finish.",
        "Writing `yield` inside a callback, such as the one for `forEach`. Use a `for...of` loop instead.",
      ],
    },
    { note: "Think of `yield` as a bookmark. The function gives you a value and keeps its place until you come back." },
  ],
  code: `function* steps() {
  yield "wake up";
  yield "eat";
  yield "learn";
}

const day = steps();
console.log(day.next().value);

for (const step of day) {
  console.log("then", step);
}

function* evens() {
  for (let n = 0; ; n += 2) yield n;
}

for (const n of evens()) {
  if (n > 6) break;
  console.log(n);
}`,
  quiz: [
    ask("Which line starts a generator function?", ["`function numbers()`", "`function* numbers()`", "`yield function numbers()`"], 1, "The star marks a generator."),
    ask("What happens when you call a generator function?", ["You get a generator object, and no code runs yet", "All the code runs at once", "You get the first value"], 0, "The code starts at the first `next()`."),
    ask("What does `done: true` mean?", ["An error happened", "The generator is paused at a `yield`", "The generator has finished"], 2, "There are no more values to give."),
    ask("What does `yield` do?", ["Ends the function for good", "Repeats the last line", "Gives out a value and pauses"], 2, "The function continues from there on the next `next()`."),
    ask("Why can a generator use `while (true)`?", ["The loop is ignored", "It pauses at every `yield`", "It stops after 100 values"], 1, "It only moves on when you ask for another value."),
  ],
};

export default lesson;
