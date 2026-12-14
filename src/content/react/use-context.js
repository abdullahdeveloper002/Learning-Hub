import { ask } from "@/content/ask";

const lesson = {
  id: "use-context",
  title: "useContext",
  minutes: 9,
  body: [
    { definition: "Context lets a component give a value to everything below it, without passing a prop through every level. A component reads that value with `useContext`." },
    "Passing a prop through many components that do not use it is called prop drilling. Context solves it. You create a context, provide a value high in the tree, and read it where you need it.",

    {
      tree: [
        "App",
        [
          "Layout",
          ["Sidebar", "Button"],
          "Content"
        ]
      ],
      mark: ["App", "Button"],
      caption: "`App` provides a value. `Button` reads it with `useContext`. `Layout` and `Sidebar` pass nothing down."
    },

    {
      steps: {
        lanes: ["App", "Layout", "Sidebar", "Button"],
        frames: [
          { lanes: [["theme = dark"], [], [], []], mark: ["theme = dark"], note: "App provides a value in a Provider: theme = dark." },
          { lanes: [["theme = dark"], ["(passes nothing)"], ["(passes nothing)"], []], note: "Layout and Sidebar sit in between. They do not need to pass the value as props." },
          { lanes: [["theme = dark"], ["(passes nothing)"], ["(passes nothing)"], ["theme = dark"]], mark: ["theme = dark"], note: "Button calls useContext and gets the value straight from the nearest Provider." },
          { lanes: [["theme = light"], ["(passes nothing)"], ["(passes nothing)"], ["theme = dark"]], mark: ["theme = light"], note: "Later, App provides a new value: theme = light." },
          { lanes: [["theme = light"], ["(passes nothing)"], ["(passes nothing)"], ["theme = light"]], mark: ["theme = light"], note: "Every component that reads this context renders again with the new value." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "const ThemeContext = createContext(\"light\");\n\n<ThemeContext value=\"dark\">\n  <Page />\n</ThemeContext>\n\nconst theme = useContext(ThemeContext);" },
    {
      table: [
        ["Part", "What it means"],
        ["`createContext(\"light\")`", "Makes a context. The argument is the value used when nothing provides one"],
        ["`<ThemeContext value={...}>`", "Provides a value to all components inside"],
        ["`useContext(ThemeContext)`", "Reads the value from the closest provider above"],
      ],
    },
    "Writing the context itself as the provider is new in React 19. In older code you will see `<ThemeContext.Provider>`, which does the same job.",

    { heading: "When to use context" },
    {
      list: [
        "For data that many components need, such as the theme, the language or the signed-in user.",
        "Try props first. They make it easy to see where data comes from.",
        "Try passing elements as `children`. It often removes the middle layers.",
      ],
    },

    { heading: "Examples" },
    "The button is two levels down but reads the value directly. This shows a button that says `Hello in Spanish: Hola`.",
    {
      code: `import { createContext, useContext } from "react";

const GreetingContext = createContext("Hello");

function Button() {
  const greeting = useContext(GreetingContext);
  return <button>Hello in Spanish: {greeting}</button>;
}

function Toolbar() {
  return <Button />;
}

function App() {
  return (
    <GreetingContext value="Hola">
      <Toolbar />
    </GreetingContext>
  );
}`,
    },
    "A context can carry state and the function that changes it. This shows one button that switches between `light` and `dark`.",
    {
      code: `import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function ThemeButton() {
  const { theme, toggle } = useContext(ThemeContext);
  return <button onClick={toggle}>{theme}</button>;
}

function App() {
  const [theme, setTheme] = useState("light");

  function toggle() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <ThemeContext value={{ theme, toggle }}>
      <ThemeButton />
    </ThemeContext>
  );
}`,
    },

    { heading: "Context tools" },
    {
      table: [
        ["Tool", "What it does"],
        ["`createContext(defaultValue)`", "Creates the context, outside any component"],
        ["`<MyContext value={x}>`", "Provides `x` to the components inside"],
        ["`useContext(MyContext)`", "Reads the value"],
        ["`use(MyContext)`", "React 19. Also reads it, and may be called inside an `if`"],
      ],
    },
    "When the provided value changes, every component that reads this context renders again.",

    { heading: "Common mistakes" },
    {
      list: [
        "Providing the value in the same component that tries to read it. Reading looks only above.",
        "Forgetting the `value` prop on the provider.",
        "Creating the context inside a component. Create it once, outside.",
        "Putting all the app's data in one context. Split it by subject.",
      ],
    },
    { note: "A small custom hook, such as `useTheme`, that calls `useContext` makes the rest of your code shorter and clearer." },
  ],
  code: `import { createContext, useContext, useState } from "react";
import { createRoot } from "react-dom/client";

const LanguageContext = createContext("en");

const words = {
  en: { title: "Welcome", button: "Start" },
  fr: { title: "Bienvenue", button: "Commencer" },
  es: { title: "Bienvenido", button: "Empezar" },
};

function useWords() {
  return words[useContext(LanguageContext)];
}

function Title() {
  return <h2>{useWords().title}</h2>;
}

function StartButton() {
  return <button>{useWords().button}</button>;
}

function Card() {
  // Card passes no props, but its children still know the language.
  return (
    <div style={{ border: "1px solid #cfdcd4", borderRadius: 10, padding: 12 }}>
      <Title />
      <StartButton />
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("en");

  return (
    <LanguageContext value={language}>
      <p>
        <label>
          Language{" "}
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
          </select>
        </label>
      </p>
      <Card />
    </LanguageContext>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What problem does context solve?", ["Slow loading", "Passing props through many levels that do not need them", "Styling elements"], 1, "This is often called prop drilling."),
    ask("Which provider does `useContext` use?", ["The closest one above the component", "The first one in the file", "The one below the component"], 0, "React looks up the tree."),
    ask("When is the default value of `createContext` used?", ["Always on the first render", "When the provided value changes", "When there is no provider above"], 2, "It is the fallback."),
    ask("A provided value changes. What happens?", ["Nothing until a reload", "The components that read the context render again", "Only the provider's CSS changes"], 1, "Readers always get the new value."),
  ],
};

export default lesson;
