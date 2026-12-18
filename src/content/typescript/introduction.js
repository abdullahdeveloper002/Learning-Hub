import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "What is TypeScript?",
  minutes: 6,
  body: [
    { definition: "TypeScript is JavaScript with types added. A type says what kind of value something is, such as a string or a number." },
    "In JavaScript, many mistakes show up only when the code runs, sometimes in front of a user. TypeScript reads your code first and reports those mistakes before anything runs. You should know the basics of JavaScript before this course: variables, functions, arrays and objects.",
    {
      flow: [["You write", "a .ts file"], ["TypeScript checks", "finds mistakes"], ["Types removed", "plain .js is left"], ["JavaScript runs", "browser or Node.js"]],
      caption: "TypeScript works before the code runs. What runs in the end is ordinary JavaScript.",
    },

    { heading: "The problem it solves" },
    "This JavaScript function adds a tax of 20 to a price. The second call passes text by mistake. JavaScript does not complain. It joins the text and the number, and the answer is wrong.",
    {
      code: `function addTax(price) {
  return price + 20;
}

console.log(addTax(250));
console.log(addTax("250"));`,
      output: "270\n25020",
      language: "js",
    },
    "Here is the same function in TypeScript. The part `: number` after `price` says that `price` must be a number. Now the wrong call is reported as an error.",
    {
      code: `function addTax(price: number) {
  return price + 20;
}

console.log(addTax(250));
console.log(addTax("250"));
// Error: Argument of type 'string' is not assignable to parameter of type 'number'.`,
    },
    "Your code editor shows this error while you type, with a red line under `\"250\"`. You fix it at once, and the mistake never reaches a user.",

    { heading: "TypeScript becomes JavaScript" },
    "Browsers and Node.js run JavaScript. They do not understand types. So before a TypeScript file runs, a tool removes the types and writes plain JavaScript. This step is called compiling, and the tool is called a compiler.",
    {
      compare: [
        { title: "You write (TypeScript)", lines: ["`const city: string = \"Lahore\";`", "`let age: number = 20;`"] },
        { title: "What runs (JavaScript)", tone: "good", lines: ["`const city = \"Lahore\";`", "`let age = 20;`"] },
      ],
      caption: "The types are only for the check. They are gone when the code runs.",
    },
    {
      code: `const city: string = "Lahore";
const students: number = 120;

console.log(city, students);`,
      output: "Lahore 120",
    },

    { heading: "What you get" },
    {
      list: [
        "Mistakes are found early: a wrong type, a misspelled property name, a missing argument.",
        "The editor helps more. It knows what is inside every object, so it can offer the property names as you type.",
        "The code explains itself. A type tells the next reader what a function expects and what it gives back.",
        "Changes are safer. When you rename or change something, TypeScript shows every place that must change with it.",
      ],
    },

    { heading: "Where it is used" },
    {
      table: [
        ["Place", "How TypeScript is used"],
        ["React and Next.js", "`create-next-app` offers TypeScript when you start a project"],
        ["Angular", "Angular projects are written in TypeScript"],
        ["Node.js servers", "The server code is written in `.ts` files and compiled, or run by a tool that removes the types"],
        ["Libraries on npm", "Many libraries include types, so your editor can check how you call them"],
        ["VS Code", "The editor itself is written in TypeScript"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Thinking TypeScript replaces JavaScript. It is JavaScript with one thing added, so everything you already know still works.",
        "Thinking the browser runs TypeScript. The browser runs the JavaScript that is left after the types are removed.",
        "Thinking TypeScript makes a program faster. The JavaScript that runs is the same. The gain is fewer mistakes.",
        "Thinking TypeScript checks values while the program runs. It checks the code you wrote. Data that arrives later, for example from a server, is not checked. A later lesson covers that.",
      ],
    },
    { note: "The editor on this page runs your code and shows what `console.log` prints. It does not report type errors. The next lesson explains why, and how to see them." },
  ],
  code: `// TypeScript is JavaScript with types.
// Try: change 250 to another price, or change the name.
function addTax(price: number) {
  return price + 20;
}

const student: string = "Sara Khan";
const fee: number = addTax(250);

console.log(student, "pays", fee);`,
  quiz: [
    ask("What is TypeScript?", ["A new language that replaces JavaScript", "JavaScript with types added", "A faster engine for running JavaScript"], 1, "It is JavaScript plus types, and it is turned back into plain JavaScript."),
    ask("When does TypeScript report a type mistake?", ["Before the code runs", "Only when a user reaches that line", "After the program has finished"], 0, "It checks the code while you write it and when you compile it."),
    ask("What does the browser run in the end?", ["The `.ts` file", "Only the types", "The plain JavaScript left after the types are removed"], 2, "Browsers do not understand types, so the types are removed first."),
    ask("Does TypeScript make a program run faster?", ["Yes, always", "No, the JavaScript that runs is the same", "Only in the browser"], 1, "The benefit is fewer mistakes, not more speed."),
  ],
};

export default lesson;
