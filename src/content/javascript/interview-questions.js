import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "JavaScript interview questions",
  minutes: 10,
  body: [
    "These are questions that junior developers really get in job interviews about JavaScript. Cover the answer, say your own answer out loud, and then compare. Do not learn the answers word for word. An interviewer wants to hear the idea in your own words.",

    { heading: "Basics" },
    {
      qa: [
        ["Which data types does JavaScript have?", "Seven primitive types: `string`, `number`, `boolean`, `undefined`, `null`, `bigint` and `symbol`. Everything else is an object. Arrays and functions are objects too."],
        ["What is the difference between `var`, `let` and `const`?", "`let` and `const` live inside their block `{ }` and cannot be used before their line. `const` also cannot get a new value. `var` lives in its whole function and is `undefined` before its line, so you only meet it in old code."],
        ["Can you change an object that is declared with `const`?", "Yes. `const` only stops you from giving the name a new value. You can still add, change and remove properties of the object."],
        ["What is the difference between `==` and `===`?", "`===` is `true` only when the value and the type are the same. `==` converts the types first, so `5 == \"5\"` is `true`. Use `===` to avoid surprises."],
        ["What is the difference between `null` and `undefined`?", "`undefined` means that no value was given, for example a variable without a value or a property that does not exist. `null` is a value you set yourself to say: empty on purpose."],
        ["Which values count as false in a condition?", "`false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined` and `NaN`. Everything else counts as true, even `\"0\"`, `[]` and `{}`."],
      ],
    },

    { heading: "Functions and scope" },
    {
      qa: [
        ["What is a callback?", "A callback is a function that you pass to another function, so that it can call it later. `map`, `addEventListener` and `setTimeout` all take a callback."],
        ["What is the difference between a normal function and an arrow function?", "An arrow function is shorter and has no `this` of its own. It uses the `this` of the code around it, and it cannot be used with `new`. A normal function gets its `this` from the way it is called."],
        ["What is scope?", "Scope is the part of a program where a name can be used. A name made inside a function or a block cannot be used outside it. Inner code can use names from outer code, but not the other way round."],
        ["What is hoisting?", "JavaScript sets up the names of a scope before it runs any line of it. So you can call a function declaration above its line, and a `var` is `undefined` there. Reading a `let` or `const` early throws a `ReferenceError`, because the name is still in its temporal dead zone."],
        ["What is a closure?", "A closure is a function together with the variables that were around it when it was created. The function can still use those variables later, even after the outer function has finished."],
      ],
    },
    "Here each returned function is a closure. It remembers its own `greeting`.",
    {
      code: `function makeGreeter(greeting) {
  return (name) => greeting + ", " + name;
}

const hello = makeGreeter("Hello");
const salam = makeGreeter("Salam");

console.log(hello("Sara Khan"));
console.log(salam("Omar Ali"));`,
      output: "Hello, Sara Khan\nSalam, Omar Ali",
    },

    { heading: "Objects and this" },
    {
      qa: [
        ["What is the difference between copying a primitive and copying an object?", "A primitive, such as a number or a string, is copied as a value. A variable for an object only points to the object. So `const b = a` gives two names for one object, and a change made through `b` shows through `a` too."],
        ["What is the difference between a shallow copy and a deep copy?", "A shallow copy, such as `{ ...user }`, copies only the first level. Objects inside it are still shared with the original. A deep copy copies every level, and `structuredClone(user)` makes one."],
      ],
    },
    "The shallow copy shares `address` with `user`. The deep copy has its own.",
    {
      code: `const user = { name: "Sara Khan", address: { city: "Lahore" } };

const shallow = { ...user };
const deep = structuredClone(user);

shallow.address.city = "Karachi";

console.log(user.address.city);
console.log(deep.address.city);`,
      output: "Karachi\nLahore",
    },
    {
      qa: [
        ["What does `this` refer to?", "It depends on how the function is called. In `user.greet()`, `this` is `user`, the object before the dot. In a plain call such as `greet()`, it is `undefined` in strict mode."],
        ["What do `call`, `apply` and `bind` do?", "All three let you choose what `this` is. `call` and `apply` run the function at once, and `apply` takes the arguments as an array. `bind` does not run it. It returns a new function with `this` fixed."],
        ["What is a prototype?", "Every object has a hidden link to another object, called its prototype. When a property is missing on the object, JavaScript looks for it on the prototype. Classes use this to share their methods between all instances."],
      ],
    },

    { heading: "Arrays" },
    {
      qa: [
        ["What is the difference between `map` and `forEach`?", "Both run a function for every item. `map` returns a new array with the results. `forEach` returns nothing, so use it only to do something with each item, such as printing it."],
        ["What do `filter`, `find` and `reduce` do?", "`filter` returns a new array with the items that pass a test. `find` returns the first item that passes, or `undefined`. `reduce` combines all items into one value, such as a total."],
        ["What is the difference between `slice` and `splice`?", "`slice(start, end)` returns a copy of part of the array and leaves the array alone. `splice(start, count)` removes items from the array itself and can put new ones in their place."],
        ["How do you remove repeated values from an array?", "Put the items in a `Set`, which keeps each value only once. Then spread it back into an array: `[...new Set(list)]`."],
      ],
    },

    { heading: "Async" },
    {
      qa: [
        ["What is the difference between synchronous and asynchronous code?", "Synchronous code runs line by line, and each line waits for the one before it. Asynchronous code starts a task, such as a timer or a request, and lets the program go on. The result is handled later."],
        ["What is a promise?", "A promise is an object that stands for a result that arrives later. It starts as pending and then becomes fulfilled, with a value, or rejected, with an error. You read the result with `then` and `catch`, or with `await`."],
        ["What do `async` and `await` do?", "An `async` function always returns a promise. Inside it, `await` pauses the function until a promise is finished and gives you its result. You catch errors with `try` and `catch`."],
        ["What is the event loop?", "JavaScript runs one thing at a time. Callbacks from timers, clicks and promises wait in queues. When the current code has finished, the event loop runs all waiting promise callbacks, called microtasks, and then takes the next task, such as a timer."],
      ],
    },
    "A common follow-up is: what does this print, and why? `A` and `D` are normal lines. `C` is a microtask, so it runs before the timer `B`.",
    {
      code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
      output: "A\nD\nC\nB",
    },

    { heading: "In the browser" },
    {
      qa: [
        ["What is the DOM?", "The DOM (Document Object Model) is a set of objects that represents the page as a tree. JavaScript uses it to read and change what you see, for example with `document.querySelector`."],
        ["What is event bubbling?", "An event first runs the listeners on the element where it happened, then on its parent, and so on up to `document`. `event.stopPropagation()` stops it from going further up."],
        ["What is event delegation?", "You put one listener on a parent in place of one listener on every child. Events bubble up, so the parent hears them, and `event.target` tells you which child was used. It also works for children that are added later."],
        ["What does `event.preventDefault()` do?", "It stops the browser's usual action for that event, such as reloading the page when a form is sent or opening a link. Your own code still runs."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Start with one sentence that answers the question. Then give a small example.",
        "Think out loud. The interviewer wants to see how you reason, not only the final answer.",
        "Before you write code, repeat the task in your own words and ask about unclear cases, such as an empty array.",
        "Test your code with one small input, line by line, before you say it is done.",
        "If you do not know something, say so, and say what you would try or where you would look.",
      ],
    },
  ],
  code: `// Task: count how many times each word appears in a sentence.
// Try it: change the sentence, or split with "" to count letters.
function countWords(sentence) {
  const counts = {};

  for (const word of sentence.toLowerCase().split(" ")) {
    counts[word] = (counts[word] ?? 0) + 1;
  }

  return counts;
}

console.log(countWords("the cat and the dog and the bird"));`,
  quiz: [
    ask("What does `5 == \"5\"` give?", ["`false`", "`true`", "An error"], 1, "`==` converts the types before it compares. `5 === \"5\"` is `false`."),
    ask("`a` is an object and you write `const b = a`. Then you change `b.name`. What happens to `a.name`?", ["It changes too", "It stays the same", "An error is thrown"], 0, "Both names point to the same object."),
    ask("Which keyword makes a name that lives in its whole function, not only in its block?", ["`let`", "`const`", "`var`"], 2, "`let` and `const` stay inside their block `{ }`."),
  ],
};

export default lesson;
