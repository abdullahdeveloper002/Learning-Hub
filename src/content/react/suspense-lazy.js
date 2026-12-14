import { ask } from "@/content/ask";

const lesson = {
  id: "suspense-lazy",
  title: "Suspense and lazy loading",
  minutes: 10,
  body: [
    { definition: "`Suspense` shows a fallback while part of the page is not ready. `lazy` loads a component only when it is first needed." },
    "A big app ships a lot of JavaScript. If every page is in one file, people wait for code they may never use. With code splitting, each part is a separate file. The browser downloads a part only when it is shown. `lazy` does the splitting. `Suspense` fills the gap while the file arrives.",

    {
      sequence: {
        actors: ["Browser", "React", "Server"],
        steps: [
          ["Browser", "React", "opens the page"],
          ["React", "React", "shows the Suspense fallback"],
          ["React", "Server", "asks for the Chart file"],
          ["Server", "React", "sends the file", "reply"],
          ["React", "Browser", "shows the real Chart"]
        ]
      },
      caption: "The fallback stands in until the file has arrived."
    },

    {
      steps: {
        lanes: ["Browser", "Server", "Screen"],
        frames: [
          { lanes: [["open page"], [], ["Loading..."]], mark: ["Loading..."], note: "The page opens. The Chart code has not been downloaded yet, so Suspense shows its fallback: Loading..." },
          { lanes: [["need Chart"], [], ["Loading..."]], mark: ["need Chart"], note: "React needs the Chart component for the first time and asks for its file." },
          { lanes: [[], ["Chart file"], ["Loading..."]], mark: ["Chart file"], note: "The server sends the Chart file. It is a separate small file, not part of the main code." },
          { lanes: [["Chart code"], [], ["Loading..."]], mark: ["Chart code"], note: "The browser has the code now." },
          { lanes: [["Chart code"], [], ["Chart"]], mark: ["Chart"], note: "The fallback is replaced by the real Chart." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "import { lazy, Suspense } from \"react\";\n\nconst Chart = lazy(() => import(\"./Chart\"));\n\n<Suspense fallback={<p>Loading...</p>}>\n  <Chart />\n</Suspense>" },
    {
      table: [
        ["Part", "What it means"],
        ["`lazy(fn)`", "Makes a component that loads when it is first rendered"],
        ["`import(\"./Chart\")`", "Loads a file later and returns a promise. The file must have a default export"],
        ["`Suspense`", "Shows `fallback` while any child inside is still loading"],
        ["`fallback`", "What to show meanwhile, such as a message or a spinner"],
      ],
    },

    { heading: "When to use them" },
    {
      list: [
        "For whole pages, so each route loads its own code.",
        "For heavy parts that are not always visible, such as a chart, an editor, or a dialog.",
        "Not for tiny components. The extra request costs more than it saves.",
        "Place `Suspense` where a loading message makes sense, not around the whole app.",
      ],
    },

    { heading: "Examples" },
    "The playground has no extra files, so this example fakes a slow download with a timer. In a real project you write `import(\"./Chart\")`. The page shows `Loading...` for about a second, then the chart.",
    {
      code: `import { lazy, Suspense, useState } from "react";

function Chart() {
  return <p>Here is the big chart.</p>;
}

// A pretend download that takes one second.
const LazyChart = lazy(
  () => new Promise((done) => setTimeout(() => done({ default: Chart }), 1000))
);

function App() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => setShow(true)}>Show chart</button>
      {show && (
        <Suspense fallback={<p>Loading...</p>}>
          <LazyChart />
        </Suspense>
      )}
    </>
  );
}`,
    },
    "One `Suspense` can wait for several children. It shows its fallback until all of them are ready. A second `Suspense` inside lets the inner part load on its own.",
    {
      code: `import { Suspense } from "react";

<Suspense fallback={<p>Loading the page...</p>}>
  <Header />
  <Suspense fallback={<p>Loading comments...</p>}>
    <Comments />
  </Suspense>
</Suspense>`,
    },

    { heading: "Suspense for data" },
    "`Suspense` is not only for code. A framework or a library can also make a component wait for data, and `Suspense` shows the same fallback. React 19 adds the `use` hook for this, which you will meet in the lesson about actions.",
    {
      cells: ["Page", "Suspense", "Chart"],
      mark: [1],
      labels: { 1: "shows fallback" },
      caption: "The nearest Suspense above a waiting component shows its fallback."
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting the `Suspense`. A lazy component with no `Suspense` above it throws an error.",
        "Using a named export. `lazy` needs the module to have a default export.",
        "Calling `lazy` inside a component. Always create it at the top of the file.",
        "Putting one `Suspense` around everything, so the whole page flashes the fallback.",
      ],
    },
    { note: "Add an error boundary above `Suspense`. If the file fails to load, for example on a bad network, the boundary shows a message instead of a blank page." },
  ],
  code: `import { lazy, Suspense, useState } from "react";
import { createRoot } from "react-dom/client";

function Settings() {
  return <p>Settings page: loaded when you first open it.</p>;
}

function Profile() {
  return <p>Profile page: loaded when you first open it.</p>;
}

// In a real project: lazy(() => import("./Settings"))
function slow(Component, ms) {
  console.log("Downloading...");
  return new Promise((done) => setTimeout(() => done({ default: Component }), ms));
}

const LazySettings = lazy(() => slow(Settings, 1000));
const LazyProfile = lazy(() => slow(Profile, 1500));

function App() {
  const [page, setPage] = useState("none");
  return (
    <>
      <button onClick={() => setPage("settings")}>Settings</button>{" "}
      <button onClick={() => setPage("profile")}>Profile</button>
      <Suspense fallback={<p>Loading page...</p>}>
        {page === "settings" && <LazySettings />}
        {page === "profile" && <LazyProfile />}
      </Suspense>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does `Suspense` show while a child is loading?", ["Its `fallback`", "An error", "Nothing"], 0, "The fallback can be a message or a spinner."),
    ask("What must a file have so `lazy` can load it?", ["A default export", "A `.lazy` name", "A class"], 0, "`lazy` reads the default export of the module."),
    ask("What is the main reason for lazy loading?", ["To make users download less code at first", "To change colours", "To remove state"], 0, "Code is fetched only when it is needed."),
    ask("Where should you create a `lazy` component?", ["Inside the component, on each render", "At the top level of the file", "Inside an event handler"], 1, "Creating it in a component makes React reload it each time."),
  ],
};

export default lesson;
