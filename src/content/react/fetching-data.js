import { ask } from "@/content/ask";

const lesson = {
  id: "fetching-data",
  title: "Fetching data",
  minutes: 10,
  body: [
    { definition: "Fetching data means asking a server for information and showing it when it arrives." },
    "The answer takes time, so a component needs to handle three situations: still loading, failed, and ready. State holds the result, and an effect starts the request.",

    {
      sequence: {
        actors: ["Component", "Server"],
        steps: [
          ["Component", "Component", "render: Loading..."],
          ["Component", "Server", "effect asks for data"],
          ["Server", "Component", "the answer", "reply"],
          ["Component", "Component", "setData(result)"],
          ["Component", "Component", "render: show the data"]
        ]
      },
      caption: "The screen first shows loading. The data arrives later and sets state."
    },

    {
      steps: {
        lanes: ["State", "Screen", "Server"],
        frames: [
          { lanes: [["loading"], ["Loading..."], []], mark: ["Loading..."], note: "The first render shows Loading... because there is no data yet." },
          { lanes: [["loading"], ["Loading..."], ["request"]], mark: ["request"], note: "An effect runs after the render and sends a request to the server." },
          { lanes: [["loading"], ["Loading..."], ["answer"]], mark: ["answer"], note: "Some time later the server answers. The page stayed usable while it waited." },
          { lanes: [["data"], ["Loading..."], []], mark: ["data"], note: "The effect calls setData with the answer. The data is now in state." },
          { lanes: [["data"], ["User list"], []], mark: ["User list"], note: "React renders again. The screen shows the list instead of Loading..." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "useEffect(() => {\n  let ignore = false;\n\n  loadSomething().then((result) => {\n    if (!ignore) setData(result);\n  });\n\n  return () => {\n    ignore = true;\n  };\n}, []);" },
    {
      table: [
        ["Part", "What it means"],
        ["`loadSomething()`", "A function that returns a promise"],
        ["`.then(...)`", "Runs when the data arrives"],
        ["`ignore`", "Marks an old request, so its late answer is not used"],
        ["`setData`", "Saves the data, which shows it on screen"],
        ["`[]`", "Values that, when changed, need a new request"],
      ],
    },

    { heading: "When to fetch in an effect" },
    {
      list: [
        "When a component needs data as soon as it appears, in a small app.",
        "When the data depends on a value, such as the id of the chosen item.",
        "To send data after a button click, use the event handler instead.",
        "In bigger apps, a framework or a library such as TanStack Query handles caching and errors for you.",
      ],
    },

    { heading: "Examples" },
    "The browser's `fetch` asks a server. This shows `Loading...`, and then a list of names, or an error message. The address is only an example.",
    {
      code: `import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const response = await fetch("https://example.com/api/users");
        if (!response.ok) throw new Error("Request failed: " + response.status);
        const data = await response.json();
        if (!ignore) setUsers(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      }
    }
    load();

    return () => {
      ignore = true;
    };
  }, []);

  if (error) return <p>{error}</p>;
  if (!users) return <p>Loading...</p>;
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`,
    },
    "The preview has no server of its own, so a timer can stand in for one. This shows `Loading...` and one second later `Fresh bread is ready`.",
    {
      code: `import { useEffect, useState } from "react";

function fakeRequest() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Fresh bread is ready"), 1000);
  });
}

function News() {
  const [news, setNews] = useState("");

  useEffect(() => {
    let ignore = false;
    fakeRequest().then((text) => {
      if (!ignore) setNews(text);
    });
    return () => {
      ignore = true;
    };
  }, []);

  return <p>{news || "Loading..."}</p>;
}`,
    },

    { heading: "Parts of a request" },
    {
      table: [
        ["Write this", "What it does"],
        ["`await fetch(url)`", "Sends the request and waits for the answer"],
        ["`response.ok`", "`true` for a status from 200 to 299"],
        ["`response.status`", "The status number, such as `404`"],
        ["`await response.json()`", "Reads the body as JSON"],
        ["`catch`", "Handles a network problem or an error you threw"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Calling `fetch` directly in the component body. It runs again on every render.",
        "Forgetting `response.ok`. `fetch` does not fail on a `404` by itself.",
        "Using the data before it arrives. Handle the loading case first.",
        "Ignoring old requests. A slow, old answer can replace a newer one.",
        "Putting secret keys in React code. Everyone can read code that runs in the browser.",
      ],
    },
    { note: "Press the buttons in the playground quickly. Each answer shows under the right button, because old answers are ignored." },
  ],
  code: `import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

const courses = { 1: "HTML, 12 lessons", 2: "CSS, 15 lessons", 3: "React, 23 lessons" };

// Stands in for a server: answers after a short wait.
function fetchCourse(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (courses[id]) resolve(courses[id]);
      else reject(new Error("Course " + id + " not found"));
    }, 800);
  });
}

function Course({ id }) {
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    console.log("Asking for course " + id);

    fetchCourse(id)
      .then((result) => {
        if (!ignore) setCourse(result);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (error) return <p style={{ color: "#a31616" }}>{error}</p>;
  if (!course) return <p>Loading...</p>;
  return <h3>{course}</h3>;
}

function App() {
  const [id, setId] = useState(1);

  return (
    <>
      {[1, 2, 3, 4].map((n) => (
        <button key={n} onClick={() => setId(n)} style={{ marginRight: 6 }}>
          Course {n}
        </button>
      ))}
      {/* A new key gives a fresh Course, so it starts as loading again. */}
      <Course key={id} id={id} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("Which three situations should a data component handle?", ["Start, middle and end", "Loading, error and ready", "Open, closed and hidden"], 1, "The user should always know what is happening."),
    ask("Does `fetch` throw an error for a `404` answer?", ["No, you must check `response.ok`", "Yes, always", "Only in React"], 0, "`fetch` fails by itself only when the request cannot be completed, such as with no network."),
    ask("What is the `ignore` variable for?", ["To skip loading", "To hide errors", "To stop an old answer from being used"], 2, "The cleanup sets it, so a late answer is thrown away."),
    ask("Why not call `fetch` straight in the component body?", ["React does not allow promises", "It would run on every render", "It only works in classes"], 1, "Rendering can happen many times."),
  ],
};

export default lesson;
