import { ask } from "@/content/ask";

const lesson = {
  id: "web-storage",
  title: "Web storage",
  minutes: 8,
  body: [
    { definition: "Web storage lets a page save small pieces of text in the visitor's browser and read them again later." },
    "There are two stores. `localStorage` keeps data after the browser is closed. `sessionStorage` keeps it only for one tab, until that tab is closed.",
    "Each item has a key (its name) and a value. Both are strings. The data stays in this browser: it is not sent to a server, and another device cannot see it. Each website has its own storage.",

    {
      compare: [
        {
          title: "localStorage",
          tone: "good",
          lines: [
            "Stays after the browser is closed",
            "Shared by every tab of the site"
          ]
        },
        {
          title: "sessionStorage",
          tone: "plain",
          lines: [
            "Gone when the tab is closed",
            "Each tab has its own copy"
          ]
        }
      ],
      caption: "Both keep text in this browser only. Nothing is sent to a server."
    },

    { heading: "Syntax" },
    {
      syntax: `localStorage.setItem("key", "value");
const value = localStorage.getItem("key");
localStorage.removeItem("key");`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`localStorage`", "The store. Write `sessionStorage` for the one-tab store"],
        ["`setItem(key, value)`", "Saves a value, replacing any old one with that key"],
        ["`getItem(key)`", "Reads a value. Gives `null` if the key is not there"],
        ["`removeItem(key)`", "Deletes one item"],
      ],
    },

    { heading: "When to use web storage" },
    {
      list: [
        "To remember a setting, such as a dark theme or a language.",
        "To keep a draft, so a reload does not lose typed text.",
        "To keep a to-do list or a game score on one device.",
        "Not for passwords, bank details or login tokens. Any script on the page can read the storage.",
      ],
    },

    "Both stores keep text in the browser. Step through a day: the page saves a value, you close the tab, and you come back later.",
    {
      steps: {
        lanes: ["Page code", "localStorage", "sessionStorage"],
        frames: [
          { lanes: [[], [], []], note: "A first visit. Both stores are empty." },
          {
            lanes: [["save theme", "save step"], [], []],
            mark: ["save theme", "save step"],
            note: "The page runs `localStorage.setItem(\"theme\", \"dark\")` and `sessionStorage.setItem(\"step\", \"2\")`.",
          },
          {
            lanes: [[], ["theme=dark"], ["step=2"]],
            mark: ["theme=dark", "step=2"],
            note: "Both values are saved in the browser, as text.",
          },
          {
            lanes: [[], ["theme=dark"], []],
            note: "You close the tab. `sessionStorage` is cleared. `localStorage` stays.",
          },
          {
            lanes: [["read theme"], ["theme=dark"], []],
            mark: ["read theme"],
            note: "Next day you open the site again. The page asks for `localStorage.getItem(\"theme\")`.",
          },
          {
            lanes: [["dark"], ["theme=dark"], []],
            mark: ["dark"],
            note: "It gets \"dark\" back, so the page can use the dark theme straight away.",
          },
        ],
      },
    },

    { heading: "Examples" },
    "Count visits. (The short name `output` finds the element with that `id`.) The value comes back as a string, so `Number` turns it into a number before adding 1.",
    {
      code: `<p id="output"></p>
<script>
  const visits = Number(localStorage.getItem("visits")) + 1;
  localStorage.setItem("visits", visits);
  output.textContent = "Visit number " + visits;
</script>`,
    },
    "A list cannot be stored as it is. `JSON.stringify` turns it into text and `JSON.parse` turns the text back into a list.",
    {
      code: `<p id="output"></p>
<script>
  const fruit = ["apple", "mango"];
  localStorage.setItem("fruit", JSON.stringify(fruit));

  const saved = JSON.parse(localStorage.getItem("fruit"));
  output.textContent = saved[1]; // mango
</script>`,
    },
    "A browser can refuse storage, for example when the visitor blocks site data. Using it then causes an error, so `try` and `catch` keep the page working.",
    {
      code: `<p id="output"></p>
<script>
  try {
    sessionStorage.setItem("step", "2");
  } catch (error) {
    output.textContent = "Your progress cannot be saved here.";
  }
</script>`,
    },

    { heading: "The two stores" },
    {
      table: [
        ["Question", "localStorage", "sessionStorage"],
        ["How long is data kept?", "Until it is deleted", "Until the tab is closed"],
        ["Survives a reload?", "Yes", "Yes"],
        ["Shared between tabs of one site?", "Yes", "No"],
        ["Sent to the server?", "No", "No"],
      ],
    },
    "Both stores also have `clear()`, which removes all of the site's items from that store, and `length`, the number of items. Space is limited, usually to about 5 MB for each store.",

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting that values are strings. A stored `5` comes back as `\"5\"`, and `\"5\" + 1` gives `\"51\"`.",
        "Storing an object without `JSON.stringify`. You get the useless text `[object Object]`.",
        "Not handling `null` when nothing has been saved yet.",
        "Treating saved data as permanent or safe. The visitor can change or delete it at any time.",
      ],
    },
    { note: "The preview on this site runs in a locked frame, so `localStorage` and `sessionStorage` cause an error there. The examples above will not run in it. The practice code catches the error and says so. To try real storage, save the code as an `.html` file and open it in your browser." },
  ],
  code: `<label for="name">Your name</label><br>
<input id="name">
<button id="save">Save</button>
<button id="forget">Forget</button>
<p id="greeting"></p>
<p><small id="info"></small></p>

<script>
  const input = document.getElementById("name");
  const greeting = document.getElementById("greeting");
  const info = document.getElementById("info");
  let store;

  try {
    store = window.localStorage;
    info.textContent = "Storage works. Your name stays after you close the page.";
  } catch (error) {
    // This preview blocks storage, so keep the name in memory instead.
    const memory = new Map();
    store = {
      getItem: (key) => memory.get(key) ?? null,
      setItem: (key, value) => memory.set(key, value),
      removeItem: (key) => memory.delete(key),
    };
    info.textContent = "This preview blocks storage (" + error.name + "). The name is only kept until you press Run.";
  }

  function greet() {
    const name = store.getItem("name");
    greeting.textContent = name ? "Hello, " + name + "!" : "No name saved.";
  }

  document.getElementById("save").addEventListener("click", () => {
    store.setItem("name", input.value);
    greet();
  });
  document.getElementById("forget").addEventListener("click", () => {
    store.removeItem("name");
    greet();
  });
  greet();
</script>`,
  quiz: [
    ask("Which store is emptied when the tab is closed?", ["`localStorage`", "`sessionStorage`", "Both of them"], 1, "`sessionStorage` lasts only as long as its tab."),
    ask("What does `getItem` give for a key that was never saved?", ["`null`", "`0`", "An empty list"], 0, "`null` means there is no item with that key."),
    ask("How do you save a list in web storage?", ["Pass the list straight to `setItem`", "Use `getItem` twice", "Turn it into text with `JSON.stringify`"], 2, "Storage holds only strings."),
    ask("Which of these should you not put in web storage?", ["A password", "A chosen theme", "A game score"], 0, "Any script on the page can read the storage."),
  ],
};

export default lesson;
