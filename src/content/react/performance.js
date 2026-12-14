import { ask } from "@/content/ask";

const lesson = {
  id: "performance",
  title: "Making an app fast",
  minutes: 12,
  body: [
    { definition: "Performance work means making your app feel quick. Most React apps are fast already. You only fix what you can measure and feel." },
    "A render is React calling your component to find out what it should show. Rendering is cheap. A slow app usually has one of three problems: too many components render at once, one render does heavy work, or the page downloads too much code. First find the problem. Then pick the fix.",

    {
      flow: [
        ["Notice", "The page feels slow"],
        ["Measure", "Find the slow part"],
        ["Fix", "Change one thing"],
        ["Measure again", "Is it better?"]
      ],
      via: ["then", "then", "then"],
      caption: "Never guess. Measure, fix one thing, and measure again."
    },

    { heading: "Measure first" },
    {
      list: [
        "Open the browser's `Performance` tab and record while you use the slow part.",
        "Install React Developer Tools and use its `Profiler` tab. It shows which components rendered and how long each took.",
        "Test on a slower machine or turn on CPU throttling. Your own computer may be much faster than your users' phones.",
        "Always test the production build. The development build is slower on purpose.",
      ],
    },

    { heading: "Fix 1: keep state close to where it is used" },
    "State makes its component and everything inside it render again. If a small piece of state sits high up in the tree, a lot of components render for no reason. Move the state down into the small component that really needs it.",
    {
      compare: [
        {
          title: "State is too high",
          tone: "bad",
          lines: ["`App` holds the text of a search box.", "Each key press renders `App`.", "The slow list renders on every key press."]
        },
        {
          title: "State is moved down",
          tone: "good",
          lines: ["`SearchBox` holds its own text.", "Each key press renders only `SearchBox`.", "The slow list is left alone."]
        }
      ],
      caption: "Moving state down is often the best fix, and it needs no special hook."
    },

    {
      steps: {
        lanes: ["Renders again", "Stays as it was"],
        frames: [
          { lanes: [[], ["App", "Header", "List", "Search"]], note: "Four components. Search has a text box, and the text is kept in state." },
          { lanes: [["App", "Header", "List", "Search"], []], mark: ["App"], note: "The state lives high up, in App. You type a letter. App renders again, and so do all of its children, even Header and List." },
          { lanes: [[], ["App", "Header", "List", "Search"]], note: "Now move the state down into Search, the only component that uses it." },
          { lanes: [["Search"], ["App", "Header", "List"]], mark: ["Search"], note: "You type a letter. Only Search renders again. The rest do no work." },
        ],
      },
    },

    { heading: "Fix 2: do less work in a render" },
    {
      list: [
        "Do not sort or filter big lists inside the render if the list rarely changes. Use `useMemo`.",
        "Do not build a huge list in one go. Show a page of items at a time, or use a list virtualisation library such as `react-window`.",
        "Give list items stable, unique `key` values so React can reuse them.",
        "Use `memo` on a slow child, but only when its props really stay the same.",
      ],
    },

    { heading: "Fix 3: send less code" },
    "A big JavaScript file takes time to download and run. Split your app so that people only download what they open. You will meet this in the next lessons about `lazy` and `Suspense`.",

    { heading: "Syntax" },
    { syntax: "import { Profiler } from \"react\";\n\n<Profiler id=\"List\" onRender={(id, phase, duration) => {\n  console.log(id, phase, duration);\n}}>\n  <List />\n</Profiler>" },
    {
      table: [
        ["Part", "What it means"],
        ["`Profiler`", "A wrapper that reports how long its children take to render"],
        ["`id`", "A name so you can tell several profilers apart"],
        ["`onRender`", "Called after each render with the name, the phase and the time in milliseconds"],
        ["`phase`", "`mount` for the first render, `update` for later ones"],
      ],
    },

    { heading: "When to use each fix" },
    {
      table: [
        ["Problem", "Try this first"],
        ["Typing in a box makes the page lag", "Move the state down into the box"],
        ["A parent re-render redraws a slow child", "`memo` on the child"],
        ["A slow calculation repeats on every render", "`useMemo`"],
        ["The first load is slow", "Split the code with `lazy`"],
        ["A very long list", "Show part of it at a time"],
      ],
    },

    { heading: "Examples" },
    "This shows a box and a slow list. Because the text lives inside `SearchBox`, typing does not render the list again. Open the log to check: the list says it rendered only once.",
    {
      code: `import { useState } from "react";

function SearchBox() {
  const [text, setText] = useState("");
  return <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type here" />;
}

function SlowList() {
  console.log("SlowList rendered");
  return <p>Imagine a very big list here.</p>;
}

function App() {
  return (
    <>
      <SearchBox />
      <SlowList />
    </>
  );
}`,
    },
    "The `Profiler` wrapper prints how long a render took. Click the button and watch the log.",
    {
      code: `import { Profiler, useState } from "react";

function report(id, phase, duration) {
  console.log(id + " " + phase + ": " + duration.toFixed(1) + " ms");
}

function App() {
  const [count, setCount] = useState(0);
  return (
    <Profiler id="Counter" onRender={report}>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </Profiler>
  );
}`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Adding `useMemo` and `useCallback` everywhere before measuring anything.",
        "Judging speed in the development build, which is slower than the real one.",
        "Changing five things at once, so you cannot tell which one helped.",
        "Creating a new object or function in a prop of a `memo` component. It breaks the memo.",
      ],
    },
    { note: "The React Compiler can add much of this caching for you at build time. Even then, moving state down and sending less code still help." },
  ],
  code: `import { Profiler, memo, useState } from "react";
import { createRoot } from "react-dom/client";

function report(id, phase, duration) {
  console.log(id + " " + phase + ": " + duration.toFixed(1) + " ms");
}

// A child that does a lot of work every time it renders.
const Results = memo(function Results({ word }) {
  let total = 0;
  for (let i = 0; i < 3000000; i++) total += i % 7;
  console.log("Results rendered for: " + word);
  return <p>Results for "{word}" (work: {total})</p>;
});

function Likes() {
  // This state is down here, so a like does not touch the parent.
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>;
}

function App() {
  const [word, setWord] = useState("react");
  return (
    <>
      <input value={word} onChange={(e) => setWord(e.target.value)} />{" "}
      <Likes />
      <Profiler id="Results" onRender={report}>
        <Results word={word} />
      </Profiler>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What should you do before fixing a slow app?", ["Add `useMemo` everywhere", "Measure to find the slow part", "Rewrite it"], 1, "Guessing often fixes the wrong thing."),
    ask("A key press in a search box makes a big list lag. What is a good first fix?", ["Move the text state into the search box component", "Delete the list", "Add more `useEffect` calls"], 0, "Then only the small component renders on each key press."),
    ask("Which build should you test for speed?", ["The development build", "The production build", "Either one is the same"], 1, "The development build adds extra checks and is slower."),
    ask("What does the `Profiler` component do?", ["Reports how long its children take to render", "Stops a component from rendering", "Fetches data"], 0, "Its `onRender` function receives the time in milliseconds."),
  ],
};

export default lesson;
