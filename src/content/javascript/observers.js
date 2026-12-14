import { ask } from "@/content/ask";

const lesson = {
  id: "observers",
  title: "Observers",
  minutes: 8,
  kind: "web",
  body: [
    { definition: "An observer is a browser tool that watches something and calls your function when it changes. There is one for what is visible, one for size and one for the page structure." },
    "You could check the page again and again with a timer, but that wastes work. An observer lets the browser tell you when something happens, and only then your code runs.",
    "All three observers work the same way: create one with a callback, tell it what to watch with `observe`, and stop it with `disconnect`.",

    {
      flow: [
        ["Create", "new Observer(callback)"],
        ["Watch", "observer.observe(element)"],
        ["Browser calls you", "callback(entries)"],
        ["Stop", "observer.disconnect()"],
      ],
      via: ["then", "when it changes", "when done"],
      mark: [2],
      caption: "The same four steps work for every observer",
    },

    {
      compare: [
        { title: "IntersectionObserver", lines: ["Watches visibility", "Is it on the screen?", "Lazy images, infinite lists"] },
        { title: "ResizeObserver", lines: ["Watches size", "Did the box change size?", "Charts, responsive parts"] },
        { title: "MutationObserver", lines: ["Watches the page tree", "Was something added or changed?", "Reacting to other scripts"] },
      ],
      caption: "Three observers, three kinds of change",
    },

    "Watch an `IntersectionObserver` call your function as a box scrolls in and out.",
    {
      steps: {
        lanes: ["On screen", "Callback"],
        frames: [
          { lanes: [[], []], note: "`observer.observe(box)` starts watching. The box is still below the screen, so nothing happens." },
          { lanes: [["box"], ["in view"]], mark: ["box", "in view"], note: "You scroll down and the box comes into view. The browser calls your callback with `isIntersecting: true`." },
          { lanes: [[], ["in view", "out of view"]], mark: ["out of view"], note: "You scroll past it. The browser calls your callback again with `isIntersecting: false`. You did not need a timer to check." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const observer = new IntersectionObserver((entries) => {\n  for (const entry of entries) {\n    // entry.isIntersecting\n  }\n}, options);\n\nobserver.observe(element);\nobserver.unobserve(element);\nobserver.disconnect();" },
    {
      table: [
        ["Part", "What it means"],
        ["`callback(entries)`", "Runs when something changes. `entries` is a list of changes"],
        ["`observe(element)`", "Starts watching an element"],
        ["`unobserve(element)`", "Stops watching one element"],
        ["`disconnect()`", "Stops watching everything"],
        ["`entry.isIntersecting`", "`true` when the element is visible (IntersectionObserver)"],
        ["`entry.contentRect`", "The new size of the element (ResizeObserver)"],
        ["`records`", "A list of page changes (MutationObserver)"],
      ],
    },

    { heading: "When to use observers" },
    {
      list: [
        "Load an image only when the user scrolls near it.",
        "Load more items when the user reaches the end of a list.",
        "Play a video only while it is on the screen.",
        "Redraw a chart when its box changes size.",
        "React when a script adds or removes items on the page.",
      ],
    },

    { heading: "Example: all three" },
    "Scroll the box to see the green target appear. Press the buttons to make the box taller and to add an item.",
    {
      code: `<div id="box" style="height:90px;overflow:auto;border:1px solid gray">
  <div style="height:140px">Scroll down</div>
  <p id="target" style="padding:16px;background:#cfc;color:#000">I am the target</p>
  <div style="height:140px"></div>
</div>

<p id="seen">Target hidden</p>
<p id="sizeText"></p>
<ul id="list"></ul>
<p id="count">Items: 0</p>
<button id="grow">Make box taller</button>
<button id="add">Add item</button>

<script>
  new IntersectionObserver((entries) => {
    seen.textContent = entries[0].isIntersecting ? "Target visible" : "Target hidden";
  }, { root: box }).observe(target);

  new ResizeObserver((entries) => {
    sizeText.textContent = "Box height: " + Math.round(entries[0].contentRect.height);
  }).observe(box);

  new MutationObserver(() => {
    count.textContent = "Items: " + list.children.length;
  }).observe(list, { childList: true });

  grow.onclick = () => { box.style.height = "150px"; };
  add.onclick = () => {
    const item = document.createElement("li");
    item.textContent = "New item";
    list.append(item);
  };
</script>`,
      language: "html",
    },
    "In the code above, `{ root: box }` tells the observer to use the box as the window to look through. Without `root`, it uses the screen.",
    "To load an image only when it is near the screen, stop watching once it has loaded:",
    {
      code: `const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.src = entry.target.dataset.src;
      observer.unobserve(entry.target);
    }
  }
});

document.querySelectorAll("img[data-src]").forEach((img) => observer.observe(img));`,
    },

    { heading: "Options and details" },
    {
      table: [
        ["Name", "What it does"],
        ["`root`", "The element to look through. The screen if you leave it out"],
        ["`threshold`", "How much must show, from `0` to `1`, before the callback runs"],
        ["`rootMargin`", "Grows or shrinks the root, so you can react a little early"],
        ["`{ childList: true }`", "MutationObserver: watch for added or removed children"],
        ["`{ attributes: true }`", "MutationObserver: watch for changed attributes"],
        ["`{ subtree: true }`", "MutationObserver: also watch everything inside"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting to call `observe`. Creating the observer alone watches nothing.",
        "Changing the size inside a `ResizeObserver` callback in a way that changes the size again. This makes a loop.",
        "Never calling `disconnect`. The observer keeps running and keeps objects in memory.",
        "Using a `MutationObserver` without saying what to watch. `observe` needs an options object.",
      ],
    },
    { note: "An observer callback receives a list. Even for one element, loop over `entries`, or read `entries[0]` on purpose." },
  ],
  code: `<div id="box" style="height:90px;overflow:auto;border:1px solid gray">
  <div style="height:140px">Scroll down</div>
  <p id="target" style="padding:16px;background:#cfc;color:#000">I am the target</p>
  <div style="height:140px"></div>
</div>

<p id="seen">Target hidden</p>
<p id="sizeText"></p>
<ul id="list"></ul>
<p id="count">Items: 0</p>
<button id="grow">Make box taller</button>
<button id="add">Add item</button>

<script>
  new IntersectionObserver((entries) => {
    seen.textContent = entries[0].isIntersecting ? "Target visible" : "Target hidden";
  }, { root: box }).observe(target);

  new ResizeObserver((entries) => {
    sizeText.textContent = "Box height: " + Math.round(entries[0].contentRect.height);
  }).observe(box);

  new MutationObserver(() => {
    count.textContent = "Items: " + list.children.length;
  }).observe(list, { childList: true });

  grow.onclick = () => { box.style.height = "150px"; };
  add.onclick = () => {
    const item = document.createElement("li");
    item.textContent = "New item";
    list.append(item);
  };
</script>`,
  quiz: [
    ask("Which observer tells you that an element is on the screen?", ["`IntersectionObserver`", "`ResizeObserver`", "`MutationObserver`"], 0, "It watches visibility."),
    ask("Which observer watches the size of an element?", ["`IntersectionObserver`", "`ResizeObserver`", "`MutationObserver`"], 1, "It reports the new size."),
    ask("What does `observer.disconnect()` do?", ["Starts watching", "Stops watching everything", "Deletes the element"], 1, "The observer goes quiet."),
    ask("Why use an observer instead of a timer that checks every second?", ["The browser tells you only when something changes", "Timers do not work", "It is shorter code only"], 0, "Less wasted work."),
    ask("Does creating `new IntersectionObserver(callback)` start watching?", ["Yes, the whole page", "No, you must call `observe`", "Only on a click"], 1, "It watches only what you give to `observe`."),
  ],
};

export default lesson;
