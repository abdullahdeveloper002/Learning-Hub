import { ask } from "@/content/ask";

const lesson = {
  id: "use-reducer",
  title: "useReducer",
  minutes: 10,
  body: [
    { definition: "`useReducer` is a hook for state where all the update rules are kept in one function, called a reducer." },
    "A reducer takes the current state and an action, and returns the next state. Your event handlers only say what happened. The reducer decides how the state changes.",

    {
      flow: [
        ["Event handler", "dispatch({ type: \"add\" })"],
        ["Reducer", "(state, action) => next state"],
        ["New state", "React renders again"]
      ],
      via: ["sends an action", "returns"],
      caption: "The handler says what happened. The reducer decides how the state changes."
    },

    {
      steps: {
        lanes: ["Event handler", "Reducer", "State"],
        frames: [
          { lanes: [[], [], ["count = 0"]], note: "The state is count = 0." },
          { lanes: [["add"], [], ["count = 0"]], mark: ["add"], note: "The user clicks. The handler only says what happened: dispatch an action called add." },
          { lanes: [[], ["add"], ["count = 0"]], mark: ["add"], note: "React gives the reducer two things: the current state and the action." },
          { lanes: [[], [], ["count = 1"]], mark: ["count = 1"], note: "The reducer returns the next state, count = 1. It does not change the old state." },
          { lanes: [[], [], ["count = 1"]], note: "React renders again with count = 1." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "function reducer(state, action) {\n  switch (action.type) {\n    case \"name\":\n      return newState;\n    default:\n      throw new Error(\"Unknown action\");\n  }\n}\n\nconst [state, dispatch] = useReducer(reducer, initialState);\n\ndispatch({ type: \"name\" });" },
    {
      table: [
        ["Part", "What it means"],
        ["`reducer`", "Your function that works out the next state"],
        ["`initialState`", "The state for the first render"],
        ["`state`", "The current state"],
        ["`dispatch`", "Sends an action to the reducer"],
        ["`action`", "An object that describes what happened, often with a `type`"],
      ],
    },

    { heading: "When to use a reducer" },
    {
      list: [
        "When many handlers change the same state in different ways.",
        "When one action must change several values together.",
        "When you want the update rules in one place that is easy to test.",
        "For one simple value, `useState` is shorter and just as good.",
      ],
    },

    { heading: "Examples" },
    "This shows a number with three buttons: add, subtract and reset.",
    {
      code: `import { useReducer } from "react";

function reducer(count, action) {
  switch (action.type) {
    case "add":
      return count + 1;
    case "subtract":
      return count - 1;
    case "reset":
      return 0;
    default:
      throw new Error("Unknown action: " + action.type);
  }
}

function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);
  return (
    <>
      <p>{count}</p>
      <button onClick={() => dispatch({ type: "add" })}>Add</button>
      <button onClick={() => dispatch({ type: "subtract" })}>Subtract</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </>
  );
}`,
    },
    "An action can carry data. This shows a button that adds the word `Tea` to a list each time.",
    {
      code: `import { useReducer } from "react";

function listReducer(items, action) {
  if (action.type === "added") {
    return [...items, action.name];
  }
  return items;
}

function List() {
  const [items, dispatch] = useReducer(listReducer, []);
  return (
    <>
      <button onClick={() => dispatch({ type: "added", name: "Tea" })}>Add tea</button>
      <p>{items.join(", ")}</p>
    </>
  );
}`,
    },

    { heading: "useState and useReducer" },
    {
      table: [
        ["Point", "useState", "useReducer"],
        ["Best for", "Simple values", "State with many kinds of update"],
        ["How you change it", "`setValue(next)`", "`dispatch(action)`"],
        ["Where the rules are", "In the handlers", "In the reducer"],
        ["Amount of code", "Less", "More, but better organised"],
      ],
    },

    { heading: "Rules for a reducer" },
    {
      list: [
        "Return new objects and arrays. Do not change the old state.",
        "Keep it pure: no requests, timers or other outside work.",
        "Name actions after what happened, such as `added` or `deleted`.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Changing the state, as in `state.count += 1`, and returning the same object.",
        "Forgetting to `return` in a `case`.",
        "Expecting `state` to be new right after `dispatch`. It changes in the next render.",
        "Fetching data inside the reducer.",
      ],
    },
    { note: "In development with `StrictMode`, React may call your reducer twice to help find mistakes. A pure reducer gives the same result both times." },
  ],
  code: `import { useReducer } from "react";
import { createRoot } from "react-dom/client";

const empty = { apples: 0, bread: 0 };

function cartReducer(cart, action) {
  console.log(action);
  switch (action.type) {
    case "added":
      return { ...cart, [action.item]: cart[action.item] + 1 };
    case "removed":
      return { ...cart, [action.item]: Math.max(0, cart[action.item] - 1) };
    case "cleared":
      return empty;
    default:
      throw new Error("Unknown action: " + action.type);
  }
}

function App() {
  const [cart, dispatch] = useReducer(cartReducer, empty);
  const total = cart.apples * 1 + cart.bread * 3;

  return (
    <>
      {Object.keys(cart).map((item) => (
        <p key={item}>
          {item}: {cart[item]}{" "}
          <button onClick={() => dispatch({ type: "added", item })}>+</button>{" "}
          <button onClick={() => dispatch({ type: "removed", item })}>-</button>
        </p>
      ))}
      <strong>Total: {total}</strong>{" "}
      <button onClick={() => dispatch({ type: "cleared" })}>Empty cart</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does a reducer return?", ["Nothing", "The next state", "A piece of JSX"], 1, "It takes the state and an action and gives back the new state."),
    ask("What does `dispatch` do?", ["Sends an action to the reducer", "Creates the first state", "Removes the component"], 0, "React then runs the reducer with that action."),
    ask("Which is allowed inside a reducer?", ["Starting a timer", "Calling `fetch`", "Building a new array from the old one"], 2, "A reducer must be pure."),
    ask("When is `useState` the better choice?", ["When ten handlers change one object", "For a single simple value", "Never"], 1, "A reducer would only add code."),
  ],
};

export default lesson;
