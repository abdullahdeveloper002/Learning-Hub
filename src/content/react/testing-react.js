import { ask } from "@/content/ask";

const lesson = {
  id: "testing-react",
  title: "Testing React components",
  minutes: 12,
  body: [
    { definition: "A test is a small program that uses your code and checks the result. If your code stops working, the test fails and tells you." },
    "Without tests, you click through the app after every change to see if something broke. With tests, one command checks everything in seconds. For React, the usual tools are Vitest or Jest to run the tests, and React Testing Library to render components and use them like a person would.",

    {
      flow: [
        ["Arrange", "render the component"],
        ["Act", "click, type"],
        ["Assert", "check the screen"]
      ],
      via: ["then", "then"],
      caption: "Most tests have three steps: arrange, act and assert."
    },

    { heading: "What to test" },
    {
      compare: [
        {
          title: "Test what users see",
          tone: "good",
          lines: ["Click the button named `Add`.", "Check that `1 item` is on the screen.", "A rewrite inside does not break the test."]
        },
        {
          title: "Test the insides",
          tone: "bad",
          lines: ["Check the value of a state variable.", "Check which function was called.", "A harmless rewrite makes the test fail."]
        }
      ],
      caption: "Tests that look at the screen last longer than tests that look inside the code."
    },

    { heading: "Syntax" },
    { syntax: "import { render, screen } from \"@testing-library/react\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test, expect } from \"vitest\";\n\ntest(\"name of the test\", async () => {\n  render(<Counter />);\n  await userEvent.click(screen.getByRole(\"button\"));\n  expect(screen.getByText(\"1\")).toBeInTheDocument();\n});" },
    {
      table: [
        ["Part", "What it means"],
        ["`test(name, fn)`", "Defines one test. It fails if `fn` throws an error"],
        ["`render`", "Draws your component in a fake page"],
        ["`screen`", "Finds things on that page, like a user would look for them"],
        ["`getByRole`", "Finds an element by what it is, such as `button` or `heading`"],
        ["`userEvent`", "Clicks and types like a real person"],
        ["`expect(x).toBe(y)`", "Fails the test if `x` is not `y`"],
      ],
    },
    "To start, install the tools with a command like `npm install -D vitest @testing-library/react @testing-library/user-event jsdom`. Then run `npx vitest`.",

    { heading: "Examples" },
    "This is how a real test file looks for a counter component. You write it next to the component, in a file such as `Counter.test.jsx`.",
    {
      code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import Counter from "./Counter";

test("counts each click", async () => {
  render(<Counter />);

  const button = screen.getByRole("button", { name: /clicked/i });
  expect(button).toHaveTextContent("Clicked 0 times");

  await userEvent.click(button);
  await userEvent.click(button);

  expect(button).toHaveTextContent("Clicked 2 times");
});`,
    },
    "The playground cannot run Vitest, but the idea is plain code. This example makes a tiny `test` helper, draws a component in a hidden `div`, and checks the text. Press Run and read the results under the page.",
    {
      code: `import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

function Hello({ name }) {
  return <h1>Hello, {name}!</h1>;
}

const div = document.createElement("div");
flushSync(() => createRoot(div).render(<Hello name="Sam" />));

console.log(div.textContent === "Hello, Sam!" ? "PASS: says hello" : "FAIL: " + div.textContent);`,
    },

    { heading: "Kinds of tests" },
    {
      table: [
        ["Kind", "What it checks", "How many"],
        ["Unit", "One function or one component", "Many, they are quick"],
        ["Integration", "Several components working together", "A good number"],
        ["End to end", "The whole app in a real browser, with a tool such as Playwright", "A few, for the main paths"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Testing a library, not your code. React already works.",
        "Finding things by CSS class. Use roles and text, as a user would.",
        "Forgetting `await` before `userEvent`, so the check runs too early.",
        "Writing tests that depend on each other. Each test must work on its own.",
      ],
    },
    { note: "Start small. One test for the most important screen is better than no tests. Add one each time you fix a bug, so the bug cannot come back." },
  ],
  code: `import { useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}

// A tiny test runner, to show how tests work. Real projects use Vitest.
const results = [];
function test(name, fn) {
  try {
    fn();
    results.push("PASS  " + name);
  } catch (error) {
    results.push("FAIL  " + name + " (" + error.message + ")");
  }
}
function expectText(actual, wanted) {
  if (actual !== wanted) throw new Error('wanted "' + wanted + '" but got "' + actual + '"');
}

// Draw the component in a hidden box, like React Testing Library does.
function renderHidden(element) {
  const box = document.createElement("div");
  flushSync(() => createRoot(box).render(element));
  return box;
}

test("starts at zero", () => {
  const box = renderHidden(<Counter />);
  expectText(box.textContent, "Clicked 0 times");
});

test("counts a click", () => {
  const box = renderHidden(<Counter />);
  flushSync(() => box.querySelector("button").click());
  expectText(box.textContent, "Clicked 1 times");
});

test("this one fails on purpose", () => {
  const box = renderHidden(<Counter />);
  expectText(box.textContent, "Clicked 5 times");
});

createRoot(document.getElementById("root")).render(
  <pre>{results.join("\\n")}</pre>
);`,
  quiz: [
    ask("What are the three steps of most tests?", ["Arrange, act, assert", "Read, write, delete", "Start, stop, pause"], 0, "Set up, do something, then check the result."),
    ask("What should a good React test look at?", ["What the user sees and does", "The names of state variables", "The file size"], 0, "Such tests keep working when you rewrite the insides."),
    ask("What does a test do when a check fails?", ["The test fails and reports the problem", "It fixes the code", "It deletes the component"], 0, "That is how you find out something broke."),
    ask("Which tool draws a component and finds things by role?", ["React Testing Library", "CSS Grid", "Git"], 0, "`render` and `screen` are its main tools."),
  ],
};

export default lesson;
