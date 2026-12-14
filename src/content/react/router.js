import { ask } from "@/content/ask";

const lesson = {
  id: "router",
  title: "React Router",
  minutes: 10,
  body: [
    { definition: "A router shows different components for different addresses, so a React app can have several pages without reloading." },
    "React does not include a router. React Router is a popular library for this job. In your own project, install it with `npm install react-router`. This lesson uses version 8.",

    {
      flow: [
        ["Address", "/about"],
        ["Router", "finds the matching Route"],
        ["Component", "<About />"]
      ],
      via: ["is read by", "shows"],
      caption: "The page changes without reloading, because React swaps the component."
    },

    {
      steps: {
        lanes: ["Address bar", "Router", "Screen"],
        frames: [
          { lanes: [["/"], ["match: Home"], ["<Home />"]], note: "The address is /. The router finds the matching route and shows Home." },
          { lanes: [["/"], ["match: Home"], ["<Home />"]], mark: ["/"], note: "The user clicks a Link to /about. Nothing is sent to the server for a new page." },
          { lanes: [["/about"], ["match: Home"], ["<Home />"]], mark: ["/about"], note: "The address bar changes to /about, without a page reload." },
          { lanes: [["/about"], ["match: About"], ["<Home />"]], mark: ["match: About"], note: "The router looks through its routes and finds the one for /about." },
          { lanes: [["/about"], ["match: About"], ["<About />"]], mark: ["<About />"], note: "React swaps the component. The page changes, but the app never reloaded." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "<BrowserRouter>\n  <Link to=\"/about\">About</Link>\n  <Routes>\n    <Route path=\"/\" element={<Home />} />\n    <Route path=\"/about\" element={<About />} />\n  </Routes>\n</BrowserRouter>" },
    {
      table: [
        ["Part", "What it means"],
        ["`BrowserRouter`", "Connects your app to the address bar. It wraps everything"],
        ["`Link`", "A link that changes the page without reloading"],
        ["`Routes`", "Picks the route that matches the address"],
        ["`path`", "The address to match"],
        ["`element`", "What to show for that address"],
      ],
    },
    "The preview on this site has no real address bar, so the playground uses `MemoryRouter`. It keeps the address in memory. In a real web app, use `BrowserRouter`.",

    { heading: "When to use a router" },
    {
      list: [
        "When the app has separate screens, such as home, profile and settings.",
        "When people should be able to bookmark or share a screen.",
        "When the Back button should work as people expect.",
        "A framework such as Next.js has its own router, so you do not add this one there.",
      ],
    },

    { heading: "Examples" },
    "This shows two links. Clicking one changes the heading under them.",
    {
      code: `import { BrowserRouter, Link, Route, Routes } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Link to="/">Home</Link> <Link to="/help">Help</Link>
      <Routes>
        <Route path="/" element={<h1>Home page</h1>} />
        <Route path="/help" element={<h1>Help page</h1>} />
      </Routes>
    </BrowserRouter>
  );
}`,
    },
    "A part of a path that starts with `:` can be any value. At the address `/users/7`, this shows `User number 7`.",
    {
      code: `import { MemoryRouter, Route, Routes, useParams } from "react-router";

function User() {
  const { userId } = useParams();
  return <p>User number {userId}</p>;
}

function App() {
  return (
    <MemoryRouter initialEntries={["/users/7"]}>
      <Routes>
        <Route path="/users/:userId" element={<User />} />
      </Routes>
    </MemoryRouter>
  );
}`,
    },
    "Nested routes share a layout, and `Outlet` marks where the inner page goes. This shows the title `Shop` with `All products` under it.",
    {
      code: `import { MemoryRouter, Outlet, Route, Routes } from "react-router";

function Layout() {
  return (
    <>
      <h1>Shop</h1>
      <Outlet />
    </>
  );
}

function App() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<p>All products</p>} />
          <Route path="cart" element={<p>Your cart</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}`,
    },

    { heading: "Main tools" },
    {
      table: [
        ["Tool", "What it does"],
        ["`Link`", "Goes to another address when clicked"],
        ["`NavLink`", "A link that gets the class `active` on the current page"],
        ["`useNavigate()`", "Gives a function that changes the address from your code"],
        ["`useParams()`", "Reads values such as `:userId`"],
        ["`useSearchParams()`", "Reads and changes the part after `?`"],
        ["`Outlet`", "Shows the matching child route inside a layout"],
        ["`path=\"*\"`", "Matches any address that nothing else matched"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `<a href>` for a page inside your app. It reloads the page and loses all state.",
        "Using `Link` or `useNavigate` outside the router.",
        "Importing from `react-router-dom`, as older guides do. In version 8, import from `react-router`.",
        "Using `BrowserRouter` without setting the server to return your app for every address.",
      ],
    },
    { note: "React Router also has a data mode, built with `createBrowserRouter`, which can load data before a page shows. Learn the basics here first." },
  ],
  code: `import { MemoryRouter, NavLink, Route, Routes, Link, useNavigate, useParams } from "react-router";
import { createRoot } from "react-dom/client";

const courses = [
  { id: "html", name: "HTML" },
  { id: "react", name: "React" },
];

function Home() {
  return <h2>Home</h2>;
}

function Courses() {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          <Link to={"/courses/" + course.id}>{course.name}</Link>
        </li>
      ))}
    </ul>
  );
}

function Course() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  return (
    <>
      <h2>Course: {courseId}</h2>
      <button onClick={() => navigate("/courses")}>Back to list</button>
    </>
  );
}

function linkStyle({ isActive }) {
  return { marginRight: 12, textDecoration: "none", color: "#2f7d5b", fontWeight: isActive ? 700 : 400 };
}

function App() {
  return (
    // In a real web app, use BrowserRouter here.
    <MemoryRouter>
      <nav>
        <NavLink to="/" style={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/courses" style={linkStyle}>
          Courses
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:courseId" element={<Course />} />
        <Route path="*" element={<p>Page not found</p>} />
      </Routes>
    </MemoryRouter>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("Why use `Link` instead of a normal `<a href>` inside your app?", ["It looks nicer", "It changes the page without a full reload", "It works without a router"], 1, "A full reload would lose the app's state."),
    ask("Which router fits a normal web app in the browser?", ["`BrowserRouter`", "`MemoryRouter`", "`FileRouter`"], 0, "It uses the real address bar."),
    ask("The path is `/books/:id`. How do you read `id`?", ["`useState()`", "`props.url`", "`useParams()`"], 2, "`useParams` returns the changing parts of the path."),
    ask("What does `<Outlet />` do?", ["Closes the router", "Shows the child route inside a layout", "Opens a new tab"], 1, "It marks where nested pages appear."),
    ask("Which path matches any unknown address?", ["`/all`", "`*`", "`?`"], 1, "It is used for a page not found screen."),
  ],
};

export default lesson;
