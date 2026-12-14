import { ask } from "@/content/ask";

const lesson = {
  id: "typescript-with-react",
  title: "TypeScript with React",
  minutes: 12,
  body: [
    { definition: "TypeScript is JavaScript with types. A type says what kind of value something is, and your editor warns you when you use it the wrong way." },
    "In plain React, if you pass a number where a component expects text, you find out when the app runs. With TypeScript, you find out as you type, before anyone opens the app. Files that use TypeScript with JSX end in `.tsx`.",

    {
      flow: [
        ["Write code", "Button.tsx"],
        ["TypeScript checks", "finds wrong props"],
        ["Build", "types are removed"],
        ["Browser", "runs plain JavaScript"]
      ],
      via: ["is read by", "if no errors", "ships"],
      caption: "Types are only for you and your editor. The browser never sees them."
    },

    { heading: "Syntax" },
    { syntax: "type Props = {\n  label: string;\n  count?: number;\n  onClick: () => void;\n};\n\nfunction Button({ label, count = 0, onClick }: Props) {\n  return <button onClick={onClick}>{label}: {count}</button>;\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`type Props = { ... }`", "Describes the props: their names and kinds"],
        ["`label: string`", "A required prop that must be text"],
        ["`count?: number`", "The `?` makes the prop optional"],
        ["`() => void`", "A function that takes nothing and returns nothing"],
        ["`: Props`", "Tells TypeScript that the props object has this shape"],
      ],
    },
    "Common basic types: `string`, `number`, `boolean`, `string[]` for an array of text, and `\"red\" | \"green\"` for a choice from a short list.",

    { heading: "When to use TypeScript" },
    {
      list: [
        "In a project that will grow or have more than one developer.",
        "When components have many props and mistakes are easy to make.",
        "When you work with data from a server, so you know what shape it has.",
        "For a tiny experiment, plain JavaScript is quicker. It is fine to start there.",
      ],
    },

    { heading: "Typing state" },
    "TypeScript can usually guess the type of state from its first value. When the start value says too little, give the type in angle brackets.",
    {
      code: `import { useState } from "react";

type User = { name: string; age: number };

function Profile() {
  // TypeScript guesses: number
  const [count, setCount] = useState(0);

  // It cannot guess this one, so we say it: a User or nothing yet.
  const [user, setUser] = useState<User | null>(null);

  return <p>{user ? user.name : "Nobody"} {count}</p>;
}`,
    },

    { heading: "Typing events and children" },
    {
      code: `import type { ChangeEvent, ReactNode } from "react";

type CardProps = { title: string; children: ReactNode };

function Card({ title, children }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Search() {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    console.log(event.target.value);
  }
  return <input onChange={handleChange} />;
}`,
    },
    {
      table: [
        ["Type", "Use it for"],
        ["`ReactNode`", "Anything React can show: text, numbers, elements, arrays. Good for `children`"],
        ["`ChangeEvent<HTMLInputElement>`", "The event of a text input's `onChange`"],
        ["`MouseEvent<HTMLButtonElement>`", "The event of a button's `onClick`"],
        ["`ComponentProps<\"button\">`", "All the props a normal `button` accepts"],
      ],
    },

    { heading: "Examples" },
    "The playground runs JavaScript, so it cannot read `type` lines. This example shows the same idea with JSDoc comments, which many editors also check. The component tells you what it expects, and a simple check at the top shows what happens with a wrong value.",
    {
      code: `/**
 * @param {{ label: string, count?: number }} props
 */
function Badge({ label, count = 0 }) {
  if (typeof label !== "string") {
    return <p style={{ color: "crimson" }}>label must be text, got {typeof label}</p>;
  }
  return <span>{label}: {count}</span>;
}

function App() {
  return (
    <>
      <Badge label="Messages" count={3} />
      <br />
      <Badge label={42} />
    </>
  );
}`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `any` to silence an error. It switches off the checking for that value.",
        "Forgetting `?` on a prop that is not required, so every caller must pass it.",
        "Typing things TypeScript already knows, such as `useState<number>(0)`.",
        "Thinking types are checked in the browser. They are removed when you build.",
      ],
    },
    { note: "Next.js and Vite can both create a TypeScript project for you. Choose the TypeScript option when you start, and you do not need to set anything up." },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

// In a .tsx file you would write:
//   type Task = { id: number; text: string; done: boolean };
//   const [tasks, setTasks] = useState<Task[]>([]);
// Here we use a JSDoc comment instead, which many editors read too.

/** @typedef {{ id: number, text: string, done: boolean }} Task */

/** @param {{ task: Task, onToggle: (id: number) => void }} props */
function TaskRow({ task, onToggle }) {
  return (
    <li
      onClick={() => onToggle(task.id)}
      style={{ cursor: "pointer", textDecoration: task.done ? "line-through" : "none" }}
    >
      {task.text}
    </li>
  );
}

function App() {
  /** @type {[Task[], Function]} */
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn props", done: true },
    { id: 2, text: "Learn types", done: false },
  ]);

  function toggle(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  return (
    <ul>
      {tasks.map((t) => (
        <TaskRow key={t.id} task={t} onToggle={toggle} />
      ))}
    </ul>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does `count?: number` mean in a props type?", ["`count` is required", "`count` is optional", "`count` is text"], 1, "The question mark makes the prop optional."),
    ask("When does TypeScript check your types?", ["While you write code and when you build", "Only in the user's browser", "Never"], 0, "The browser only gets plain JavaScript."),
    ask("Which type fits `children`?", ["`ReactNode`", "`number`", "`void`"], 0, "`ReactNode` covers anything React can show."),
    ask("How do you say that state may be a User or nothing yet?", ["`useState<User | null>(null)`", "`useState(User)`", "`useState.User`"], 0, "The angle brackets give the type of the state."),
  ],
};

export default lesson;
