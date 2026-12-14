import { ask } from "@/content/ask";

const lesson = {
  id: "use-ref",
  title: "useRef",
  minutes: 8,
  body: [
    { definition: "A ref is a box that keeps a value between renders without causing a new render when the value changes." },
    "`useRef` gives you an object with one property, `current`. You can use it to remember something that the screen does not show. You can also use it to reach a real element on the page.",

    {
      compare: [
        {
          title: "State",
          lines: ["Changing it renders again.", "What the user sees depends on it.", "Use it for data on the screen."]
        },
        {
          title: "Ref",
          lines: ["Changing `ref.current` does not render.", "The value is kept between renders.", "Use it for timers and page elements."]
        }
      ],
      caption: "A ref remembers a value quietly. State changes the screen."
    },

    {
      steps: {
        lanes: ["ref.current", "State", "Screen"],
        frames: [
          { lanes: [["clicks = 0"], ["count = 0"], ["Screen: 0"]], note: "The ref holds clicks = 0. The state holds count = 0. The screen shows 0." },
          { lanes: [["clicks = 1"], ["count = 0"], ["Screen: 0"]], mark: ["clicks = 1"], note: "A click sets ref.current to 1. React is not told, so it does not render again." },
          { lanes: [["clicks = 2"], ["count = 0"], ["Screen: 0"]], mark: ["clicks = 2"], note: "Another click: ref.current is 2. The screen still shows 0." },
          { lanes: [["clicks = 2"], ["count = 1"], ["Screen: 0"]], mark: ["count = 1"], note: "Now a different click calls setCount(1). A state change tells React to render." },
          { lanes: [["clicks = 2"], ["count = 1"], ["Screen: 1"]], mark: ["Screen: 1"], note: "The screen updates. The ref kept clicks = 2 through the render." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "const ref = useRef(initialValue);\n\nref.current = newValue;\n\n<input ref={inputRef} />" },
    {
      table: [
        ["Part", "What it means"],
        ["`useRef`", "A hook, imported from `react`"],
        ["`initialValue`", "The first value of `current`"],
        ["`ref.current`", "The stored value. You may read and change it"],
        ["`ref={inputRef}`", "Asks React to put the element into `inputRef.current`"],
      ],
    },

    { heading: "When to use a ref" },
    {
      list: [
        "To focus an input, scroll to an element or play a video.",
        "To keep a timer id so that you can stop the timer later.",
        "To remember a value that does not change what you see.",
        "If the screen should change with the value, use state instead.",
      ],
    },

    { heading: "Examples" },
    "A ref reaches the input. This shows a box and a button, and clicking the button puts the cursor in the box.",
    {
      code: `import { useRef } from "react";

function Search() {
  const inputRef = useRef(null);

  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Start typing</button>
    </>
  );
}`,
    },
    "A ref counts without redrawing. This shows one button, and each click prints a bigger number while the button text stays the same.",
    {
      code: `import { useRef } from "react";

function SecretCounter() {
  const clicks = useRef(0);

  function handleClick() {
    clicks.current += 1;
    console.log(clicks.current);
  }

  return <button onClick={handleClick}>Click me</button>;
}`,
    },
    "In React 19, `ref` can be passed to your own component like any other prop. This shows a styled input that the parent can focus.",
    {
      code: `import { useRef } from "react";

function FancyInput({ ref }) {
  return <input ref={ref} placeholder="Your name" />;
}

function Form() {
  const nameRef = useRef(null);
  return (
    <>
      <FancyInput ref={nameRef} />
      <button onClick={() => nameRef.current.focus()}>Edit name</button>
    </>
  );
}`,
    },

    { heading: "Ref or state?" },
    {
      table: [
        ["Question", "Ref", "State"],
        ["Does changing it render again?", "No", "Yes"],
        ["How do you change it?", "Assign to `current`", "Call the setter"],
        ["When is the new value there?", "At once", "In the next render"],
        ["Use it for", "Elements, timer ids", "Anything shown on screen"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting the screen to update after changing `ref.current`.",
        "Reading or writing `ref.current` while rendering. Do it in handlers and effects.",
        "Using `ref.current` before the element exists. It is `null` during the first render.",
        "Using refs to change text or styles that React already controls. Use state.",
      ],
    },
    { note: "Older code wraps components in `forwardRef` to pass a ref down. In React 19, new function components do not need it." },
  ],
  code: `import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);
  const inputRef = useRef(null);

  function start() {
    if (timerRef.current !== null) return;
    timerRef.current = setInterval(() => setTime((t) => t + 1), 100);
  }

  function stop() {
    clearInterval(timerRef.current);
    timerRef.current = null;
    console.log("Stopped at " + (time / 10).toFixed(1) + " seconds");
  }

  return (
    <>
      <h2>{(time / 10).toFixed(1)} s</h2>
      <button onClick={start}>Start</button> <button onClick={stop}>Stop</button>

      <p>
        <input ref={inputRef} placeholder="Notes" />{" "}
        <button onClick={() => inputRef.current.focus()}>Go to notes</button>
      </p>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What happens when you change `ref.current`?", ["The component renders again", "Nothing is redrawn", "The page reloads"], 1, "Refs do not cause renders."),
    ask("How do you focus an input with a ref?", ["`inputRef.current.focus()`", "`inputRef.focus()`", "`focus(inputRef)`"], 0, "The element is stored in `current`."),
    ask("A number must be shown on screen and change over time. What should hold it?", ["A ref", "A normal variable", "State"], 2, "State makes React redraw the new number."),
    ask("What is `inputRef.current` during the first render, with `useRef(null)`?", ["The input element", "An empty string", "`null`"], 2, "React fills it in after the element is on the page."),
  ],
};

export default lesson;
