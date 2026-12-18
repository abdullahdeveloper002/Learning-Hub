import { ask } from "@/content/ask";

const lesson = {
  id: "events",
  title: "Events",
  minutes: 8,
  body: [
    { definition: "An event is a named signal that something happened. An `EventEmitter` is an object that sends events with `emit` and runs the functions that listen for them, added with `on`." },
    "In the browser you listened for clicks with `addEventListener`. Node.js has no buttons, but the same idea is everywhere in it. A server emits an event for each request. A stream emits one for each piece of data. Learn `on` and `emit` once, and you can read all of them.",
    {
      sequence: {
        actors: ["Your code", "Emitter", "Listener"],
        steps: [
          ["Your code", "Emitter", "on(\"order\", fn)"],
          ["Your code", "Emitter", "emit(\"order\", \"tea\")"],
          ["Emitter", "Listener", "fn(\"tea\")"],
        ],
      },
      caption: "`on` stores a listener. `emit` calls every listener stored under that name.",
    },

    { heading: "Syntax" },
    { syntax: `import { EventEmitter } from "node:events";

const emitter = new EventEmitter();

emitter.on(eventName, listener);
emitter.emit(eventName, value1, value2);` },
    {
      table: [
        ["Part", "What it means"],
        ["`eventName`", "A string you choose, such as `\"order\"`"],
        ["`listener`", "The function to run each time the event happens"],
        ["`emit`", "Sends the event. The extra values are passed to every listener"],
      ],
    },
    {
      code: `import { EventEmitter } from "node:events";

const shop = new EventEmitter();

shop.on("order", (item, quantity) => {
  console.log(\`New order: \${quantity} x \${item}\`);
});

shop.emit("order", "tea", 2);
shop.emit("order", "samosa", 6);`,
      output: "New order: 2 x tea\nNew order: 6 x samosa",
    },

    { heading: "Several listeners" },
    {
      code: `import { EventEmitter } from "node:events";

const shop = new EventEmitter();

shop.on("order", (item) => console.log("Kitchen: cook", item));
shop.on("order", (item) => console.log("Cashier: bill for", item));

console.log("Before emit");
shop.emit("order", "biryani");
console.log("After emit");`,
      output: "Before emit\nKitchen: cook biryani\nCashier: bill for biryani\nAfter emit",
    },
    "One event can have many listeners. They run in the order they were added. `emit` calls them at once and waits for them, so `After emit` prints last. Events are a way to organise code. They do not make it run in the background.",

    { heading: "Listen one time: once" },
    "A listener added with `once` runs for the first event and is then removed.",
    {
      code: `import { EventEmitter } from "node:events";

const door = new EventEmitter();

door.once("open", () => console.log("Welcome, first customer"));
door.on("open", () => console.log("Door opened"));

door.emit("open");
door.emit("open");`,
      output: "Welcome, first customer\nDoor opened\nDoor opened",
    },

    { heading: "Remove a listener: off" },
    "`off` needs the same function that you gave to `on`. That is why the listener here has a name. The last line also shows what `emit` returns: `true` when at least one listener heard the event, and `false` when nobody did.",
    {
      code: `import { EventEmitter } from "node:events";

const news = new EventEmitter();

function reader(title) {
  console.log("Reading:", title);
}

news.on("post", reader);
news.emit("post", "Node.js basics");

news.off("post", reader);
console.log(news.emit("post", "Nobody reads this"));`,
      output: "Reading: Node.js basics\nfalse",
    },

    { heading: "Your own emitter class" },
    "Most emitters in Node.js are built like this: a class that extends `EventEmitter` and emits events while it works.",
    {
      code: `import { EventEmitter } from "node:events";

class Download extends EventEmitter {
  start() {
    this.emit("progress", 50);
    this.emit("progress", 100);
    this.emit("done");
  }
}

const download = new Download();

download.on("progress", (percent) => console.log(\`\${percent}%\`));
download.on("done", () => console.log("Finished"));

download.start();`,
      output: "50%\n100%\nFinished",
    },

    { heading: "The error event" },
    "The event name `\"error\"` is special. If you emit it and nobody listens, Node.js throws the error and the program stops. With a listener, the program goes on.",
    {
      code: `import { EventEmitter } from "node:events";

const task = new EventEmitter();

task.on("error", (error) => {
  console.log("Problem:", error.message);
});

task.emit("error", new Error("Disk is full"));
console.log("Still running");`,
      output: "Problem: Disk is full\nStill running",
    },
    {
      table: [
        ["Method", "What it does"],
        ["`on(name, fn)`", "Runs `fn` every time the event happens"],
        ["`once(name, fn)`", "Runs `fn` for the next event only"],
        ["`off(name, fn)`", "Removes that listener"],
        ["`emit(name, ...values)`", "Sends the event to every listener"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Emitting before the listener is added. An event is not saved for later. Nobody hears it.",
        "Misspelling the event name. `\"oder\"` is a valid name too, so there is no error and nothing happens.",
        "Calling `off` with a new arrow function. It is a different function, so nothing is removed.",
        "Having no listener for `\"error\"` on an emitter that can fail. One failure stops the program.",
      ],
    },
  ],
  quiz: [
    ask("Which method sends an event?", ["`on`", "`emit`", "`once`"], 1, "`emit` sends the event. `on` and `once` listen for it."),
    ask("How many times does a listener added with `once` run?", ["One time", "Two times", "Every time the event happens"], 0, "It is removed after the first event."),
    ask("You call `emit(\"save\")`, and only afterwards `on(\"save\", fn)`. What happens to that first event?", ["`fn` runs as soon as it is added", "Node.js throws an error", "Nothing. No listener was there to hear it"], 2, "Events are not stored. Add the listener before you emit."),
    ask("What happens when an `\"error\"` event is emitted and nobody listens for it?", ["Nothing", "The error is thrown and the program stops", "Node.js prints a warning and goes on"], 1, "`\"error\"` is the one event name that Node.js treats this way."),
  ],
};

export default lesson;
