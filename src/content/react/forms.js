import { ask } from "@/content/ask";

const lesson = {
  id: "forms",
  title: "Forms and inputs",
  minutes: 10,
  body: [
    { definition: "A controlled input is a form field whose value comes from React state. Every change to the field updates the state, and the state is what the field shows." },
    "Because the value is in state, you can check it, change it or use it at any moment. For example, you can disable a button until the field is filled in.",

    {
      sequence: {
        actors: ["User", "Input", "State"],
        steps: [
          ["User", "Input", "types a letter"],
          ["Input", "State", "onChange: setText(value)"],
          ["State", "Input", "render with the new value", "reply"]
        ]
      },
      caption: "In a controlled input, state is the single source of truth for what the field shows."
    },

    {
      steps: {
        lanes: ["The user types", "State", "The input shows"],
        frames: [
          { lanes: [[], ["text = (empty)"], ["(empty box)"]], note: "The state is empty, so the box shows nothing." },
          { lanes: [["key: A"], ["text = (empty)"], ["(empty box)"]], mark: ["key: A"], note: "The user types the letter A." },
          { lanes: [["key: A"], ["text = A"], ["(empty box)"]], mark: ["text = A"], note: "onChange runs and calls setText with the new value, A. The box has not changed yet." },
          { lanes: [[], ["text = A"], ["A"]], mark: ["A"], note: "React renders again. The input shows the value from state, A." },
          { lanes: [["key: B"], ["text = A"], ["A"]], mark: ["key: B"], note: "The user types B. The same loop runs again." },
          { lanes: [[], ["text = AB"], ["AB"]], mark: ["AB"], note: "State becomes AB and the input shows AB. State is always the source of truth." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "const [text, setText] = useState(\"\");\n\n<input value={text} onChange={(event) => setText(event.target.value)} />" },
    {
      table: [
        ["Part", "What it means"],
        ["`useState(\"\")`", "Starts the field empty"],
        ["`value={text}`", "The field shows what is in state"],
        ["`onChange`", "Runs on every change, such as each typed letter"],
        ["`event.target.value`", "The new text of the field"],
      ],
    },

    { heading: "When to use controlled inputs" },
    {
      list: [
        "To check the input while the user types.",
        "To change the text as it is typed, such as making it uppercase.",
        "To fill or clear a field from your code.",
        "If you only need the values when the form is sent, you can read them from the form instead.",
      ],
    },

    { heading: "Examples" },
    "This shows a text box, and under it a greeting that changes as you type.",
    {
      code: `import { useState } from "react";

function NameBox() {
  const [name, setName] = useState("");

  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>Hello, {name || "stranger"}</p>
    </>
  );
}`,
    },
    "A form sends with `onSubmit`. This shows a field and a `Join` button. Pressing Enter or the button prints the email, and the page does not reload.",
    {
      code: `import { useState } from "react";

function Signup() {
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log("Joined: " + email);
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <button>Join</button>
    </form>
  );
}`,
    },
    "React 19 can also pass the form's data to a function in the `action` prop. This shows a search box, and sending it prints the word you typed.",
    {
      code: `function Search() {
  function search(formData) {
    console.log("Searching for " + formData.get("query"));
  }

  return (
    <form action={search}>
      <input name="query" />
      <button>Search</button>
    </form>
  );
}`,
    },
    "With `action`, you do not need `preventDefault`. After the function finishes, React clears the fields that are not controlled.",

    { heading: "Different kinds of fields" },
    {
      table: [
        ["Field", "Prop for the value", "Read from the event"],
        ["Text, email, password", "`value`", "`event.target.value`"],
        ["`textarea`", "`value`", "`event.target.value`"],
        ["`select`", "`value` on the `select`", "`event.target.value`"],
        ["Checkbox", "`checked`", "`event.target.checked`"],
        ["Radio button", "`checked`", "`event.target.value`"],
        ["Number input", "`value`", "`event.target.value`, which is text"],
      ],
    },
    "An input that is not controlled keeps its own value. Give it a starting value with `defaultValue`.",

    { heading: "Common mistakes" },
    {
      list: [
        "Setting `value` without `onChange`. The user cannot type in the field.",
        "Starting the state as `undefined`. Use an empty string, or React warns you.",
        "Forgetting `preventDefault` in `onSubmit`. The browser then reloads the page.",
        "Adding numbers from inputs without `Number()`. Text `\"2\" + \"3\"` gives `\"23\"`.",
      ],
    },
    { note: "Give every field a `label`. It helps people who use screen readers, and clicking the label selects the field." },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [form, setForm] = useState({ name: "", level: "beginner", agree: false });

  function update(event) {
    const { name, type, value, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    console.log(form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>
        <label>
          Name <input name="name" value={form.name} onChange={update} />
        </label>
      </p>
      <p>
        <label>
          Level{" "}
          <select name="level" value={form.level} onChange={update}>
            <option value="beginner">Beginner</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>
      </p>
      <p>
        <label>
          <input type="checkbox" name="agree" checked={form.agree} onChange={update} /> I will practise
        </label>
      </p>
      <button disabled={form.name.trim() === "" || !form.agree}>Sign up</button>
    </form>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What makes an input controlled?", ["It has a `label`", "Its value comes from React state", "It is inside a `form`"], 1, "State holds the value, and the input shows it."),
    ask("What do you read for a checkbox?", ["`event.target.checked`", "`event.target.value`", "`event.target.ticked`"], 0, "`checked` is `true` or `false`."),
    ask("Why call `event.preventDefault()` in `onSubmit`?", ["To clear the fields", "To check the values", "To stop the browser from reloading the page"], 2, "Sending a form normally loads a new page."),
    ask("An input has `value={name}` but no `onChange`. What happens?", ["It works as usual", "You cannot change its text", "It disappears"], 1, "The state never changes, so the field always shows the same value."),
  ],
};

export default lesson;
