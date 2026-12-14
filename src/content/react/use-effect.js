import { ask } from "@/content/ask";

const lesson = {
  id: "use-effect",
  title: "useEffect",
  minutes: 10,
  body: [
    { definition: "`useEffect` runs code after React has updated the screen, to keep your component in step with something outside React, such as a timer, the browser or a server." },
    "Rendering should only work out what to show. Work that reaches outside the component goes in an effect or in an event handler. An effect can return a cleanup function that undoes its work.",

    {
      flow: [
        ["Render", "the screen updates"],
        ["Effect runs", "starts something"],
        ["A dependency changes", "on a later render"],
        ["Cleanup runs", "undoes the old work"],
        ["Effect runs again", "starts it with new values"]
      ],
      mark: [3],
      caption: "Cleanup runs before the effect runs again, and when the component leaves the screen."
    },
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["Render 1"], labels: { now: 0 }, mark: ["Render 1"], note: "React renders the component and updates the screen." },
          { cells: ["Render 1", "Effect 1"], labels: { now: 1 }, mark: ["Effect 1"], note: "After that, the effect runs. For example, it starts a timer." },
          { cells: ["Render 1", "Effect 1", "Render 2"], labels: { now: 2 }, mark: ["Render 2"], note: "A value in the dependency list changes, so React renders again with the new values." },
          { cells: ["Render 1", "Effect 1", "Render 2", "Cleanup 1"], labels: { now: 3 }, mark: ["Cleanup 1"], note: "Before the effect runs again, React runs the cleanup of the old one. The first timer stops." },
          { cells: ["Render 1", "Effect 1", "Render 2", "Cleanup 1", "Effect 2"], labels: { now: 4 }, mark: ["Effect 2"], note: "Then the effect runs again with the new values. It starts a new timer." },
          { cells: ["Render 1", "Effect 1", "Render 2", "Cleanup 1", "Effect 2", "Cleanup 2"], labels: { now: 5 }, mark: ["Cleanup 2"], note: "When the component leaves the screen, the last cleanup runs and the timer stops." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "useEffect(() => {\n  // start something\n  return () => {\n    // stop it\n  };\n}, [dependencies]);" },
    {
      table: [
        ["Part", "What it means"],
        ["First argument", "The function that does the work"],
        ["`return () => ...`", "Optional cleanup. It runs before the next effect and when the component leaves"],
        ["`[dependencies]`", "The values the effect uses. It runs again when one of them changes"],
      ],
    },

    { heading: "When to use useEffect" },
    {
      list: [
        "To start and stop a timer.",
        "To listen to events on `window`, such as resizing.",
        "To connect to something, such as a chat server or a map library.",
        "To load data when a component appears, if your tools have no better way.",
      ],
    },

    { heading: "Examples" },
    "This shows a number that grows by one every second. The cleanup stops the timer.",
    {
      code: `import { useEffect, useState } from "react";

function Clock() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return <p>{seconds} seconds</p>;
}`,
    },
    "An effect can set the title of the browser tab. This shows a button, and the tab title follows its count.",
    {
      code: `import { useEffect, useState } from "react";

function Notices() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = count + " notices";
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>Add notice ({count})</button>;
}`,
    },

    { heading: "The dependency list" },
    {
      table: [
        ["You write", "The effect runs"],
        ["No list", "After every render"],
        ["`[]`", "After the component first appears"],
        ["`[a, b]`", "After it appears, and again when `a` or `b` changes"],
      ],
    },
    "List every prop, state value and component variable that the effect reads. Leaving one out means the effect keeps using an old value.",
    "In development, if the app is wrapped in `StrictMode`, React runs each new effect, cleans it up and runs it again. This is a test that your cleanup works.",

    { heading: "When you do not need an effect" },
    {
      list: [
        "To work out a value from props or state. Calculate it during rendering.",
        "To react to a click or a form. Put the code in the event handler.",
        "To reset all the state of a component. Give it a different `key`.",
      ],
    },
    "This shows a full name. It needs no effect and no extra state.",
    {
      code: `function FullName({ first, last }) {
  const fullName = first + " " + last;
  return <p>{fullName}</p>;
}`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Setting state in an effect that has no dependency list. It can render forever.",
        "Starting a timer or listener without a cleanup. They pile up.",
        "Making the effect function `async`. Declare an `async` function inside it and call it.",
        "Using an object made during rendering as a dependency. It is new every time.",
      ],
    },
    { note: "Before writing an effect, ask: what outside React am I keeping in step? If the answer is nothing, you probably do not need one." },
  ],
  code: `import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Timer({ step }) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    console.log("Timer started with step " + step);
    const id = setInterval(() => setTotal((current) => current + step), 1000);

    return () => {
      console.log("Timer stopped with step " + step);
      clearInterval(id);
    };
  }, [step]);

  return <h2>Total: {total}</h2>;
}

function App() {
  const [show, setShow] = useState(true);
  const [step, setStep] = useState(1);

  return (
    <>
      <button onClick={() => setShow(!show)}>{show ? "Remove" : "Add"} timer</button>{" "}
      <button onClick={() => setStep(step + 1)}>Step: {step}</button>
      {show && <Timer step={step} />}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("When does an effect with `[]` run?", ["Before every render", "After every click", "After the component first appears"], 2, "With an empty list there is nothing that can change."),
    ask("What is the cleanup function for?", ["To delete the component", "To stop or undo what the effect started", "To clear the console"], 1, "For example, it stops a timer."),
    ask("Which job needs an effect?", ["Starting a timer", "Adding two props together", "Saving a form when a button is clicked"], 0, "A timer is outside React. The others belong in rendering or in a handler."),
    ask("An effect uses the prop `id`. What should the list be?", ["`[]`", "`[id]`", "No list"], 1, "The effect must run again when `id` changes."),
  ],
};

export default lesson;
