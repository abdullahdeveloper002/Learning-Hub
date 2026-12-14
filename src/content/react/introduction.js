import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "Introduction to React",
  minutes: 6,
  body: [
    { definition: "React is a JavaScript library for building user interfaces, which are the screens people see and use. You build a screen from small, reusable pieces called components." },
    "With plain JavaScript, you find elements on the page and change them yourself. With React, you describe what the screen should look like for the data you have now. When the data changes, React updates the page for you.",
    "This course expects that you know some HTML and JavaScript: functions, objects, arrays and arrow functions.",

    {
      compare: [
        {
          title: "Plain JavaScript",
          lines: ["You find each element yourself.", "You change it step by step.", "You must keep the page in step with your data."]
        },
        {
          title: "React",
          tone: "good",
          lines: ["You describe the screen for the data you have now.", "React compares it with the last screen.", "React updates only what changed."]
        }
      ],
      caption: "With React you describe the result. React does the page updates for you."
    },

    {
      steps: {
        lanes: ["Your data", "What you describe", "The page"],
        frames: [
          { lanes: [["count = 5"], [], []], note: "You have some data: count = 5. Nothing is on the page yet." },
          { lanes: [["count = 5"], ["Count is 5"], []], mark: ["Count is 5"], note: "You describe the screen for that data: Count is 5. You do not touch the page." },
          { lanes: [["count = 5"], ["Count is 5"], ["Count is 5"]], mark: ["Count is 5"], note: "React draws what you described on the page." },
          { lanes: [["count = 6"], ["Count is 5"], ["Count is 5"]], mark: ["count = 6"], note: "The data changes: count = 6." },
          { lanes: [["count = 6"], ["Count is 6"], ["Count is 5"]], mark: ["Count is 6"], note: "You describe the screen again for the new data. React compares it with the last description." },
          { lanes: [["count = 6"], ["Count is 6"], ["Count is 6"]], mark: ["Count is 6"], note: "React changes only the part that is different on the page." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "import { createRoot } from \"react-dom/client\";\n\nfunction App() {\n  return <h1>Hello</h1>;\n}\n\ncreateRoot(document.getElementById(\"root\")).render(<App />);" },
    {
      table: [
        ["Part", "What it means"],
        ["`import`", "Brings in a tool from the React library"],
        ["`function App()`", "A component: a function that describes part of the screen"],
        ["`<h1>Hello</h1>`", "JSX: markup written inside JavaScript"],
        ["`createRoot(...)`", "Chooses the element on the page that React will control"],
        ["`.render(<App />)`", "Shows the `App` component inside that element"],
      ],
    },

    { heading: "When to use React" },
    {
      list: [
        "When a page has many parts that change, such as a chat, a shop or a dashboard.",
        "When the same piece of screen is needed in many places.",
        "When the app is big and you want to split the work into small files.",
        "A simple page with almost no interaction does not need React. HTML and CSS are enough.",
      ],
    },

    { heading: "Examples" },
    "A component returns what should appear. This one shows a large heading that says `Hello, React!`.",
    {
      code: `function App() {
  return <h1>Hello, React!</h1>;
}`,
    },
    "Curly braces put a JavaScript value into the markup. This shows the sentence `You have 3 new messages.`",
    {
      code: `function App() {
  const count = 3;
  return <p>You have {count} new messages.</p>;
}`,
    },
    "A component can be used many times. This shows two buttons, and both say `Like`.",
    {
      code: `function LikeButton() {
  return <button>Like</button>;
}

function App() {
  return (
    <div>
      <LikeButton />
      <LikeButton />
    </div>
  );
}`,
    },

    { heading: "Words you will meet" },
    {
      table: [
        ["Word", "Meaning"],
        ["Component", "A function that returns a piece of the screen"],
        ["JSX", "The HTML-like syntax used inside components"],
        ["Props", "The values a parent component passes to a child"],
        ["State", "Data a component remembers and can change"],
        ["Render", "React calling your component to find out what to show"],
        ["Hook", "A function whose name starts with `use`, such as `useState`"],
      ],
    },

    { heading: "Starting a real project" },
    "On this site you only need the editor below. On your own computer, install Node.js first. Then pick one of these ways to start.",
    {
      list: [
        "`npm create vite@latest` makes a small React app. Choose React when it asks.",
        "A framework such as Next.js adds pages, a server and more on top of React.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Starting a component name with a small letter. React then treats it as an HTML tag.",
        "Changing the page with `document.querySelector`. Let React make the changes from your data.",
        "Copying old code that uses `ReactDOM.render`. React 19 removed it. Use `createRoot`.",
      ],
    },
    { note: "Press Run after you change the code. Break things on purpose and read the error messages. It is a good way to learn." },
  ],
  code: `import { createRoot } from "react-dom/client";

function Greeting() {
  const name = "Muhammad Abdullah";
  const topics = 3;

  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>You will learn {topics} things today.</p>
    </div>
  );
}

function App() {
  console.log("App is rendering");
  return (
    <main>
      <Greeting />
      <button>Start learning</button>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What is React?", ["A database", "A JavaScript library for building user interfaces", "A new programming language"], 1, "React is a library written for JavaScript. It builds what people see on screen."),
    ask("What is a component?", ["A function that returns a piece of the screen", "A CSS file", "A server"], 0, "Components are the building blocks of a React app."),
    ask("Which function shows your app on the page in React 19?", ["`ReactDOM.render`", "`document.write`", "`createRoot(...).render(...)`"], 2, "`createRoot` picks the element, and `render` shows the component in it."),
    ask("The data changes. Who updates the page?", ["React updates it from your components", "You must edit each element by hand", "The user must reload the page"], 0, "You describe the screen, and React makes the changes."),
  ],
};

export default lesson;
