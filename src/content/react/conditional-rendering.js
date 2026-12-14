import { ask } from "@/content/ask";

const lesson = {
  id: "conditional-rendering",
  title: "Conditional rendering",
  minutes: 7,
  body: [
    { definition: "Conditional rendering means showing different things on the screen depending on a condition." },
    "React has no special syntax for this. You use normal JavaScript: `if`, the `? :` operator and the `&&` operator.",

    {
      compare: [
        {
          title: "if",
          lines: ["Picks one of two returns.", "Used before the JSX.", "Good when the whole screen changes."]
        },
        {
          title: "? :",
          lines: ["Picks one of two values.", "Used inside the JSX.", "Good for a small A or B choice."]
        },
        {
          title: "&&",
          lines: ["Shows a part or nothing.", "Used inside the JSX.", "Good for an optional piece."]
        }
      ],
      caption: "Three ways to decide what to show. All are plain JavaScript."
    },

    {
      steps: {
        lanes: ["State", "Screen"],
        frames: [
          { lanes: [["loggedIn = false"], ["Log in button"]], note: "loggedIn is false, so the component returns a Log in button." },
          { lanes: [["loggedIn = false"], ["Log in button"]], mark: ["Log in button"], note: "The user clicks the button. The handler calls setLoggedIn(true)." },
          { lanes: [["loggedIn = true"], ["Log in button"]], mark: ["loggedIn = true"], note: "The state is now true. React renders the component again." },
          { lanes: [["loggedIn = true"], ["Welcome back"]], mark: ["Welcome back"], note: "This time the condition picks the other branch. The screen shows Welcome back." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "if (condition) {\n  return <A />;\n}\nreturn <B />;\n\n{condition ? <A /> : <B />}\n\n{condition && <A />}" },
    {
      table: [
        ["Part", "What it means"],
        ["`if (...) return`", "Chooses what the whole component shows"],
        ["`condition ? <A /> : <B />`", "Shows `A` when true, otherwise `B`"],
        ["`condition && <A />`", "Shows `A` when true, otherwise nothing"],
        ["`{ }`", "Needed to use these inside markup"],
      ],
    },

    { heading: "When to use each one" },
    {
      list: [
        "Use `if` when the whole screen of a component changes, such as a loading message.",
        "Use `? :` to pick one of two small pieces.",
        "Use `&&` to show something or nothing, such as a badge.",
        "Use a variable and `if` lines when there are three or more choices.",
      ],
    },

    { heading: "Examples" },
    "An early `return` picks the whole result. This shows `Please sign in.` because `user` is `null`.",
    {
      code: `function Dashboard({ user }) {
  if (!user) {
    return <p>Please sign in.</p>;
  }
  return <h1>Welcome back, {user}</h1>;
}

function App() {
  return <Dashboard user={null} />;
}`,
    },
    "The `? :` operator picks between two texts. This shows `Milk (done)` with a line through the word `Milk`.",
    {
      code: `function Task({ title, done }) {
  return (
    <p>
      {done ? <s>{title}</s> : title} {done ? "(done)" : "(to do)"}
    </p>
  );
}

function App() {
  return <Task title="Milk" done={true} />;
}`,
    },
    "`&&` adds a part only when needed. This shows the heading `Inbox` and then `You have 2 unread messages.`",
    {
      code: `function App() {
  const unread = 2;
  return (
    <>
      <h2>Inbox</h2>
      {unread > 0 && <p>You have {unread} unread messages.</p>}
    </>
  );
}`,
    },

    { heading: "Choosing a method" },
    {
      table: [
        ["You want", "Use"],
        ["A different result for the whole component", "`if` with `return`"],
        ["This or that", "`condition ? this : that`"],
        ["This or nothing", "`condition && this`"],
        ["Nothing at all", "`return null`"],
        ["Many choices", "A variable set with `if`, or an object that maps names to elements"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `{count && <p />}`. When `count` is `0`, a `0` appears on the page. Write `count > 0 &&`.",
        "Writing `if` inside the braces of JSX. Move the `if` above the `return`.",
        "Putting one `? :` inside another. It is hard to read. Use `if` lines.",
        "Calling a hook, such as `useState`, after an early `return`. Hooks must come first.",
      ],
    },
    { note: "Make the left side of `&&` a real true or false value. A comparison such as `items.length > 0` is safe." },
  ],
  code: `import { createRoot } from "react-dom/client";

function Status({ score }) {
  let message;
  if (score >= 80) {
    message = "Great work";
  } else if (score >= 50) {
    message = "You passed";
  } else {
    message = "Try again";
  }

  return (
    <li>
      {score}: {message} {score === 100 && <strong>Perfect!</strong>}
    </li>
  );
}

function App() {
  const online = true;
  const warnings = 0;

  return (
    <>
      <p style={{ color: online ? "#2f7d5b" : "gray" }}>{online ? "Online" : "Offline"}</p>
      {warnings > 0 && <p>You have {warnings} warnings.</p>}
      <ul>
        <Status score={100} />
        <Status score={62} />
        <Status score={30} />
      </ul>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does `{isOpen && <Menu />}` show when `isOpen` is `false`?", ["The word false", "Nothing", "The menu"], 1, "React shows nothing for `false`."),
    ask("What appears for `{0 && <p>Hi</p>}`?", ["`0`", "`Hi`", "Nothing"], 0, "`&&` gives back `0`, and React shows numbers."),
    ask("Which picks between two elements inside JSX?", ["`if else`", "`switch`", "`condition ? <A /> : <B />`"], 2, "Only expressions can be used inside braces."),
    ask("What does a component show when it returns `null`?", ["The word null", "An error", "Nothing"], 2, "`null` means show nothing."),
  ],
};

export default lesson;
