import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "React cheat sheet",
  minutes: 8,
  body: [
    { definition: "One page with the React from this course, grouped by what you want to do. Keep it open while you build." },

    { heading: "Start an app" },
    {
      table: [
        ["Code", "What it does"],
        ["`function App() { return <h1>Hi</h1>; }`", "A component: a function that returns markup"],
        ["`<App />`", "Uses the component"],
        ["`createRoot(element).render(<App />)`", "Shows the app inside an element of the page"],
        ["`export default App;`", "Shares a component from its file"],
        ["`import App from \"./App\";`", "Brings it into another file"],
      ],
    },

    { heading: "Write JSX" },
    {
      table: [
        ["Code", "What it does"],
        ["`{name}`", "Shows a JavaScript value"],
        ["`className=\"card\"`", "Sets the CSS class"],
        ["`htmlFor=\"email\"`", "The `for` attribute of a `label`"],
        ["`style={{ fontSize: 18 }}`", "An inline style, written as an object"],
        ["`<>...</>`", "A fragment: groups elements without a `div`"],
        ["`<br />`", "Every tag must be closed"],
        ["`{/* note */}`", "A comment"],
      ],
    },

    { heading: "Pass data with props" },
    {
      table: [
        ["Code", "What it does"],
        ["`<Card title=\"Hello\" />`", "Passes text"],
        ["`<Card count={5} />`", "Passes a number or any other value"],
        ["`function Card({ title, count = 0 }) { }`", "Reads the props. `count` has a default"],
        ["`<Card onSave={handleSave} />`", "Passes a function"],
        ["`<Card {...user} />`", "Passes each property of `user` as a prop"],
        ["`<Card>Some text</Card>`", "The content arrives as the prop `children`"],
        ["`{children}`", "Places that content in the markup"],
      ],
    },
    "Props go one way, from parent to child. A child reads them and never changes them.",

    { heading: "Show or hide" },
    {
      table: [
        ["Code", "What it does"],
        ["`if (!user) return <p>Sign in</p>;`", "A different result for the whole component"],
        ["`{isOpen ? <Menu /> : <Button />}`", "One or the other"],
        ["`{count > 0 && <Badge />}`", "Something or nothing"],
        ["`return null;`", "Shows nothing"],
      ],
    },

    { heading: "Show a list" },
    {
      table: [
        ["Code", "What it does"],
        ["`items.map((item) => <li key={item.id}>{item.name}</li>)`", "One element for each item"],
        ["`key={item.id}`", "A unique value that does not change. React uses it to tell items apart"],
        ["`items.filter(...).map(...)`", "Shows only some of the items"],
        ["`<Fragment key={item.id}>`", "A fragment that can have a key"],
      ],
    },

    { heading: "Handle events" },
    {
      table: [
        ["Code", "What it does"],
        ["`onClick={handleClick}`", "Runs the function on a click. No round brackets"],
        ["`onClick={() => remove(id)}`", "Passes your own value to the handler"],
        ["`onChange={handleChange}`", "Runs when the value of an input changes"],
        ["`onSubmit={handleSubmit}`", "Runs when a form is sent"],
        ["`event.target.value`", "The new text of the input"],
        ["`event.preventDefault()`", "Stops the browser's usual action, such as a reload"],
      ],
    },

    { heading: "Remember with state" },
    {
      table: [
        ["Code", "What it does"],
        ["`const [count, setCount] = useState(0);`", "A state value and its setter"],
        ["`setCount(5)`", "Saves a new value and asks for a new render"],
        ["`setCount((c) => c + 1)`", "Works out the next value from the latest one"],
        ["`useState(() => makeValue())`", "Runs `makeValue` only for the first render"],
      ],
    },
    "When two components need the same state, move it to their closest common parent and pass it down as props.",

    { heading: "Update objects and arrays in state" },
    {
      table: [
        ["Code", "What it does"],
        ["`setUser({ ...user, city: \"Lahore\" })`", "A new object with one property changed"],
        ["`setItems([...items, item])`", "A new array with one more item"],
        ["`setItems(items.filter((i) => i.id !== id))`", "A new array without one item"],
        ["`setItems(items.map((i) => (i.id === id ? { ...i, done: true } : i)))`", "A new array with one item replaced"],
        ["`setItems(items.toSorted())`", "A sorted copy"],
      ],
    },

    { heading: "Build a form" },
    {
      table: [
        ["Code", "What it does"],
        ["`<input value={text} onChange={(e) => setText(e.target.value)} />`", "A controlled input: state holds the text"],
        ["`<input type=\"checkbox\" checked={on} onChange={(e) => setOn(e.target.checked)} />`", "A controlled checkbox"],
        ["`<input defaultValue=\"Sara\" />`", "A starting value for an input that is not controlled"],
        ["`<form onSubmit={handleSubmit}>`", "Handles sending. Call `preventDefault` in the handler"],
        ["`<form action={save}>`", "React 19: `save` gets the data of the form"],
      ],
    },

    { heading: "Run effects" },
    {
      table: [
        ["Code", "What it does"],
        ["`useEffect(() => { ... });`", "Runs after every render"],
        ["`useEffect(() => { ... }, []);`", "Runs after the component first appears"],
        ["`useEffect(() => { ... }, [id]);`", "Runs again each time `id` changes"],
        ["`return () => clearInterval(timer);`", "Cleanup: stops what the effect started"],
      ],
    },

    { heading: "Refs and context" },
    {
      table: [
        ["Code", "What it does"],
        ["`const inputRef = useRef(null);`", "A box that keeps a value between renders"],
        ["`<input ref={inputRef} />`", "Puts the element in `inputRef.current`"],
        ["`inputRef.current.focus()`", "Uses the element, in a handler or an effect"],
        ["`const ThemeContext = createContext(\"light\");`", "Makes a context with a default value"],
        ["`<ThemeContext value=\"dark\">`", "Provides a value to every component inside"],
        ["`useContext(ThemeContext)`", "Reads the closest value above"],
      ],
    },

    { heading: "More hooks" },
    {
      table: [
        ["Code", "What it does"],
        ["`const [state, dispatch] = useReducer(reducer, initialState);`", "State with its update rules in one function"],
        ["`dispatch({ type: \"added\" })`", "Sends an action to the reducer"],
        ["`useMemo(() => sortAll(list), [list])`", "Remembers a result until `list` changes"],
        ["`useCallback(() => save(id), [id])`", "Remembers a function until `id` changes"],
        ["`memo(Row)`", "Skips rendering `Row` when its props are the same"],
        ["`function useToggle() { ... }`", "A custom hook: your own function that calls hooks"],
        ["`const [isPending, startTransition] = useTransition();`", "Lets you mark a state update as not urgent"],
      ],
    },
    "Call hooks at the top level of a component or a custom hook. Never call them inside `if`, loops or handlers.",

    { heading: "Pages and loading" },
    {
      table: [
        ["Code", "What it does"],
        ["`<Route path=\"/about\" element={<About />} />`", "Shows `About` at the address `/about`"],
        ["`<Link to=\"/about\">About</Link>`", "Goes there without reloading the page"],
        ["`useParams()`", "Reads values such as `:userId` from the address"],
        ["`const Chart = lazy(() => import(\"./Chart\"));`", "Loads a component only when it is needed"],
        ["`<Suspense fallback={<p>Loading...</p>}>`", "Shows the fallback while a child is loading"],
        ["`createPortal(<Modal />, document.body)`", "Shows markup in another place on the page"],
        ["`<ErrorBoundary fallback={<p>Sorry</p>}>`", "Your error boundary: a backup screen when a child fails to render"],
      ],
    },

    { heading: "React 19 actions" },
    {
      table: [
        ["Code", "What it does"],
        ["`useActionState(action, initialState)`", "Runs a form action and keeps its latest result"],
        ["`useFormStatus()`", "In a child of a form: tells if the form is sending"],
        ["`useOptimistic(value, update)`", "Shows the expected result before the server answers"],
        ["`use(promise)`", "Reads a promise and waits with `Suspense`"],
      ],
    },
    { note: "Stuck? Ask three questions. What must the component remember? That is state. What does it get from its parent? Those are props. What can be worked out from the two? Calculate that while rendering." },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

// A shopping list that uses rows from several tables.
// Try it: add a "Clear all" button, or show the items with toSorted().
let nextId = 3;

function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([
    { id: 1, name: "Milk" },
    { id: 2, name: "Bread" },
  ]);

  function handleSubmit(event) {
    event.preventDefault();
    if (text.trim() === "") return;
    setItems([...items, { id: nextId++, name: text.trim() }]);
    setText("");
  }

  return (
    <>
      <h2>Shopping list ({items.length})</h2>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="New item" />{" "}
        <button>Add</button>
      </form>
      {items.length === 0 ? (
        <p>Nothing to buy.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.name}{" "}
              <button onClick={() => setItems(items.filter((other) => other.id !== item.id))}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("Which line adds an item to an array in state?", ["`items.push(item)`", "`setItems([...items, item])`", "`items = [...items, item]`"], 1, "Make a new array and pass it to the setter. `push` changes the old one."),
    ask("Which effect runs only after the component first appears?", ["`useEffect(fn)`", "`useEffect(fn, [id])`", "`useEffect(fn, [])`"], 2, "An empty list has nothing that can change, so the effect does not run again."),
    ask("What does `{count > 0 && <Badge />}` show when `count` is `0`?", ["Nothing", "The number `0`", "An error"], 0, "The comparison gives `false`, and React shows nothing for `false`."),
  ],
};

export default lesson;
