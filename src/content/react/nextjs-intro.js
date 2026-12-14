import { ask } from "@/content/ask";

const lesson = {
  id: "nextjs-intro",
  title: "Next.js: React for a full website",
  minutes: 12,
  body: [
    { definition: "Next.js is a framework built on React. It adds routing, a server, data loading and a build system, so you can make a complete website." },
    "React only draws the screen. For a real site you also need pages, a way to load data, good loading speed and search engine support. You could add each piece yourself, or you can use a framework that gives them all in one. This site is built with Next.js.",

    {
      layers: ["Your pages and components", "Next.js: routing, data, server, build", "React", "The browser and the web"],
      caption: "Next.js sits on top of React and adds what a full site needs."
    },

    {
      steps: {
        lanes: ["Browser", "Next.js server", "Page"],
        frames: [
          { lanes: [["GET /about"], [], []], mark: ["GET /about"], note: "A visitor opens /about. The browser asks the Next.js server for that address." },
          { lanes: [[], ["app/about/page.js"], []], mark: ["app/about/page.js"], note: "Next.js finds the page from the folder name. You wrote no router code." },
          { lanes: [[], ["run on server"], []], mark: ["run on server"], note: "A server component runs on the server. It can read data directly." },
          { lanes: [[], [], ["HTML"]], mark: ["HTML"], note: "The result is plain HTML, ready to show. Search engines can read it." },
          { lanes: [["HTML shown"], [], []], mark: ["HTML shown"], note: "The browser shows the page quickly. Client components then wake up so buttons and forms work." },
        ],
      },
    },

    { heading: "Pages from folders" },
    "In the `app` folder, each folder is a part of the address, and a file named `page.js` is the page at that address. You do not write any router code.",
    {
      tree: ["app", "layout.js", "page.js", ["about", "page.js"], ["blog", "page.js", ["[slug]", "page.js"]]],
      caption: "Folders become addresses: `/`, `/about`, `/blog` and `/blog/anything`. A name in square brackets is a changing part."
    },
    {
      table: [
        ["File", "What it does"],
        ["`page.js`", "The page for that address"],
        ["`layout.js`", "A frame that wraps the pages inside it, such as a header and footer"],
        ["`loading.js`", "Shown while the page loads. It uses `Suspense` for you"],
        ["`error.js`", "Shown if something in that part throws an error"],
        ["`not-found.js`", "Shown when the address does not exist"],
      ],
    },

    { heading: "Server and client components" },
    "In the `app` folder, components are server components by default. They run on the server, and only their result goes to the browser. They can read a database or a file directly, and their code never reaches the user. When a component needs state, effects or click handlers, you mark the file with `\"use client\"` at the top.",
    {
      compare: [
        {
          title: "Server component",
          tone: "good",
          lines: ["Runs on the server.", "Can read data directly with `await`.", "No state and no click handlers.", "Sends no code for itself to the browser."]
        },
        {
          title: "Client component",
          lines: ["Starts with `\"use client\"`.", "Runs in the browser.", "Can use state, effects and events.", "Its code is sent to the browser."]
        }
      ],
      caption: "Use a server component by default. Use a client component only where the page must react to the user."
    },

    { heading: "Syntax" },
    { syntax: "// app/blog/page.js  (a server component)\nexport default async function Blog() {\n  const res = await fetch(\"https://example.com/api/posts\");\n  const posts = await res.json();\n  return (\n    <ul>\n      {posts.map((post) => (\n        <li key={post.id}>{post.title}</li>\n      ))}\n    </ul>\n  );\n}\n\n// app/like-button.js  (a client component)\n\"use client\";\nimport { useState } from \"react\";\nexport default function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return <button onClick={() => setLikes(likes + 1)}>{likes}</button>;\n}" },
    {
      table: [
        ["Part", "What it means"],
        ["`async` component", "A server component can `await` data before it returns JSX"],
        ["`\"use client\"`", "Marks this file and the files it imports as client code"],
        ["`export default`", "Next.js uses the default export as the page"],
      ],
    },

    { heading: "What Next.js gives you" },
    {
      list: [
        "File based routing, with nested layouts.",
        "Data loading on the server, close to your database.",
        "Pages that arrive already drawn, which is fast and good for search engines.",
        "Link prefetching, image and font tools, and route handlers for an API in the same project.",
        "A production build with code splitting, so you do not set it up.",
      ],
    },

    { heading: "Examples" },
    "Start a new project with this command, then run `npm run dev` and open `http://localhost:3000`.",
    { code: "npx create-next-app@latest my-site" },
    "The playground has no files, so this example imitates the idea. An object maps file names to pages, and the address you pick shows the matching page. A real Next.js app does this from your folders.",
    {
      code: `import { useState } from "react";

const pages = {
  "/": () => <h2>Home</h2>,
  "/about": () => <h2>About us</h2>,
  "/blog/hello": () => <h2>Blog post: hello</h2>,
};

function App() {
  const [path, setPath] = useState("/");
  const Page = pages[path] ?? (() => <h2>404: not found</h2>);

  return (
    <>
      {Object.keys(pages).map((p) => (
        <button key={p} onClick={() => setPath(p)}>{p}</button>
      ))}
      <button onClick={() => setPath("/nope")}>/nope</button>
      <Page />
    </>
  );
}`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `useState` or `onClick` in a server component. Add `\"use client\"` to that file.",
        "Putting `\"use client\"` at the top of every file. You then lose the benefits of server components.",
        "Using an `<a>` tag for pages in your site. Use the `Link` component from `next/link`.",
        "Putting secrets, such as a database password, in a client component. Client code goes to the browser.",
      ],
    },
    { note: "Next.js changes quickly. Check its official docs at nextjs.org for the newest details. The ideas here, files as pages and server versus client, stay the same." },
  ],
  code: `import { useState } from "react";
import { createRoot } from "react-dom/client";

// A file-based router in miniature: the "files" decide the pages.
const files = {
  "app/page.js": { path: "/", page: () => <h2>Home</h2> },
  "app/about/page.js": { path: "/about", page: () => <h2>About us</h2> },
  "app/blog/[slug]/page.js": {
    path: "/blog/:slug",
    page: ({ slug }) => <h2>Blog post: {slug}</h2>,
  },
};

function match(address) {
  for (const file of Object.values(files)) {
    const want = file.path.split("/");
    const got = address.split("/");
    if (want.length !== got.length) continue;
    const params = {};
    const same = want.every((part, i) => {
      if (part.startsWith(":")) {
        params[part.slice(1)] = got[i];
        return true;
      }
      return part === got[i];
    });
    if (same) return { Page: file.page, params };
  }
  return null;
}

function App() {
  const [address, setAddress] = useState("/blog/hello");
  const found = match(address);

  return (
    <>
      <p>
        Address: <input value={address} onChange={(e) => setAddress(e.target.value)} />
      </p>
      {found ? <found.Page {...found.params} /> : <h2>404: not found</h2>}
      <small>Try: / , /about , /blog/anything</small>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("In the `app` folder, what makes a page for the address `/about`?", ["A file `about/page.js`", "A CSS class", "A `useRoute` hook"], 0, "Folders become address parts. `page.js` is the page."),
    ask("What are components in the `app` folder by default?", ["Server components", "Client components", "Class components"], 0, "They run on the server unless you add `\"use client\"`."),
    ask("When do you need `\"use client\"`?", ["When the component uses state, effects or click handlers", "For every file", "To use JSX"], 0, "Those features only work in the browser."),
    ask("What does a folder named `[slug]` mean?", ["A changing part of the address", "A hidden folder", "A broken folder"], 0, "It matches any value, such as `/blog/hello`."),
  ],
};

export default lesson;
