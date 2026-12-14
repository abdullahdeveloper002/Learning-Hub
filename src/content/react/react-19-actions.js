import { ask } from "@/content/ask";

const lesson = {
  id: "react-19-actions",
  title: "Actions and new hooks in React 19",
  minutes: 14,
  body: [
    { definition: "An action is a function that handles a change, such as sending a form. React 19 can run actions for you and track whether they are pending, failed or done." },
    "Before React 19, a form needed state for the text, state for loading, state for errors, and a handler that joined them. Now you can give a function to the form's `action` prop. React calls it with the form data, and new hooks give you the state around it.",

    {
      flow: [
        ["Form", "<form action={save}>"],
        ["Action", "async function save(data)"],
        ["State", "pending, result, error"],
        ["Screen", "renders again"]
      ],
      via: ["submit calls", "while it runs", "updates"],
      caption: "You write the action. React tracks the state around it."
    },

    {
      steps: {
        lanes: ["Form", "Screen", "Server"],
        frames: [
          { lanes: [["Like button"], ["Likes: 5"], []], note: "A like button in a form. The screen shows Likes: 5." },
          { lanes: [["submit"], ["Likes: 5"], []], mark: ["submit"], note: "The user submits the form. React calls your action function." },
          { lanes: [["submit"], ["Likes: 6"], ["saving..."]], mark: ["Likes: 6"], note: "useOptimistic shows the expected result at once, Likes: 6, while the server saves." },
          { lanes: [[], ["Likes: 6"], ["saved"]], mark: ["saved"], note: "The server answers: saved." },
          { lanes: [["Like button"], ["Likes: 6"], []], mark: ["Likes: 6"], note: "The real state now says 6, the same as the guess. If the save had failed, React would show 5 again." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "const [state, formAction, isPending] = useActionState(action, initialState);\n\nasync function action(previousState, formData) {\n  return nextState;\n}\n\n<form action={formAction}>...</form>\n\nconst [shown, addOptimistic] = useOptimistic(realValue, (current, change) => next);\n\nconst value = use(promise);" },
    {
      table: [
        ["Part", "What it means"],
        ["`action` prop", "A function on a `form`. React runs it on submit and gives it a `FormData` object"],
        ["`useActionState`", "Runs an action and keeps its latest result in `state`. `isPending` is `true` while it runs"],
        ["`useFormStatus`", "Used in a child of a form. Tells that child if the form is sending"],
        ["`useOptimistic`", "Shows the expected result at once, before the server has answered"],
        ["`use`", "Reads a promise or a context. If the promise is not ready, it waits with `Suspense`"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "Use `action` and `useActionState` for forms that send data, such as sign up or comments.",
        "Use `useFormStatus` for a submit button that disables itself while sending.",
        "Use `useOptimistic` when the answer is almost always success, such as a like button.",
        "Use `use` to read a promise that was made outside the component, such as data passed in from a parent.",
      ],
    },

    { heading: "Examples" },
    "This shows a form that waits one second, then says hello. React fills `formData` and also clears the form for you. The button is disabled while it sends.",
    {
      code: `import { useActionState } from "react";

async function greet(previous, formData) {
  await new Promise((done) => setTimeout(done, 1000));
  return "Hello, " + formData.get("name") + "!";
}

function App() {
  const [message, formAction, isPending] = useActionState(greet, "Nobody yet");

  return (
    <form action={formAction}>
      <input name="name" placeholder="Your name" />{" "}
      <button disabled={isPending}>{isPending ? "Sending..." : "Say hello"}</button>
      <p>{message}</p>
    </form>
  );
}`,
    },
    "`useOptimistic` adds the new item to the screen at once. If the server fails, React goes back to the real list. This shows each comment right after you press the button, with a note that it is still saving.",
    {
      code: `import { useOptimistic, useState } from "react";

function App() {
  const [comments, setComments] = useState(["First!"]);
  const [shown, addOptimistic] = useOptimistic(comments, (list, text) => [
    ...list,
    text + " (saving...)",
  ]);

  async function send(formData) {
    const text = formData.get("text");
    addOptimistic(text);
    await new Promise((done) => setTimeout(done, 1500));
    setComments((list) => [...list, text]);
  }

  return (
    <form action={send}>
      <input name="text" placeholder="Write a comment" /> <button>Send</button>
      <ul>
        {shown.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </form>
  );
}`,
    },

    { heading: "Reading a promise with use" },
    "`use` reads the value of a promise. Unlike other hooks, you can call it inside an `if` or a loop. The promise must be created outside the render, for example in a parent or at the top of the file. A promise created inside the component is new on every render, and React would wait forever.",
    {
      compare: [
        {
          title: "Wrong",
          tone: "bad",
          lines: ["Component calls `use(fetch(...))`.", "Each render makes a new promise.", "The page loops and never settles."]
        },
        {
          title: "Right",
          tone: "good",
          lines: ["The parent makes the promise once.", "It passes the promise as a prop.", "`use(promise)` reads it, with `Suspense` above."]
        }
      ],
      caption: "Create the promise once, outside the component that reads it."
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling `useFormStatus` in the same component that renders the `form`. It must be inside a child component.",
        "Calling `addOptimistic` outside an action or a transition.",
        "Making a new promise inside the component and passing it to `use`.",
        "Forgetting that React 19 resets uncontrolled form fields after an action. Return the old values in your state if you want to keep them.",
      ],
    },
    { note: "Server Actions, used with a framework such as Next.js, take the same idea further: the action function runs on the server. The form code looks the same." },
  ],
  code: `import { Suspense, use, useActionState, useOptimistic, useState } from "react";
import { useFormStatus } from "react-dom";
import { createRoot } from "react-dom/client";

// A promise made once, outside any component.
const welcome = new Promise((done) => setTimeout(() => done("Welcome back!"), 800));

function Welcome({ promise }) {
  const text = use(promise);
  return <h3>{text}</h3>;
}

function SubmitButton() {
  // useFormStatus must be in a child of the form.
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Saving..." : "Save"}</button>;
}

async function saveName(previous, formData) {
  await new Promise((done) => setTimeout(done, 1000));
  const name = formData.get("name").trim();
  if (!name) return { ok: false, text: "Please type a name." };
  return { ok: true, text: "Saved " + name };
}

function App() {
  const [result, formAction] = useActionState(saveName, { ok: true, text: "" });
  const [likes, setLikes] = useState(0);
  const [shownLikes, addLike] = useOptimistic(likes, (current) => current + 1);

  async function like() {
    addLike();
    await new Promise((done) => setTimeout(done, 1000));
    setLikes((n) => n + 1);
  }

  return (
    <>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Welcome promise={welcome} />
      </Suspense>

      <form action={formAction}>
        <input name="name" placeholder="Your name" /> <SubmitButton />
        <p style={{ color: result.ok ? "green" : "crimson" }}>{result.text}</p>
      </form>

      <form action={like}>
        <button>Like ({shownLikes})</button>
      </form>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does React pass to a function given to a form's `action`?", ["The form data", "Nothing", "The page address"], 0, "You read values with `formData.get(\"name\")`."),
    ask("What does `useActionState` give you besides the state?", ["A function to use as the form action, and a pending flag", "A router", "A timer"], 0, "It returns `[state, formAction, isPending]`."),
    ask("What does `useOptimistic` do?", ["Shows the expected result before the server answers", "Makes the server faster", "Deletes old state"], 0, "If the work fails, React goes back to the real value."),
    ask("Where must the promise for `use` come from?", ["Created outside the component, for example by a parent", "Created again on every render", "A text input"], 0, "A new promise on each render would make React wait forever."),
  ],
};

export default lesson;
