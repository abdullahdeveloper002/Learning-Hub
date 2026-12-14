import { ask } from "@/content/ask";

const lesson = {
  id: "error-boundaries",
  title: "Error boundaries",
  minutes: 8,
  body: [
    { definition: "An error boundary is a component that catches errors thrown while its children render, and shows a backup screen in their place." },
    "Without a boundary, one error during rendering removes your whole app from the screen. React has no hook for this job, so an error boundary is still written as a class. This is the one class you are likely to need. Write it once and reuse it.",

    {
      tree: [
        "App",
        [
          "ErrorBoundary",
          ["Profile", "Avatar"]
        ],
        "Footer"
      ],
      mark: ["ErrorBoundary"],
      caption: "An error in `Avatar` is caught by `ErrorBoundary`. `App` and `Footer` stay on the screen."
    },

    {
      steps: {
        lanes: ["Avatar", "ErrorBoundary", "Screen"],
        frames: [
          { lanes: [["renders"], ["watching"], ["Profile"]], note: "Avatar renders inside an ErrorBoundary. Everything works." },
          { lanes: [["error"], ["watching"], ["Profile"]], mark: ["error"], note: "While rendering, Avatar throws an error." },
          { lanes: [[], ["error"], ["Profile"]], mark: ["error"], note: "React looks up the tree for the nearest error boundary. This one catches the error." },
          { lanes: [[], ["error"], ["Fallback"]], mark: ["Fallback"], note: "The boundary shows its backup screen in place of its children. App and Footer stay on the screen." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "class ErrorBoundary extends Component {\n  state = { hasError: false };\n\n  static getDerivedStateFromError() {\n    return { hasError: true };\n  }\n\n  componentDidCatch(error, info) {\n    console.log(error.message);\n  }\n\n  render() {\n    if (this.state.hasError) return this.props.fallback;\n    return this.props.children;\n  }\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`extends Component`", "Makes a class component. `Component` comes from `react`"],
        ["`state`", "Remembers whether an error happened"],
        ["`getDerivedStateFromError`", "Changes the state when a child throws"],
        ["`componentDidCatch`", "Optional. A place to record the error"],
        ["`render`", "Shows the backup or the normal children"],
        ["`this.props.fallback`", "The backup screen you pass in"],
      ],
    },

    { heading: "When to use an error boundary" },
    {
      list: [
        "Around the whole app, so users never see an empty page.",
        "Around separate parts, such as a sidebar or a chart, so one failure does not hide the rest.",
        "Not for expected problems, such as a wrong password. Show those with normal state.",
      ],
    },

    { heading: "Examples" },
    "Wrap the risky part. This shows a title, and under it `The chart could not be shown.`",
    {
      code: `function BrokenChart() {
  throw new Error("No data");
}

function App() {
  return (
    <>
      <h1>Report</h1>
      <ErrorBoundary fallback={<p>The chart could not be shown.</p>}>
        <BrokenChart />
      </ErrorBoundary>
    </>
  );
}`,
    },
    "Errors in event handlers are not caught by a boundary. Use `try` and `catch` there. This shows a button, and a click shows a message under it.",
    {
      code: `import { useState } from "react";

function SaveButton() {
  const [message, setMessage] = useState("");

  function handleClick() {
    try {
      JSON.parse("not valid");
    } catch (error) {
      setMessage("Could not save.");
    }
  }

  return (
    <>
      <button onClick={handleClick}>Save</button>
      <p>{message}</p>
    </>
  );
}`,
    },

    { heading: "What gets caught" },
    {
      table: [
        ["Error happens in", "Caught by a boundary?"],
        ["Rendering a child component", "Yes"],
        ["An effect of a child", "Yes"],
        ["An event handler", "No"],
        ["A `setTimeout` or promise callback", "No"],
        ["The boundary itself", "No. A boundary higher up must catch it"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Putting the boundary inside the component that throws. It must be above it.",
        "Expecting it to catch errors from a click or a request.",
        "Showing the raw error message to users. Give them a friendly message and a way to try again.",
        "Having only one boundary, so a small failure hides the whole app.",
      ],
    },
    { note: "In real projects, the package `react-error-boundary` gives you a ready-made boundary, so you do not need to write the class." },
  ],
  code: `import { Component, useState } from "react";
import { createRoot } from "react-dom/client";

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.log("Caught: " + error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <p>
          Something went wrong.{" "}
          <button onClick={() => this.setState({ hasError: false })}>Try again</button>
        </p>
      );
    }
    return this.props.children;
  }
}

function Widget({ name }) {
  const [broken, setBroken] = useState(false);

  if (broken) {
    throw new Error(name + " failed to render");
  }
  return (
    <p>
      {name} works. <button onClick={() => setBroken(true)}>Break it</button>
    </p>
  );
}

function App() {
  return (
    <>
      <ErrorBoundary>
        <Widget name="Weather" />
      </ErrorBoundary>
      <ErrorBoundary>
        <Widget name="News" />
      </ErrorBoundary>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does an error boundary show after a child fails to render?", ["A blank page", "A backup screen you choose", "The broken component"], 1, "The backup is often called the fallback."),
    ask("How is an error boundary written?", ["As a class component", "With a `useError` hook", "With CSS"], 0, "React has no hook for it."),
    ask("Which error is not caught by a boundary?", ["One thrown while a child renders", "One thrown in a child's effect", "One thrown in a click handler"], 2, "Use `try` and `catch` in handlers."),
    ask("Why use several boundaries?", ["To make the app faster", "So a failure in one part leaves the others working", "Because React requires one per component"], 1, "Only the part inside the boundary is replaced."),
  ],
};

export default lesson;
