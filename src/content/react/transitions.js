import { ask } from "@/content/ask";

const lesson = {
  id: "transitions",
  title: "Transitions and useDeferredValue",
  minutes: 10,
  body: [
    { definition: "A transition marks a state update as not urgent. React keeps the page responsive and does the slow update in the background." },
    "Some updates must be instant, such as typing in a box. Others can wait a moment, such as redrawing a long list. If both happen in one go, the slow one makes the typing feel stuck. React 18 added two tools to separate them: `useTransition` and `useDeferredValue`.",

    {
      sequence: {
        actors: ["User", "Urgent update", "Transition"],
        steps: [
          ["User", "Urgent update", "types a letter"],
          ["Urgent update", "User", "box shows it at once"],
          ["User", "Transition", "the list needs to change"],
          ["Transition", "User", "list updates when React is free"]
        ]
      },
      caption: "The urgent update goes first. The transition can be interrupted by the next key press."
    },

    {
      steps: {
        lanes: ["Urgent: the box", "Transition: the list", "Screen"],
        frames: [
          { lanes: [["key: a"], ["filter: a"], []], mark: ["key: a"], note: "You type a. The box update is urgent. The list update is marked as a transition." },
          { lanes: [[], ["filter: a"], ["box: a"]], mark: ["box: a"], note: "The box shows a at once. React starts the slow list update in the background." },
          { lanes: [["key: b"], ["filter: a"], ["box: a"]], mark: ["key: b"], note: "You type b before the list has finished." },
          { lanes: [[], ["filter: ab"], ["box: ab"]], mark: ["filter: ab"], note: "The box shows ab at once. React drops the old, unfinished list update and starts the new one." },
          { lanes: [[], [], ["box: ab", "list: ab"]], mark: ["list: ab"], note: "When React is free, the list shows the result for ab. Typing never felt stuck." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "const [isPending, startTransition] = useTransition();\n\nstartTransition(() => {\n  setBigState(value);\n});\n\nconst deferred = useDeferredValue(value);" },
    {
      table: [
        ["Part", "What it means"],
        ["`useTransition()`", "Gives you a pair: `isPending` and `startTransition`"],
        ["`startTransition(fn)`", "Runs `fn`. The state updates inside it are not urgent"],
        ["`isPending`", "`true` while the transition is still working"],
        ["`useDeferredValue(value)`", "Returns a copy of `value` that is allowed to fall behind"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "Use `startTransition` when you own the code that sets the state, such as a tab button.",
        "Use `useDeferredValue` when the value comes from outside, such as a prop, and you cannot wrap the update.",
        "Show a hint, such as faded text, while `isPending` is `true`.",
        "A transition cannot control a text input. The box itself must update at once.",
      ],
    },

    { heading: "Examples" },
    "This shows three tabs. The `Posts` tab is slow to build. Because switching is a transition, the other tabs stay clickable while it loads.",
    {
      code: `import { useState, useTransition } from "react";

function Posts() {
  const items = [];
  for (let i = 0; i < 400; i++) items.push(<li key={i}>Post {i}</li>);
  return <ul>{items}</ul>;
}

function App() {
  const [tab, setTab] = useState("home");
  const [isPending, startTransition] = useTransition();

  function choose(name) {
    startTransition(() => setTab(name));
  }

  return (
    <>
      <button onClick={() => choose("home")}>Home</button>{" "}
      <button onClick={() => choose("posts")}>Posts</button>{" "}
      <button onClick={() => choose("about")}>About</button>
      <div style={{ opacity: isPending ? 0.5 : 1 }}>
        {tab === "home" && <p>Welcome</p>}
        {tab === "posts" && <Posts />}
        {tab === "about" && <p>About us</p>}
      </div>
    </>
  );
}`,
    },
    "`useDeferredValue` gives a slower copy of the text. The box uses the real text. The list uses the deferred one.",
    {
      code: `import { useDeferredValue, useState } from "react";

function App() {
  const [text, setText] = useState("");
  const slowText = useDeferredValue(text);

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Box: {text}</p>
      <p>List is showing: {slowText}</p>
    </>
  );
}`,
    },

    { heading: "Which one to pick" },
    {
      table: [
        ["Tool", "You control", "Best for"],
        ["`startTransition`", "The code that sets state", "Tabs, filters, page changes"],
        ["`useDeferredValue`", "Only the value you receive", "A slow child that depends on a prop"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Wrapping a text input's own update in `startTransition`. The text then lags behind your typing.",
        "Using a transition to make slow code faster. It only keeps the page responsive. The work still takes the same time.",
        "Using `startTransition` for code that waits with `setTimeout`. The update must run straight away inside the function.",
        "Expecting `isPending` to be `true` before you start. It turns on after the transition begins.",
      ],
    },
    { note: "Transitions work best together with `Suspense`. React keeps the old screen while the new one is loading, instead of showing a loading spinner at once." },
  ],
  code: `import { useDeferredValue, useState, useTransition } from "react";
import { createRoot } from "react-dom/client";

// A list that is slow to draw on purpose.
function Results({ query }) {
  const rows = [];
  for (let i = 0; i < 1500; i++) {
    rows.push(
      <li key={i}>
        {query} {i}
      </li>
    );
  }
  return <ul style={{ height: 120, overflow: "auto" }}>{rows}</ul>;
}

function App() {
  const [text, setText] = useState("apple");
  const slowText = useDeferredValue(text);
  const stale = text !== slowText;

  const [tab, setTab] = useState("search");
  const [isPending, startTransition] = useTransition();

  return (
    <>
      <button onClick={() => startTransition(() => setTab("search"))}>Search</button>{" "}
      <button onClick={() => startTransition(() => setTab("help"))}>Help</button>
      {isPending && <small> loading...</small>}

      {tab === "help" ? (
        <p>Type fast on the Search tab. The box stays quick.</p>
      ) : (
        <>
          <p>
            <input value={text} onChange={(e) => setText(e.target.value)} />
          </p>
          <div style={{ opacity: stale ? 0.5 : 1 }}>
            <Results query={slowText} />
          </div>
        </>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does `startTransition` tell React?", ["The update is urgent", "The update can wait so the page stays responsive", "Stop all updates"], 1, "React does the urgent work first."),
    ask("What does `isPending` tell you?", ["The transition is still working", "The component has an error", "The user has left"], 0, "You can use it to show a hint, such as faded text."),
    ask("When is `useDeferredValue` the better choice?", ["When the value comes from a prop and you cannot wrap the update", "When you want to stop typing", "Never"], 0, "It makes a slower copy of the value."),
    ask("Which update should not be inside a transition?", ["Changing a tab", "The text of an input box", "Filtering a long list"], 1, "The box has to show each letter at once."),
  ],
};

export default lesson;
