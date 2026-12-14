import { ask } from "@/content/ask";

const lesson = {
  id: "state-libraries",
  title: "State libraries",
  minutes: 12,
  body: [
    { definition: "A state library keeps shared data in one store outside your components. Any component can read from the store or change it." },
    "You already know `useState`, `useContext` and `useReducer`. They are enough for most apps. But when many far-apart components need the same changing data, passing props becomes tiring, and context makes every reader render on every change. A small library solves both problems.",

    {
      flow: [
        ["Component A", "clicks Add"],
        ["Store", "one place for the data"],
        ["Component B", "shows the count"],
        ["Component C", "shows the total"]
      ],
      via: ["calls an action", "tells", "tells"],
      caption: "Components talk to the store. They do not need to talk to each other."
    },

    { heading: "Pick the right tool" },
    {
      table: [
        ["Tool", "Use it for"],
        ["`useState`", "Data used by one component or a few close ones"],
        ["`useContext`", "Values that rarely change, such as a theme or the signed-in user"],
        ["`useReducer`", "Complex changes to state in one component"],
        ["Zustand", "A small shared store with very little code"],
        ["Redux Toolkit", "A big app with many developers and strict rules"],
        ["TanStack Query", "Data that comes from a server: loading, caching and refreshing"],
      ],
    },

    { heading: "Syntax" },
    "Zustand is a small library. You create a store with `create`, and a component reads from it with a hook. Install it with `npm install zustand`.",
    { syntax: "import { create } from \"zustand\";\n\nconst useCart = create((set) => ({\n  items: [],\n  add: (item) => set((state) => ({ items: [...state.items, item] })),\n  clear: () => set({ items: [] }),\n}));\n\nconst items = useCart((state) => state.items);\nconst add = useCart((state) => state.add);" },
    {
      table: [
        ["Part", "What it means"],
        ["`create`", "Makes a store and gives you a hook"],
        ["`set`", "Changes the state. It merges the new values into the old ones"],
        ["Selector", "The function `(state) => state.items`. The component renders again only when that piece changes"],
      ],
    },

    { heading: "Redux Toolkit in short" },
    "Redux Toolkit keeps one store and uses slices. A slice has a name, a start value and reducers. The reducers look like they change the state, but a helper library, Immer, makes real copies behind the scenes.",
    {
      code: `import { configureStore, createSlice } from "@reduxjs/toolkit";

const cart = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    added(state, action) {
      state.items.push(action.payload);
    },
  },
});

export const { added } = cart.actions;
export const store = configureStore({ reducer: { cart: cart.reducer } });`,
    },
    "Components then use `useSelector` to read and `useDispatch` to send actions such as `added(\"Tea\")`.",

    { heading: "Examples" },
    "Libraries like Zustand are built on a React hook named `useSyncExternalStore`. This tiny store shows the idea in about ten lines. Two separate components share one count, with no props between them.",
    {
      code: `import { useSyncExternalStore } from "react";

let count = 0;
const listeners = new Set();

const store = {
  get: () => count,
  add() {
    count = count + 1;
    listeners.forEach((tell) => tell());
  },
  subscribe(tell) {
    listeners.add(tell);
    return () => listeners.delete(tell);
  },
};

function Display() {
  const value = useSyncExternalStore(store.subscribe, store.get);
  return <p>Count: {value}</p>;
}

function AddButton() {
  return <button onClick={store.add}>Add one</button>;
}

function App() {
  return (
    <>
      <Display />
      <AddButton />
    </>
  );
}`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Adding a library on the first day. Start with `useState` and `useContext`. Add a library when you feel the pain.",
        "Putting server data in a global store by hand. A tool such as TanStack Query handles loading and caching for you.",
        "Reading the whole store in a component. Select only the piece you need.",
        "Changing the state directly. In Zustand, always use `set`. In Redux Toolkit, only change it inside a reducer.",
      ],
    },
    { note: "Zustand and Redux Toolkit are separate packages. They are not part of React, so the playground does not load them. The example above uses only React." },
  ],
  code: `import { useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";

// A small store, like the ones libraries make for you.
function createStore(start) {
  let state = start;
  const listeners = new Set();
  return {
    get: () => state,
    set(next) {
      state = { ...state, ...next(state) };
      listeners.forEach((tell) => tell());
    },
    subscribe(tell) {
      listeners.add(tell);
      return () => listeners.delete(tell);
    },
  };
}

const cart = createStore({ items: [] });
const add = (item) => cart.set((s) => ({ items: [...s.items, item] }));
const clear = () => cart.set(() => ({ items: [] }));

function useCart() {
  return useSyncExternalStore(cart.subscribe, cart.get);
}

function Badge() {
  const { items } = useCart();
  return <strong>Cart: {items.length}</strong>;
}

function Shelf() {
  return (
    <>
      <button onClick={() => add("Tea")}>Add tea</button>{" "}
      <button onClick={() => add("Bread")}>Add bread</button>{" "}
      <button onClick={clear}>Clear</button>
    </>
  );
}

function Receipt() {
  const { items } = useCart();
  return <p>{items.length ? items.join(", ") : "Nothing yet"}</p>;
}

function App() {
  return (
    <>
      <Badge />
      <Shelf />
      <Receipt />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("When do you usually need a state library?", ["Always, in every app", "When many far-apart components share changing data", "Never"], 1, "For small apps, `useState` and `useContext` are enough."),
    ask("What is a selector in Zustand?", ["A function that picks one piece of the state", "A CSS rule", "A kind of button"], 0, "The component renders again only when that piece changes."),
    ask("Which tool is best for data that comes from a server?", ["TanStack Query", "`useRef`", "A CSS file"], 0, "It handles loading, caching and refreshing."),
    ask("Where does a store keep its data?", ["Outside the components", "Inside one component's JSX", "In the address bar only"], 0, "That is why any component can read it."),
  ],
};

export default lesson;
