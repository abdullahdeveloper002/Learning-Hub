import { ask } from "@/content/ask";

const lesson = {
  id: "dates",
  title: "Dates",
  minutes: 7,
  body: [
    { definition: "A `Date` is an object that stores one moment in time as the number of milliseconds since 1 January 1970 (UTC)." },
    "A `Date` holds a moment in time. `new Date()` is now.",
    "Months are counted from 0, so January is 0 and December is 11. Days of the month start at 1.",

    {
      cells: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      mark: [0, 11],
      caption: "The number under each month is what `getMonth()` returns. January is 0 and December is 11.",
    },

    "Watch which month a number means in a `Date`.",
    {
      steps: {
        frames: [
          { cells: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], note: "A `Date` counts months from 0. January is 0 and December is 11. The number under each month is its index." },
          { cells: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], labels: { month: 0 }, mark: ["Jan"], note: "`new Date(2025, 0, 15).getMonth()` is 0. That is January." },
          { cells: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], labels: { month: 2 }, mark: ["Mar"], note: "`new Date(2025, 2, 1).getMonth()` is 2. That is March, not February." },
          { cells: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], labels: { month: 11 }, mark: ["Dec"], note: "`new Date(2025, 11, 25).getMonth()` is 11. That is December. The day of the month is different: it starts at 1." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "new Date()\nnew Date(year, monthIndex, day, hours, minutes)\nnew Date(\"2026-03-15T14:30:00\")\n\ndate.getFullYear()" },
    {
      table: [
        ["Part", "What it means"],
        ["`new Date()`", "The current date and time"],
        ["`year`", "The full year, such as `2026`"],
        ["`monthIndex`", "0 for January up to 11 for December"],
        ["`day`", "Day of the month, starting at 1"],
        ["`hours, minutes`", "Optional. They are 0 if you leave them out"],
        ["`\"2026-03-15T14:30:00\"`", "A date written as text in the standard format"],
      ],
    },

    { heading: "When to use dates" },
    {
      list: [
        "To show today's date.",
        "To record when something happened.",
        "To count the days until a deadline.",
        "To sort items from oldest to newest.",
      ],
    },

    { heading: "Examples" },
    "`getDay` gives the day of the week, with 0 for Sunday. `getDate` gives the day of the month.",
    {
      code: `const date = new Date(2026, 2, 15, 14, 30);
console.log(date.getMonth());
console.log(date.getDate());
console.log(date.getDay());
console.log(date.getHours(), date.getMinutes());`,
      output: "2\n15\n0\n14 30",
    },
    "To add days, use `setDate`. It moves into the next month when needed.",
    {
      code: `const due = new Date(2026, 0, 28);
due.setDate(due.getDate() + 7);
console.log(due.toDateString());`,
      output: "Wed Feb 04 2026",
    },
    "Subtracting two dates gives milliseconds. `Date.UTC` avoids clock changes such as summer time.",
    {
      code: `const start = Date.UTC(2026, 1, 1);
const end = Date.UTC(2026, 2, 1);
const msPerDay = 1000 * 60 * 60 * 24;
console.log((end - start) / msPerDay);`,
      output: "28",
    },

    { heading: "Date method reference" },
    {
      table: [
        ["Method", "What it gives"],
        ["`getFullYear()`", "The year"],
        ["`getMonth()`", "Month, 0 to 11"],
        ["`getDate()`", "Day of the month, 1 to 31"],
        ["`getDay()`", "Day of the week, 0 (Sunday) to 6"],
        ["`getHours()` / `getMinutes()`", "The time"],
        ["`getTime()`", "Milliseconds since 1970"],
        ["`setFullYear()`, `setMonth()`, `setDate()`", "Change part of the date"],
        ["`toISOString()`", "Standard text in UTC"],
        ["`toLocaleDateString()`", "Text in the user's local style"],
        ["`Date.now()`", "The current time in milliseconds"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `new Date(2026, 3, 1)` for 1 March. Month 3 is April.",
        "Using `getDay` when you want the day of the month. Use `getDate`.",
        "Forgetting `new`. `Date()` alone returns a string, not a date object.",
        "Thinking `\"2026-03-15\"` is local time. A date without a time is read as UTC, so it can show as the day before in some places.",
      ],
    },
    { note: "The `get` methods use the time zone of the computer. Two people in different places can see different hours for the same moment." },
  ],
  code: `const launch = new Date(2026, 0, 15);
console.log(launch.getFullYear(), launch.getMonth(), launch.getDate());
console.log(launch.toDateString());

const later = new Date(2026, 1, 1);
const days = (later - launch) / (1000 * 60 * 60 * 24);
console.log(days, "days between");`,
  quiz: [
    ask("What number is March?", ["`2`", "`3`"], 0, "Counting starts at 0."),
    ask("What does subtracting two dates give?", ["A date", "Milliseconds"], 1, "Divide to get seconds, hours or days."),
    ask("Which method gives the day of the month?", ["`getDate()`", "`getDay()`", "`getMonth()`"], 0, "`getDay()` gives the day of the week."),
    ask("What does `getDay()` return for a Sunday?", ["`1`", "`7`", "`0`"], 2, "The week is counted from 0, starting on Sunday."),
  ],
};

export default lesson;
