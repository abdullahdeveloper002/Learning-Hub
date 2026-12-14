import { ask } from "@/content/ask";

const lesson = {
  id: "state",
  title: "State with useState",
  minutes: 10,
  body: [
    { definition: "State is data that a component remembers between renders. When state changes, React renders the component again and updates the screen." },
    "A normal variable is not enough. Changing it does not tell React to render, and it starts again from the beginning on every render. The `useState` hook solves both problems.",

    {
      flow: [
        ["Render", "uses the current state"],
        ["Event", "a click, a key press"],
        ["Set state", "asks for a new value"],
        ["Render again", "a new screen"]
      ],
      via: ["the user acts", "you call the setter", "React renders"],
      mark: [2],
      caption: "Calling the setter is what makes React render again."
    },
    {
      steps: {
        lanes: ["Event", "State", "Screen"],
        frames: [
          { lanes: [[], ["count = 0"], ["Count: 0"]], note: "The first render uses count = 0, so the screen says Count: 0." },
          { lanes: [["click"], ["count = 0"], ["Count: 0"]], mark: ["click"], note: "The user clicks. Your handler runs and calls setCount(count + 1)." },
          { lanes: [[], ["count = 1"], ["Count: 0"]], mark: ["count = 1"], note: "React keeps the new value, 1. The screen has not changed yet." },
          { lanes: [[], ["count = 1"], ["Count: 1"]], mark: ["Count: 1"], note: "React renders the component again with count = 1 and updates the screen." },
          { lanes: [["click"], ["count = 1"], ["Count: 1"]], mark: ["click"], note: "Another click starts the same loop again: event, new state, render." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "const [value, setValue] = useState(initialValue);" },
    {
      table: [
        ["Part", "What it means"],
        ["`useState`", "A hook, imported from `react`"],
        ["`initialValue`", "The value for the first render only"],
        ["`value`", "The current value in this render"],
        ["`setValue`", "The function that saves a new value and asks for a new render"],
        ["`[ , ]`", "Array destructuring: it names the two things that come back"],
      ],
    },

    { heading: "When to use state" },
    {
      list: [
        "For things that change while the app runs: a counter, typed text, an open menu.",
        "Not for values you can work out from other state or props. Calculate those while rendering.",
        "Not for data that never changes. A normal constant is enough.",
      ],
    },

    { heading: "Examples" },
    "This shows a button that says `Clicked 0 times`. The number goes up with each click.",
    {
      code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}`,
    },
    "A true or false value can open and close something. This shows a button, and clicking it shows or hides a sentence.",
    {
      code: `import { useState } from "react";

function Answer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"} answer</button>
      {open && <p>The answer is 42.</p>}
    </>
  );
}`,
    },
    "When the new value depends on the old one, pass a function to the setter. This button adds 3 with each click, so it shows `0`, then `3`, then `6`.",
    {
      code: `import { useState } from "react";

function AddThree() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount((current) => current + 1);
    setCount((current) => current + 1);
    setCount((current) => current + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}`,
    },

    { heading: "State is a snapshot" },
    "During one render, `value` never changes. Calling the setter does not change the variable you already have. It gives you the new value in the next render. That is why `setCount(count + 1)` written three times adds only 1.",
    {
      table: [
        ["Write this", "What it does"],
        ["`setValue(newValue)`", "Replaces the value"],
        ["`setValue((current) => next)`", "Works out the next value from the latest one"],
        ["`useState(() => makeValue())`", "Runs `makeValue` only for the first render"],
        ["Several setters in one handler", "React groups them into one render"],
      ],
    },

    { heading: "Rules of hooks" },
    {
      list: [
        "Call hooks at the top level of a component, not inside `if`, loops or handlers.",
        "Call hooks only from components or from your own hooks.",
        "Each copy of a component has its own separate state.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `count = count + 1`. Always use the setter.",
        "Writing `onClick={setCount(count + 1)}`. It updates during every render and React stops with an error.",
        "Printing the value right after setting it and expecting the new one.",
        "Keeping a copy of a prop in state when you can use the prop directly.",
      ],
    },
    { note: "React compares the new value with the old one. If they are the same, it does not need to update the screen." },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

function Counter({ label }) {
  const [count, setCount] = useState(0);
  console.log(label + " rendered with " + count);

  return (
    <div style={{ marginBottom: 12 }}>
      <strong>
        {label}: {count}
      </strong>{" "}
      <button onClick={() => setCount((current) => current + 1)}>+1</button>{" "}
      <button onClick={() => setCount((current) => current - 1)}>-1</button>{" "}
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

function App() {
  return (
    <>
      <Counter label="Apples" />
      <Counter label="Pears" />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does `useState(5)` give back?", ["Only the number 5", "An array with the value and a setter function", "An object with a `save` method"], 1, "You name both parts with array destructuring."),
    ask("What happens when you call the setter with a new value?", ["React renders the component again", "The page reloads", "Nothing until you click Run"], 0, "A state change causes a new render."),
    ask("`count` is 0. A handler calls `setCount(count + 1)` twice. What is the new count?", ["2", "0", "1"], 2, "Both calls use the same `count` of 0, so both ask for 1."),
    ask("Where can you call `useState`?", ["Inside a click handler", "At the top level of a component", "Inside an `if` block"], 1, "Hooks must run in the same order on every render."),
    ask("Two `Counter` components are on the page. Do they share state?", ["Yes, always", "Only if they have the same label", "No, each one has its own"], 2, "State belongs to one place in the tree."),
  ],
};

export default lesson;
