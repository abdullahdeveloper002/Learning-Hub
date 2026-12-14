import { ask } from "@/content/ask";

const lesson = {
  id: "timers",
  title: "Timers",
  minutes: 7,
  body: [
    { definition: "A timer runs a function later. `setTimeout` runs it once after a delay, and `setInterval` runs it again and again." },
    "The delay is given in milliseconds: 1000 is one second. Setting a timer does not stop your program. The next line runs straight away.",

    "Watch `setInterval` tick three times and then stop.",
    {
      steps: {
        lanes: ["Timer", "Console"],
        frames: [
          { lanes: [["interval"], []], note: "`setInterval` starts a timer. It will call your function again and again." },
          { lanes: [["interval"], ["tick 1"]], mark: ["tick 1"], note: "After the first delay the function runs. `n` is 1, and it prints tick 1." },
          { lanes: [["interval"], ["tick 1", "tick 2"]], mark: ["tick 2"], note: "The timer calls it again. `n` is 2." },
          { lanes: [["interval"], ["tick 1", "tick 2", "tick 3"]], mark: ["tick 3"], note: "`n` is 3, so the function calls `clearInterval(id)`." },
          { lanes: [[], ["tick 1", "tick 2", "tick 3"]], note: "The timer is stopped. There are no more ticks." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const id = setTimeout(fn, delay, arg1, arg2);\nclearTimeout(id);\n\nconst id2 = setInterval(fn, delay);\nclearInterval(id2);" },
    {
      table: [
        ["Part", "What it means"],
        ["`fn`", "The function to run later. Give it without `()`"],
        ["`delay`", "How many milliseconds to wait"],
        ["`arg1`, `arg2`", "Optional values that are passed to `fn`"],
        ["`id`", "What you need to cancel the timer"],
        ["`clearTimeout`, `clearInterval`", "Cancel a timer"],
      ],
    },

    { heading: "When to use timers" },
    {
      list: [
        "To show a message after a short wait.",
        "To hide a notice after a few seconds.",
        "To build a clock or a countdown.",
        "To check for new data every few seconds.",
      ],
    },

    { heading: "Examples" },
    "The code after the timer runs first.",
    {
      code: `setTimeout((first, second) => console.log(first, second), 100, "Hello", "World");

console.log("Scheduled");`,
      output: "Scheduled\nHello World",
    },
    "If you change your mind, cancel the timer before it runs.",
    {
      code: `const id = setTimeout(() => console.log("never printed"), 100);

clearTimeout(id);
console.log("Cancelled");`,
      output: "Cancelled",
    },
    "An interval keeps going until you clear it.",
    { cells: ["start", "tick 1", "tick 2", "tick 3"], under: ["0 s", "1 s", "2 s", "3 s"], caption: "An interval of 1000 ms runs once every second" },
    {
      code: `let ticks = 0;

const id = setInterval(() => {
  ticks++;
  console.log("tick", ticks);
  if (ticks === 3) clearInterval(id);
}, 100);`,
      output: "tick 1\ntick 2\ntick 3",
    },

    { heading: "Timer reference" },
    {
      table: [
        ["Function", "What it does"],
        ["`setTimeout(fn, ms)`", "Runs `fn` once, after at least `ms` milliseconds"],
        ["`setInterval(fn, ms)`", "Runs `fn` every `ms` milliseconds"],
        ["`clearTimeout(id)`", "Cancels a timeout"],
        ["`clearInterval(id)`", "Stops an interval"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `setTimeout(save(), 1000)`. This runs `save` at once. Write `setTimeout(save, 1000)`.",
        "Forgetting `clearInterval`, so the work never stops.",
        "Counting on an exact time. A busy program runs the timer a little late.",
        "Putting `try` around `setTimeout`. It does not catch errors from the later function.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Print `Hello` and `World` after a delay of 2 seconds.",
        "Count down from 5, one number each second, then stop.",
        "Ask a server for fresh data every 5 seconds (see the Fetch lesson).",
      ],
    },
    { note: "Even a delay of `0` does not run at once. The function waits until the current code has finished." },
  ],
  code: `let seconds = 3;
console.log("Starting...");

const id = setInterval(() => {
  if (seconds === 0) {
    clearInterval(id);
    console.log("Time is up!");
    return;
  }
  console.log(seconds);
  seconds--;
}, 500);`,
  quiz: [
    ask("Which runs a function only once?", ["`setInterval`", "`setTimeout`", "`clearTimeout`"], 1, "`setInterval` repeats."),
    ask("How long is a delay of `2000`?", ["2 seconds", "20 seconds", "2000 seconds"], 0, "Delays are in milliseconds."),
    ask("How do you stop an interval?", ["`stopInterval(id)`", "`return`", "`clearInterval(id)`"], 2, "Pass the id that `setInterval` gave you."),
    ask("What is wrong with `setTimeout(hello(), 500)`?", ["The delay is too short", "`hello` runs immediately", "Nothing"], 1, "The `()` calls the function now."),
  ],
};

export default lesson;
