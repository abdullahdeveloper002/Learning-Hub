"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import CodeEditor from "@/modules/learn/components/CodeEditor";
import CourseIcon from "@/modules/learn/components/CourseIcon";
import { PlaygroundSkeleton } from "@/modules/learn/components/Skeletons";
import Dropdown from "@/shared/components/ui/dropdown";
import SegmentedControl from "@/shared/components/ui/segmented";
import { useInBrowser } from "@/shared/hooks/useInBrowser";
import { readStored, writeStored } from "@/shared/lib/storage";

// The value is the kind of code, as in CodeEditor.
const LANGUAGES = [
  { value: "web", label: "HTML", icon: <CourseIcon id="html" /> },
  { value: "css", label: "CSS", icon: <CourseIcon id="css" /> },
  { value: "js", label: "JavaScript", icon: <CourseIcon id="javascript" /> },
  { value: "py", label: "Python", icon: <CourseIcon id="python" /> },
  { value: "sql", label: "SQL", icon: <CourseIcon id="sql" /> },
  { value: "react", label: "React", icon: <CourseIcon id="react" /> },
];

// index.html, style.css and script.js are the files of one page: the HTML links to the others.
const STARTERS = {
  web: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My page</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>My page</h1>
    <p>Change this text, then press Run.</p>

    <div class="card">
      <h2>A card</h2>
      <p>Its colors come from style.css. Its button works because of script.js.</p>
      <button id="like">Likes: 0</button>
    </div>

    <script src="script.js"></script>
  </body>
</html>`,
  css: `/* index.html links to this file:
   <link rel="stylesheet" href="style.css"> */
body {
  margin: 24px;
  font-family: Poppins, sans-serif;
  color: #161b18;
}

h1 {
  color: #2f6b4f;
}

.card {
  max-width: 360px;
  padding: 16px;
  border: 1px solid #ccd5cf;
  border-radius: 12px;
}

button {
  padding: 8px 14px;
  border: 0;
  border-radius: 8px;
  background: #2f6b4f;
  color: white;
}`,
  js: `// index.html links to this file:
// <script src="script.js"></script>
const button = document.querySelector("#like");
let likes = 0;

button.addEventListener("click", () => {
  likes = likes + 1;
  button.textContent = "Likes: " + likes;
  console.log("The button was clicked");
});

console.log("script.js is running");`,
  py: `names = ["Muhammad Abdullah", "Grace", "Linus"]

for name in names:
    print(f"Hello, {name}!")`,
  sql: `-- Practice tables: students, courses, enrollments
SELECT name, city, age
FROM students
ORDER BY name;`,
  react: `import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Your React app</h1>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
};

// An empty page to experiment in, filling the window under the header. What you
// type is kept in this browser.
export default function PlaygroundView() {
  const t = useTranslations("playground");
  const [mode, setMode] = useState("web");
  // The saved draft is only known in the browser.
  const inBrowser = useInBrowser();
  if (!inBrowser) return <PlaygroundSkeleton />;

  const picker = { label: t("language"), options: LANGUAGES, value: mode, onChange: setMode };

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] min-h-[20rem] flex-col">
      <h1 className="sr-only">{t("title")}</h1>
      <Editor
        key={mode}
        mode={mode}
        toolbar={
          <>
            {/* All the languages side by side when they fit, a menu when they don't. */}
            <SegmentedControl {...picker} className="@max-3xl:hidden" />
            <div className="@3xl:hidden">
              <Dropdown {...picker} />
            </div>
          </>
        }
      />
    </div>
  );
}

// Where each language's code is saved. HTML is under "html": "web" held only a
// piece of a page, from before index.html was a whole one.
const draftKey = (mode) => `learn-playground:${mode === "web" ? "html" : mode}`;
const readCode = (mode) => readStored(draftKey(mode)) ?? STARTERS[mode];
const PAGE_FILES = ["web", "css", "js"];

function Editor({ mode, toolbar }) {
  const [startCode] = useState(() => readCode(mode));
  const [linked] = useState(() => (PAGE_FILES.includes(mode) ? Object.fromEntries(PAGE_FILES.map((file) => [file, readCode(file)])) : undefined));

  return (
    <CodeEditor
      fill
      split
      toolbar={toolbar}
      kind={mode}
      initialCode={STARTERS[mode]}
      startCode={startCode}
      linked={linked}
      onChange={(code) => writeStored(draftKey(mode), code)}
    />
  );
}
