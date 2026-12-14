import { ask } from "@/content/ask";

const lesson = {
  id: "sharing-state",
  title: "Sharing state",
  minutes: 8,
  body: [
    { definition: "To share state between components, move it to their closest common parent. The parent passes the value down as a prop. This is called lifting state up." },
    "State inside one component is private. A sibling cannot read it. When two components need the same data, one parent should own it. The children get the value, plus a function to ask for a change.",

    {
      tree: ["Parent", "Editor", "Preview"],
      mark: ["Parent"],
      caption: "`Parent` owns the state. It gives `value` to both children and passes `onChange` to `Editor`."
    },
    {
      steps: {
        lanes: ["Parent", "Editor", "Preview"],
        frames: [
          { lanes: [[], ["Editor"], ["Preview"]], note: "Editor and Preview need the same text. Neither one can read the other's state." },
          { lanes: [["text = Hi"], ["Editor"], ["Preview"]], mark: ["text = Hi"], note: "So the state moves up to their parent. The parent owns text." },
          { lanes: [["text = Hi"], ["Editor: Hi"], ["Preview: Hi"]], mark: ["Editor: Hi", "Preview: Hi"], note: "The parent passes text down as a prop. Both children show the same value." },
          { lanes: [["text = Hi"], ["Editor: you type !"], ["Preview: Hi"]], mark: ["Editor: you type !"], note: "The user types in the Editor. It calls the function that the parent gave it." },
          { lanes: [["text = Hi!"], ["Editor: you type !"], ["Preview: Hi"]], mark: ["text = Hi!"], note: "The parent sets its state to Hi!." },
          { lanes: [["text = Hi!"], ["Editor: Hi!"], ["Preview: Hi!"]], mark: ["Editor: Hi!", "Preview: Hi!"], note: "React renders the parent again and passes the new text down. Both children match." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "function Parent() {\n  const [value, setValue] = useState(\"\");\n  return (\n    <>\n      <Editor value={value} onChange={setValue} />\n      <Preview value={value} />\n    </>\n  );\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`Parent`", "The owner of the state"],
        ["`value={value}`", "Sends the data down"],
        ["`onChange={setValue}`", "Sends down a way to change it"],
        ["`Editor`", "A child that changes the value"],
        ["`Preview`", "A child that only shows the value"],
      ],
    },

    { heading: "When to lift state" },
    {
      list: [
        "When two components must always show the same data.",
        "When one part of the screen controls another, such as a search box and a list.",
        "Do not lift state that only one component needs. Keep it close to where it is used.",
      ],
    },

    { heading: "Examples" },
    "The parent owns the text. This shows an input, and the line under it copies what you type.",
    {
      code: `import { useState } from "react";

function TextInput({ value, onChange }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}

function App() {
  const [text, setText] = useState("");
  return (
    <>
      <TextInput value={text} onChange={setText} />
      <p>You wrote: {text}</p>
    </>
  );
}`,
    },
    "Here the parent decides which panel is open. This shows two buttons, and only one answer is visible at a time.",
    {
      code: `import { useState } from "react";

function Panel({ title, text, isOpen, onOpen }) {
  return (
    <div>
      <button onClick={onOpen}>{title}</button>
      {isOpen && <p>{text}</p>}
    </div>
  );
}

function Faq() {
  const [openId, setOpenId] = useState(1);
  return (
    <>
      <Panel title="Is it free?" text="Yes." isOpen={openId === 1} onOpen={() => setOpenId(1)} />
      <Panel title="Do I need a card?" text="No." isOpen={openId === 2} onOpen={() => setOpenId(2)} />
    </>
  );
}`,
    },

    { heading: "Do not store what you can calculate" },
    "Keep as little state as you can. A total, a filtered list or a full name can be worked out during rendering from the state you already have.",
    {
      code: `import { useState } from "react";

function Cart() {
  const [prices, setPrices] = useState([5, 8]);
  const total = prices.reduce((sum, price) => sum + price, 0);

  return <button onClick={() => setPrices([...prices, 2])}>Total: {total}</button>;
}`,
    },

    { heading: "Who does what" },
    {
      table: [
        ["Job", "Where it goes"],
        ["Hold the shared value", "The closest common parent"],
        ["Show the value", "Any child that gets it as a prop"],
        ["Ask for a change", "A child, by calling a function prop"],
        ["Make the change", "The parent, with its setter"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Giving each child its own copy of the same data. The copies soon disagree.",
        "Trying to change a prop in the child. Call the function from the parent instead.",
        "Saving a filtered list in state and updating it by hand. Calculate it while rendering.",
        "Moving all state to the top of the app. Move it only as high as needed.",
      ],
    },
    { note: "Each piece of data should have one owner. If two places store it, one of them will be wrong sooner or later." },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

const countries = ["Brazil", "Canada", "China", "Egypt", "India", "Italy", "Japan"];

function SearchBox({ query, onQueryChange }) {
  return <input placeholder="Search countries" value={query} onChange={(e) => onQueryChange(e.target.value)} />;
}

function Results({ items }) {
  if (items.length === 0) {
    return <p>No match.</p>;
  }
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const matches = countries.filter((name) => name.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <SearchBox query={query} onQueryChange={setQuery} />
      <p>
        {matches.length} of {countries.length}
      </p>
      <Results items={matches} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("Two sibling components need the same value. Where should the state be?", ["In each sibling", "In their closest common parent", "In a normal variable outside React"], 1, "The parent can pass the same value to both."),
    ask("How does a child change state that the parent owns?", ["By calling a function the parent passed as a prop", "By assigning to the prop", "By making its own `useState` with the same name"], 0, "The parent keeps control and does the update."),
    ask("What is this idea called?", ["Prop drilling", "Memoising", "Lifting state up"], 2, "You lift the state up to a parent."),
    ask("A total is the sum of prices in state. How should you get it?", ["Save it in another state", "Calculate it during rendering", "Calculate it in `useEffect` and save it"], 1, "A value you can work out needs no state of its own."),
  ],
};

export default lesson;
