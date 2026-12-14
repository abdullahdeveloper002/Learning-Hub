import { ask } from "@/content/ask";

const lesson = {
  id: "events",
  title: "Events",
  minutes: 8,
  body: [
    { definition: "An event is something that happens on the page, such as a click or a key press. An event handler is a function that React runs when the event happens." },
    "You give an element a prop such as `onClick` and pass it a function. You pass the function itself. You do not call it. React calls it later, when the event happens.",

    {
      sequence: {
        actors: ["User", "React", "Your function"],
        steps: [
          ["User", "React", "clicks the button"],
          ["React", "Your function", "calls onClick(event)"],
          ["Your function", "Your function", "setCount(count + 1)"],
          ["React", "React", "renders again"]
        ]
      },
      caption: "You hand React the function. React calls it when the click happens."
    },

    {
      steps: {
        lanes: ["Button", "Parent div"],
        frames: [
          { lanes: [["button onClick"], ["div onClick"]], note: "A button is inside a div. Each one has an onClick handler." },
          { lanes: [["button onClick", "click"], ["div onClick"]], mark: ["click"], note: "You click the button. The event starts at the button." },
          { lanes: [["button onClick", "click"], ["div onClick"]], mark: ["button onClick"], note: "The button's handler runs first." },
          { lanes: [["button onClick"], ["div onClick", "click"]], mark: ["click"], done: ["button onClick"], note: "The event bubbles up to the parent, like a bubble rising in water." },
          { lanes: [["button onClick"], ["div onClick", "click"]], mark: ["div onClick"], done: ["button onClick"], note: "The parent's handler runs second. event.stopPropagation() in the button's handler would stop this." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "function handleClick(event) {\n  // do something\n}\n\n<button onClick={handleClick}>Press</button>" },
    {
      table: [
        ["Part", "What it means"],
        ["`onClick`", "The event to listen for, written in camelCase"],
        ["`{handleClick}`", "The function to run. No round brackets"],
        ["`event`", "An object with details about what happened"],
        ["`handle...`", "A common way to start the name of a handler"],
      ],
    },

    { heading: "When to use event handlers" },
    {
      list: [
        "To do something because the user did something: save, delete, open or send.",
        "To read what the user typed or chose.",
        "Work caused by a user action belongs in a handler, not in `useEffect`.",
      ],
    },

    { heading: "Examples" },
    "This shows a button. Each click prints `Saved` in the console.",
    {
      code: `function App() {
  function handleSave() {
    console.log("Saved");
  }
  return <button onClick={handleSave}>Save</button>;
}`,
    },
    "To pass your own value, wrap the call in an arrow function. This shows two buttons, and each prints its own colour name.",
    {
      code: `function App() {
  function pick(color) {
    console.log("You picked " + color);
  }
  return (
    <>
      <button onClick={() => pick("green")}>Green</button>
      <button onClick={() => pick("blue")}>Blue</button>
    </>
  );
}`,
    },
    "The event object tells you about the input. This shows a text box, and the console prints its text while you type.",
    {
      code: `function App() {
  return <input onChange={(event) => console.log(event.target.value)} />;
}`,
    },

    { heading: "Common events" },
    {
      table: [
        ["Prop", "Runs when"],
        ["`onClick`", "The element is clicked or tapped"],
        ["`onChange`", "The value of an input changes"],
        ["`onSubmit`", "A form is sent"],
        ["`onKeyDown`", "A key is pressed"],
        ["`onFocus` and `onBlur`", "The element gains or loses focus"],
        ["`onPointerEnter`", "The pointer moves over the element"],
      ],
    },

    { heading: "Useful event methods" },
    {
      table: [
        ["Write this", "What it does"],
        ["`event.target`", "The element where the event started"],
        ["`event.key`", "The key that was pressed, such as `Enter`"],
        ["`event.preventDefault()`", "Stops the browser's usual action"],
        ["`event.stopPropagation()`", "Stops the event from reaching parent elements"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `onClick={save()}`. This runs `save` during rendering, not on click.",
        "Writing `onclick` with a small `c`. The prop is `onClick`.",
        "Putting a click handler on a `div`. Use a `button`, so the keyboard works too.",
      ],
    },
    { note: "You can pass handlers to your own components as props. Names that start with `on`, such as `onDelete`, make their purpose clear." },
  ],
  code: `import { createRoot } from "react-dom/client";

function ActionButton({ label, onPress }) {
  return <button onClick={onPress}>{label}</button>;
}

function App() {
  function handleKeyDown(event) {
    if (event.key === "Enter") {
      console.log("You sent: " + event.target.value);
    }
  }

  return (
    <>
      <ActionButton label="Play" onPress={() => console.log("Playing")} />{" "}
      <ActionButton label="Stop" onPress={() => console.log("Stopped")} />

      <p>Type something and press Enter:</p>
      <input onKeyDown={handleKeyDown} />

      <div onClick={() => console.log("The box got the click too")} style={{ border: "1px dashed gray", padding: 10, marginTop: 12 }}>
        <button onClick={() => console.log("Inner button")}>Click me</button>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("Which line runs `save` when the button is clicked?", ["`onClick={save()}`", "`onClick={save}`", "`onClick=\"save\"`"], 1, "Pass the function. Do not call it."),
    ask("How do you call `remove(5)` on click?", ["`onClick={() => remove(5)}`", "`onClick={remove(5)}`", "`onClick={remove}(5)`"], 0, "The arrow function waits for the click, then calls `remove`."),
    ask("What does `event.preventDefault()` do?", ["Removes the element", "Stops the event reaching parents", "Stops the browser's usual action"], 2, "For example, it stops a form from reloading the page."),
    ask("A button is inside a clickable `div`. What runs when you click the button?", ["Only the `div` handler", "Only the button handler", "The button handler, then the `div` handler"], 2, "Events travel up to parent elements. This is called bubbling."),
  ],
};

export default lesson;
