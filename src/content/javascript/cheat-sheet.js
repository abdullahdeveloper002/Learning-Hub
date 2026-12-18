import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "JavaScript cheat sheet",
  minutes: 8,
  body: [
    { definition: "One page with the JavaScript from this course, grouped by what you want to do. Keep it open while you practise." },

    { heading: "Store a value" },
    {
      table: [
        ["Code", "What it does"],
        ["`const price = 40;`", "A name that keeps its value"],
        ["`let score = 0;`", "A name that can get a new value"],
        ["`typeof value`", "The type as text, such as `\"number\"`"],
        ["`Number(\"7\")`", "Text to number: `7`"],
        ["`String(7)`", "Number to text: `\"7\"`"],
        ["`parseInt(\"12px\", 10)`", "The whole number at the start: `12`"],
        ["`Boolean(value)`", "`true` or `false`"],
      ],
    },
    "In a condition these count as false: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined` and `NaN`. Everything else counts as true.",

    { heading: "Compare and decide" },
    {
      table: [
        ["Code", "What it does"],
        ["`a === b`", "Same value and same type"],
        ["`a !== b`", "Not the same"],
        ["`a && b`", "And: both must be true"],
        ["`a || b`", "Or: one is enough"],
        ["`!a`", "Not: true becomes false"],
        ["`a ?? b`", "`b` only when `a` is `null` or `undefined`"],
        ["`test ? a : b`", "`a` when the test is true, otherwise `b`"],
        ["`if (test) { } else { }`", "Runs one block or the other"],
      ],
    },

    { heading: "Repeat" },
    {
      table: [
        ["Code", "What it does"],
        ["`for (let i = 0; i < 5; i++) { }`", "Runs 5 times, with `i` from 0 to 4"],
        ["`for (const item of list) { }`", "Once for each item of an array"],
        ["`for (const key in object) { }`", "Once for each key of an object"],
        ["`while (test) { }`", "Runs as long as the test is true"],
        ["`break;`", "Leaves the loop"],
        ["`continue;`", "Jumps to the next round"],
      ],
    },

    { heading: "Write a function" },
    {
      table: [
        ["Code", "What it does"],
        ["`function add(a, b) { return a + b; }`", "A function declaration"],
        ["`const add = (a, b) => a + b;`", "The same as an arrow function"],
        ["`add(2, 3)`", "Calls the function. Gives `5`"],
        ["`function greet(name = \"friend\") { }`", "A default for a missing argument"],
        ["`function total(...numbers) { }`", "Collects all arguments in one array"],
      ],
    },

    { heading: "Work with text" },
    {
      table: [
        ["Code", "What it does"],
        ["`text.length`", "The number of characters"],
        ["`text.toUpperCase()`", "The text in capital letters"],
        ["`text.trim()`", "Without spaces at the ends"],
        ["`text.includes(\"cat\")`", "`true` if the text contains `cat`"],
        ["`text.slice(0, 3)`", "The first three characters"],
        ["`text.split(\",\")`", "An array of the parts between commas"],
        ["`text.replaceAll(\"a\", \"b\")`", "Every `a` becomes `b`"],
        ["`\"5\".padStart(2, \"0\")`", "Fills up to two characters: `\"05\"`"],
      ],
    },
    "Text in backtick quotes can hold values. Write `${name}` inside it and the value of `name` appears there.",

    { heading: "Work with numbers" },
    {
      table: [
        ["Code", "What it does"],
        ["`Math.round(4.6)`", "The nearest whole number: `5`"],
        ["`Math.floor(4.6)`", "Rounds down: `4`"],
        ["`Math.max(3, 9, 5)`", "The biggest: `9`"],
        ["`Math.random()`", "A random number from 0 up to, but not including, 1"],
        ["`10 % 3`", "The remainder: `1`"],
        ["`(3.14159).toFixed(2)`", "Text with two decimals: `\"3.14\"`"],
        ["`Number.isNaN(value)`", "`true` if the value is `NaN`"],
      ],
    },

    { heading: "Change an array" },
    {
      table: [
        ["Code", "What it does"],
        ["`list.push(item)`", "Adds to the end"],
        ["`list.pop()`", "Removes the last item and gives it back"],
        ["`list.unshift(item)`", "Adds to the start"],
        ["`list.shift()`", "Removes the first item and gives it back"],
        ["`list.splice(1, 2)`", "Removes 2 items, starting at index 1"],
        ["`list.sort((a, b) => a - b)`", "Sorts numbers from small to big"],
        ["`list.reverse()`", "Turns the order around"],
      ],
    },
    "These seven change the array itself. The methods in the next table leave it alone and give back something new.",

    { heading: "Read an array" },
    {
      table: [
        ["Code", "What it does"],
        ["`list.includes(item)`", "`true` if the item is in the array"],
        ["`list.indexOf(item)`", "Its index, or `-1` when it is missing"],
        ["`list.slice(1, 3)`", "A copy of the items at index 1 and 2"],
        ["`list.join(\", \")`", "One text made of all items"],
        ["`list.map((n) => n * 2)`", "A new array with every item changed"],
        ["`list.filter((n) => n > 5)`", "A new array with the items that pass"],
        ["`list.find((n) => n > 5)`", "The first item that passes, or `undefined`"],
        ["`list.some(test)`, `list.every(test)`", "Does any item pass? Do all pass?"],
        ["`list.reduce((sum, n) => sum + n, 0)`", "One value from all items, here the total"],
        ["`list.toSorted()`", "A sorted copy"],
        ["`[...list, item]`", "A copy with one more item"],
      ],
    },

    { heading: "Work with an object" },
    {
      table: [
        ["Code", "What it does"],
        ["`user.name`", "Reads a property"],
        ["`user[key]`", "Reads the property whose name is in `key`"],
        ["`user.age = 21;`", "Adds or changes a property"],
        ["`delete user.age;`", "Removes a property"],
        ["`user.address?.city`", "`undefined`, not an error, when there is no address"],
        ["`Object.keys(user)`", "An array of the keys"],
        ["`Object.entries(user)`", "An array of `[key, value]` pairs"],
        ["`const { name, age } = user;`", "Takes two properties out into variables"],
        ["`{ ...user, age: 22 }`", "A copy with one property changed"],
      ],
    },

    { heading: "JSON, Set, Map and dates" },
    {
      table: [
        ["Code", "What it does"],
        ["`JSON.stringify(value)`", "Turns a value into JSON text"],
        ["`JSON.parse(text)`", "Turns JSON text back into a value"],
        ["`new Set(list)`", "A collection without repeats"],
        ["`set.has(value)`", "`true` if the value is in the set"],
        ["`map.set(key, value)`", "Saves a value under a key"],
        ["`map.get(key)`", "Reads the value for a key"],
        ["`new Date()`", "This moment"],
        ["`date.getFullYear()`", "The year, such as `2026`"],
      ],
    },

    { heading: "Change the page" },
    {
      table: [
        ["Code", "What it does"],
        ["`document.querySelector(\".card\")`", "The first element that matches"],
        ["`document.querySelectorAll(\"li\")`", "All elements that match"],
        ["`element.textContent = \"Hi\";`", "Changes the text"],
        ["`element.classList.toggle(\"open\")`", "Adds the class, or removes it if it is there"],
        ["`element.setAttribute(\"href\", url)`", "Sets an attribute"],
        ["`document.createElement(\"li\")`", "Makes a new element"],
        ["`parent.append(child)`", "Puts it on the page, at the end of `parent`"],
        ["`element.remove()`", "Takes it off the page"],
      ],
    },

    { heading: "Events, storage and timers" },
    {
      table: [
        ["Code", "What it does"],
        ["`button.addEventListener(\"click\", fn)`", "Runs `fn` on every click"],
        ["`event.target`", "The element where the event started"],
        ["`event.preventDefault()`", "Stops the browser's usual action, such as sending a form"],
        ["`input.value`", "The text in a field"],
        ["`localStorage.setItem(\"theme\", \"dark\")`", "Saves text in the browser"],
        ["`localStorage.getItem(\"theme\")`", "Reads it back, or gives `null`"],
        ["`setTimeout(fn, 1000)`", "Runs `fn` once, after one second"],
        ["`setInterval(fn, 1000)`", "Runs `fn` every second"],
        ["`clearInterval(id)`", "Stops an interval"],
      ],
    },

    { heading: "Wait and handle errors" },
    {
      table: [
        ["Code", "What it does"],
        ["`promise.then((value) => { })`", "Runs when the promise is fulfilled"],
        ["`promise.catch((error) => { })`", "Runs when it is rejected"],
        ["`async function load() { }`", "A function that may use `await`"],
        ["`const data = await promise;`", "Waits for the result"],
        ["`await Promise.all([a, b])`", "Waits for several promises together"],
        ["`const response = await fetch(url);`", "Asks a server and waits for the answer"],
        ["`await response.json()`", "Reads the answer as JSON"],
        ["`try { } catch (error) { }`", "Catches an error, so the program can go on"],
        ["`throw new Error(\"message\");`", "Reports a problem yourself"],
      ],
    },

    { heading: "Classes and modules" },
    {
      table: [
        ["Code", "What it does"],
        ["`class User { }`", "A plan for making objects"],
        ["`constructor(name) { this.name = name; }`", "Runs for each new object"],
        ["`new User(\"Sara Khan\")`", "Makes one object from the class"],
        ["`class Admin extends User { }`", "A class that builds on another class"],
        ["`super(name);`", "Calls the constructor of the parent class"],
        ["`export const tax = 0.17;`", "Shares a name from a file"],
        ["`import { tax } from \"./prices.js\";`", "Uses that name in another file"],
      ],
    },
    { note: "Do not learn this page by heart. Look a row up, type it in the editor and change it. After a few times you will remember it." },
  ],
  code: `// A small report that uses rows from several tables.
// Try it: change a mark, add a student, or raise passMark.
const students = [
  { name: "Sara Khan", city: "Lahore", marks: [78, 91, 85] },
  { name: "Omar Ali", city: "Karachi", marks: [45, 62, 58] },
  { name: "Ayesha Malik", city: "Lahore", marks: [88, 94, 97] },
];
const passMark = 60;

const averageOf = (list) => list.reduce((sum, n) => sum + n, 0) / list.length;

const report = students.map(({ name, city, marks }) => ({
  name,
  city,
  average: Math.round(averageOf(marks)),
}));

for (const row of report) {
  const result = row.average >= passMark ? "pass" : "fail";
  console.log(\`\${row.name}: \${row.average} \${result}\`);
}

const cities = new Set(report.map((row) => row.city));
console.log([...cities]);

const best = report.find((row) => row.average > 90);
console.log(best?.name ?? "Nobody is above 90");
console.log(JSON.stringify(report[0]));`,
  quiz: [
    ask("Which method gives back a new array and leaves the old one alone?", ["`push`", "`map`", "`splice`"], 1, "`map` builds a new array. `push` and `splice` change the array itself."),
    ask("Which line turns JSON text back into a value?", ["`JSON.parse(text)`", "`JSON.stringify(text)`", "`text.split(\",\")`"], 0, "`parse` reads JSON text. `stringify` goes the other way."),
    ask("What does `a ?? b` give when `a` is `0`?", ["`b`", "An error", "`0`"], 2, "`??` only moves on to `b` when `a` is `null` or `undefined`."),
  ],
};

export default lesson;
