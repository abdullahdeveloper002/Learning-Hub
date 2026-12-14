import { ask } from "@/content/ask";

const lesson = {
  id: "components",
  title: "Components",
  minutes: 7,
  body: [
    { definition: "A component is a JavaScript function that returns what should appear on the screen. You use it like your own HTML tag." },
    "An app is a tree of components. One component, often called `App`, is at the top. It uses other components, and those can use more. Each one does one small job.",

    {
      tree: [
        "App",
        ["Header", "Logo", "Menu"],
        ["Main", "Card", "Card"],
        "Footer"
      ],
      caption: "An app is a tree of components. `App` is at the top and uses the others."
    },

    {
      steps: {
        lanes: ["Your function", "You use it", "On the screen"],
        frames: [
          { lanes: [["Card"], [], []], mark: ["Card"], note: "You write one component, Card. It is just a function that returns markup." },
          { lanes: [["Card"], ["Card: A"], []], mark: ["Card: A"], note: "You use it like a tag and give it a title. Here the title is A." },
          { lanes: [["Card"], ["Card: A", "Card: B"], []], mark: ["Card: B"], note: "You use it again with the title B. You did not write Card a second time." },
          { lanes: [["Card"], ["Card: A", "Card: B"], ["Card A", "Card B"]], mark: ["Card A", "Card B"], note: "React calls Card once for each tag. Two cards appear, each with its own title." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "function ComponentName() {\n  return <div>...</div>;\n}\n\n<ComponentName />" },
    {
      table: [
        ["Part", "What it means"],
        ["`function`", "A component is a normal function"],
        ["`ComponentName`", "Its name. It must start with a capital letter"],
        ["`return`", "Gives React the markup to show"],
        ["`<ComponentName />`", "Uses the component"],
      ],
    },

    { heading: "When to make a new component" },
    {
      list: [
        "When the same markup appears more than once, such as a card or a button.",
        "When one part of the screen has a clear job, such as a menu or a search box.",
        "When a component grows so long that it is hard to read.",
      ],
    },

    { heading: "Examples" },
    "Components can use other components. This shows a page title with a short line of text under it.",
    {
      code: `function Header() {
  return <h1>My Library</h1>;
}

function Intro() {
  return <p>Find your next book here.</p>;
}

function App() {
  return (
    <div>
      <Header />
      <Intro />
    </div>
  );
}`,
    },
    "One component can be repeated. This shows three identical lines that say `A new task`.",
    {
      code: `function Task() {
  return <li>A new task</li>;
}

function App() {
  return (
    <ul>
      <Task />
      <Task />
      <Task />
    </ul>
  );
}`,
    },
    "In a real project, each component often has its own file. `export default` shares it, and `import` brings it in. This shows a `Welcome` heading.",
    {
      code: `// In Welcome.jsx
export default function Welcome() {
  return <h2>Welcome</h2>;
}

// In App.jsx you would write:
// import Welcome from "./Welcome";
// and then use <Welcome />`,
    },
    "The editor on this site has one file, so you write all your components in it.",

    { heading: "Rules for components" },
    {
      table: [
        ["Rule", "Why"],
        ["Start the name with a capital letter", "A small letter means an HTML tag"],
        ["Return something, or `null` to show nothing", "React needs to know what to show"],
        ["Declare components at the top level of the file", "A component made inside another is new on every render"],
        ["Keep rendering pure", "The same input should always give the same screen"],
        ["Write `<Name />`, not `Name()`", "React must be the one that calls the component"],
      ],
    },
    "Pure means that the component only works out what to show. While it renders, it does not change variables outside itself or send data to a server.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `<header />` when you mean your own `Header` component.",
        "Defining one component inside another. The inner one forgets its data again and again.",
        "Forgetting `return`. The component then shows nothing.",
        "Building one huge component for the whole page.",
      ],
    },
    { note: "You may read older code that uses `class` components. Today, new components are written as functions. This course teaches functions." },
  ],
  code: `import { createRoot } from "react-dom/client";

function Header() {
  return <h1>Study Planner</h1>;
}

function Lesson() {
  return <li>Read for 10 minutes</li>;
}

function LessonList() {
  return (
    <ul>
      <Lesson />
      <Lesson />
    </ul>
  );
}

function Footer() {
  return <small>Made with React</small>;
}

function App() {
  return (
    <div>
      <Header />
      <LessonList />
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What is the correct name for a component?", ["`profileCard`", "`ProfileCard`", "`profile-card`"], 1, "A component name starts with a capital letter and has no dashes."),
    ask("How do you use a component named `Menu`?", ["`<Menu />`", "`{Menu}`", "`<menu />`"], 0, "Write it like a tag, with the same capital letter."),
    ask("Where should you declare a component?", ["Inside another component", "Inside an event handler", "At the top level of the file"], 2, "A component declared inside another is created again on every render."),
    ask("A component should show nothing. What can it return?", ["`null`", "`\"nothing\"`", "`<empty />`"], 0, "Returning `null` is the normal way to show nothing."),
  ],
};

export default lesson;
