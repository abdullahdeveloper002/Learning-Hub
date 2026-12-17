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

const LANGUAGES = [
  { value: "html", label: "HTML", icon: <CourseIcon id="html" /> },
  { value: "css", label: "CSS", icon: <CourseIcon id="css" /> },
  { value: "js", label: "JavaScript", icon: <CourseIcon id="javascript" /> },
  { value: "py", label: "Python", icon: <CourseIcon id="python" /> },
  { value: "sql", label: "SQL", icon: <CourseIcon id="sql" /> },
  { value: "react", label: "React", icon: <CourseIcon id="react" /> },
];

// Every language stands alone. HTML and CSS are each a whole page, so a page can
// have its own <style> and <script>. JavaScript only prints, for solving problems.
const STARTERS = {
  html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My page</title>
  </head>
  <body>
    <h1>My page</h1>
    <p>Change this text, then press Run.</p>

    <h2>My list</h2>
    <ul>
      <li>First item</li>
      <li>Second item</li>
    </ul>
  </body>
</html>`,
  css: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My styled page</title>
    <style>
      h1 {
        color: #2f6b4f;
      }

      .card {
        max-width: 360px;
        padding: 16px;
        border: 1px solid #ccd5cf;
        border-radius: 12px;
      }
    </style>
  </head>
  <body>
    <h1>My styled page</h1>

    <div class="card">
      <h2>A card</h2>
      <p>Its border comes from the style tag.</p>
      <p style="color: #b3261e;">This line has inline CSS.</p>
    </div>
  </body>
</html>`,
  js: `// Solve a problem: write a function, then test it.
function sum(numbers) {
  let total = 0;
  for (const number of numbers) {
    total = total + number;
  }
  return total;
}

console.log(sum([1, 2, 3])); // 6
console.log(sum([10, -4])); // 6
console.log(sum([])); // 0`,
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
  const [mode, setMode] = useState("html");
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

const isPage = (mode) => mode === "html" || mode === "css";
// Where each language's code is saved. CSS is under "css-page": "css" held only
// the rules, from before it was a whole page.
const draftKey = (mode) => `learn-playground:${mode === "css" ? "css-page" : mode}`;

function readCode(mode) {
  const saved = readStored(draftKey(mode));
  if (saved !== null) return saved;
  const rules = mode === "css" && readStored("learn-playground:css");
  return rules ? STARTERS.css.replace(/<style>[\s\S]*<\/style>/, () => `<style>\n${rules}\n    </style>`) : STARTERS[mode];
}

function Editor({ mode, toolbar }) {
  const [startCode] = useState(() => readCode(mode));

  return (
    <CodeEditor
      fill
      split
      toolbar={toolbar}
      kind={isPage(mode) ? "web" : mode}
      wholePage={isPage(mode)}
      initialCode={STARTERS[mode]}
      startCode={startCode}
      onChange={(code) => writeStored(draftKey(mode), code)}
    />
  );
}
