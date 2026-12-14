import { ask } from "@/content/ask";

const lesson = {
  id: "html-apis",
  title: "Browser APIs",
  minutes: 8,
  body: [
    { definition: "A browser API is a ready-made set of JavaScript tools that lets your page use something the browser can do, such as find your location or copy text." },
    "HTML gives a page its structure. The browser can do much more than show it: it knows where the visitor is, what the clipboard holds, and whether the device is online. JavaScript reaches these abilities through APIs, in objects such as `navigator` and `document`.",
    "Some APIs are harmless, such as reading the language. Others touch private things, so the browser asks the visitor first. A page cannot read your location or your clipboard without a clear \"Allow\".",

    {
      sequence: {
        actors: ["Your page", "Browser", "Visitor"],
        steps: [
          ["Your page", "Browser", "Ask for the location"],
          ["Browser", "Visitor", "Allow this page?"],
          ["Visitor", "Browser", "Allow", "reply"],
          ["Browser", "Your page", "Latitude and longitude", "reply"]
        ]
      },
      caption: "Your page cannot just take private data. The browser asks the visitor, and sends the answer back only if they agree."
    },

    { heading: "Some APIs you can use" },
    {
      table: [
        ["API", "What it does", "Needs permission?"],
        ["`navigator.geolocation`", "Gives the visitor's position", "Yes"],
        ["`navigator.clipboard`", "Copies text to the clipboard, or reads it", "Yes, to read. A click to write"],
        ["`element.requestFullscreen()`", "Shows an element on the whole screen", "Needs a click"],
        ["`navigator.onLine`", "Says if the device has a connection", "No"],
        ["`navigator.language`", "The visitor's preferred language", "No"],
        ["`matchMedia()`", "Asks if a CSS media query is true, such as dark mode", "No"],
        ["`navigator.share()`", "Opens the phone's share sheet", "Needs a click"],
      ],
    },

    { heading: "Syntax" },
    {
      syntax: `navigator.geolocation.getCurrentPosition(success, failure);

await navigator.clipboard.writeText("Copied!");

box.requestFullscreen();`,
    },
    "Each of these asks the browser to do something, and none of them gives the answer at once. The location call hands the result to a function later (a callback). The clipboard call returns a promise, so you use `await`.",

    { heading: "Check that it exists first" },
    "Not every browser or device has every API. Always test before you use one. Then your page still works when the tool is missing.",
    {
      compare: [
        {
          title: "Risky",
          tone: "bad",
          lines: [
            "navigator.geolocation.getCurrentPosition(show)",
            "Breaks if the API is missing or blocked"
          ]
        },
        {
          title: "Safe",
          tone: "good",
          lines: [
            "if (\"geolocation\" in navigator) { ... }",
            "Offer another way when it is not there"
          ]
        }
      ],
      caption: "Test for a feature, then use it. Never assume the visitor's browser has it."
    },

    { heading: "Examples" },
    "These need no permission, so they run here. The page reads a few facts about the browser.",
    {
      code: `<ul id="facts"></ul>

<script>
  const facts = [
    "Language: " + navigator.language,
    "Online: " + navigator.onLine,
    "Dark mode: " + matchMedia("(prefers-color-scheme: dark)").matches,
    "Location API: " + ("geolocation" in navigator ? "available" : "missing"),
    "Clipboard API: " + ("clipboard" in navigator ? "available" : "missing"),
    "Full screen allowed: " + document.fullscreenEnabled,
  ];
  for (const fact of facts) {
    const item = document.createElement("li");
    item.textContent = fact;
    document.getElementById("facts").append(item);
  }
</script>`,
    },
    "This copy button needs a real page, because the preview here is locked. The `try` and `catch` keep it safe, so the page can tell the visitor when copying fails.",
    {
      code: `<button id="copy">Copy the code</button>
<p id="note"></p>

<script>
  document.getElementById("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("npm install");
      note.textContent = "Copied!";
    } catch (error) {
      note.textContent = "Copying is not allowed here.";
    }
  });
</script>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Asking for a permission as soon as the page loads. Visitors say no. Ask after a click, when the reason is clear.",
        "Not handling \"No\". The visitor may refuse, so always have a plan B.",
        "Forgetting that these APIs work only on a secure page (`https://`), and some only after a click.",
        "Using an API that is too new without checking that it exists.",
      ],
    },
    { note: "The preview on this site runs in a locked frame, so the location, clipboard and full screen tools are blocked there. Save the code as an `.html` file and open it in your browser to try the real thing." },
  ],
  code: `<ul id="facts"></ul>

<script>
  const facts = [
    "Language: " + navigator.language,
    "Online: " + navigator.onLine,
    "Dark mode: " + matchMedia("(prefers-color-scheme: dark)").matches,
    "Location API: " + ("geolocation" in navigator ? "available" : "missing"),
    "Clipboard API: " + ("clipboard" in navigator ? "available" : "missing"),
  ];
  for (const fact of facts) {
    const item = document.createElement("li");
    item.textContent = fact;
    document.getElementById("facts").append(item);
  }
</script>`,
  quiz: [
    ask("Why does the browser ask before it gives your location?", ["To protect the visitor's privacy", "To make the page slower", "Because JavaScript is old"], 0, "A page may not take private data without a clear yes."),
    ask("How do you check that a feature exists?", ["`if (\"geolocation\" in navigator)`", "`try` the page twice", "Reload the page"], 0, "Testing first keeps the page working when the tool is missing."),
    ask("When is the best time to ask for a permission?", ["As soon as the page loads", "After the visitor clicks something that needs it", "Never"], 1, "A click gives a clear reason, so people say yes more often."),
    ask("Which one needs NO permission?", ["`navigator.language`", "`navigator.geolocation`", "Reading the clipboard"], 0, "The language is not private."),
  ],
};

export default lesson;
