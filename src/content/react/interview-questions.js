import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "React interview questions",
  minutes: 10,
  body: [
    "These are questions that junior developers really get in job interviews about React. Cover the answer, say your own answer out loud, and then compare. Do not learn the answers word for word. An interviewer wants to hear the idea in your own words.",

    { heading: "Basics" },
    {
      qa: [
        ["What is React?", "React is a JavaScript library for building user interfaces. You build the screen from small reusable pieces called components. You describe what the screen should look like for your data, and React updates the page when the data changes."],
        ["What is JSX?", "JSX is a syntax for writing markup that looks like HTML inside JavaScript. The browser cannot read it. A build tool turns it into normal JavaScript first."],
        ["What is a component?", "A component is a function that returns what should appear on the screen. Its name starts with a capital letter, and you use it like a tag: `<Card />`."],
        ["What are props?", "Props are the values that a parent component passes to a child, like the arguments of a function. The child can read them but must not change them."],
        ["What is the difference between props and state?", "Props come from the parent and are read only. State belongs to the component itself. The component remembers it between renders and changes it with a setter, and each change makes React render again."],
        ["What does one-way data flow mean?", "Data moves down, from parent to child, through props. A child cannot change the data of its parent directly. It calls a function that the parent passed down."],
      ],
    },

    { heading: "State and forms" },
    {
      qa: [
        ["Why can you not use a normal variable in place of state?", "Changing a normal variable does not tell React to render again, and the variable starts from the beginning on every render. State is kept between renders, and its setter asks for a new render."],
        ["Why must you not change an object or array in state directly?", "React checks whether you gave it a different object. If you change the old object and pass it back, React sees the same object and may not render again. Make a copy with your change, such as `{ ...user, name }`, and pass the copy."],
        ["What is a controlled input?", "A controlled input is a form field whose value comes from state. `value` shows the state, and `onChange` saves every change in the state. So your code always knows what is in the field."],
        ["What does lifting state up mean?", "When two components need the same state, you move it to their closest common parent. The parent passes the value down as a prop, together with a function to change it."],
        ["Why do you not see the new value right after you call the setter?", "State is a snapshot. During one render the value never changes. The setter asks for a new render, and the new value is there in that next render."],
        ["When do you pass a function to the setter, as in `setCount((c) => c + 1)`?", "When the new value depends on the old one, and above all when you update more than once in one handler. The function gets the latest value, not the value of this render."],
      ],
    },
    "In the first handler, `count` is the same number on both lines, so it adds only 1. The second handler adds 2.",
    {
      code: `function addOne() {
  setCount(count + 1);
  setCount(count + 1);
}

function addTwo() {
  setCount((c) => c + 1);
  setCount((c) => c + 1);
}`,
    },

    { heading: "Lists and rendering" },
    {
      qa: [
        ["What is a fragment?", "A fragment, written `<>` and `</>`, groups several elements without adding an element to the page. You need it because a component must return one outer element."],
        ["Why does a list need keys?", "A key lets React tell the items of a list apart. When items are added, removed or moved, React matches the old and new items by key. A key must be unique in its list and must not change."],
        ["Why is the index of the array often a bad key?", "The index belongs to the position, not to the item. When the list is sorted or an item is removed, the items get other indexes, and state such as typed text can end up in the wrong row. Use an id from your data."],
        ["When does a component render again?", "When its state changes, when its parent renders again, or when a context it reads gets a new value. Rendering only means that React calls your function. The real page changes only where the result is different."],
        ["What is the virtual DOM?", "It is a light copy of the page that React keeps in memory as JavaScript objects. After a render, React compares the new copy with the old one and changes only the parts of the real page that differ. This comparing is called reconciliation."],
      ],
    },

    { heading: "Hooks and effects" },
    {
      qa: [
        ["What is a hook?", "A hook is a function whose name starts with `use`, such as `useState` or `useEffect`. Hooks give a function component React features, such as state."],
        ["What are the rules of hooks?", "Call hooks only at the top level of a component or a custom hook, never inside `if`, loops or nested functions. React tells hooks apart by the order of the calls, so the order must be the same on every render."],
        ["What is the difference between `useRef` and `useState`?", "Both keep a value between renders. Changing state renders the component again, and changing `ref.current` does not. Use a ref for things the screen does not show, such as a timer id, and to reach an element on the page."],
        ["What is `useEffect` for?", "It runs code after React has updated the screen, to keep the component in step with something outside React, such as a timer, a browser event or a server. Work caused by a click belongs in the event handler, not in an effect."],
        ["What does the dependency list of `useEffect` do?", "It tells React when to run the effect again. With no list the effect runs after every render. With `[]` it runs only after the component first appears, and with `[id]` again each time `id` changes."],
        ["What is the cleanup function of an effect?", "It is the function that the effect returns. React runs it before the effect runs again and when the component leaves the screen. It stops what the effect started, such as a timer or a listener."],
      ],
    },
    "This effect starts listening when the component appears. Its cleanup stops listening when the component leaves.",
    {
      code: `useEffect(() => {
  function handleResize() {
    setWidth(window.innerWidth);
  }

  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);`,
    },

    { heading: "Bigger apps" },
    {
      qa: [
        ["What is a custom hook?", "A custom hook is your own function whose name starts with `use` and that calls other hooks. It lets several components reuse the same logic. Each component that calls it gets its own separate state."],
        ["What is prop drilling, and how does context help?", "Prop drilling means passing a prop through many components that do not use it, only to reach a deep one. With context, a component high in the tree provides a value, and any component below it reads the value with `useContext`."],
        ["How do you load data from a server in a component?", "Start the request in `useEffect` and save the answer in state. Show a loading message until it arrives and an error message if it fails. In bigger apps a framework or a data library does this for you."],
        ["When do you choose `useReducer` over `useState`?", "When many handlers change the same state in different ways, or when one action must change several values together. The update rules then live in one function, the reducer, and the handlers only send actions."],
        ["What do `useMemo`, `useCallback` and `memo` do?", "They are tools for speed. `useMemo` remembers the result of a calculation and `useCallback` remembers a function, until a dependency changes. `memo` skips rendering a component when its props are the same as last time."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Say why, not only what. For example: a list needs keys so that React can match the old items with the new ones.",
        "Explain with a small example from something you built, such as a to-do list.",
        "In a coding task, start with the state. Ask yourself what the component must remember, and calculate everything else.",
        "Think out loud while you write code, and test it with one click or one typed word before you say it is done.",
        "If you do not know something, say so, and say what you would try or where you would look.",
      ],
    },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

// Task: show a list of tasks with checkboxes, and how many tasks are left.
// Try it: add a button that removes every finished task.
const firstTasks = [
  { id: 1, title: "Read about keys", done: true },
  { id: 2, title: "Build a counter", done: false },
  { id: 3, title: "Practise ten questions", done: false },
];

function App() {
  const [tasks, setTasks] = useState(firstTasks);
  const left = tasks.filter((task) => !task.done).length;

  function toggle(id) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  return (
    <>
      <h2>
        {left} of {tasks.length} left
      </h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} /> {task.title}
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("Two `setCount(count + 1)` calls run in one click, and `count` is `0`. What is `count` in the next render?", ["`2`", "`1`", "`0`"], 1, "`count` is `0` on both lines, so both calls ask for `1`."),
    ask("Which is the best key for a list of users?", ["`user.id`", "The index of the array", "`Math.random()`"], 0, "An id is unique and stays with its user when the list changes."),
    ask("Where may you call a hook?", ["Inside an `if`", "Inside a click handler", "At the top level of a component"], 2, "The order of the hook calls must be the same on every render."),
  ],
};

export default lesson;
