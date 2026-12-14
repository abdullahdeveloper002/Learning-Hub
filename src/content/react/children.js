import { ask } from "@/content/ask";

const lesson = {
  id: "children",
  title: "Children",
  minutes: 6,
  body: [
    { definition: "`children` is a special prop. It holds whatever you write between the opening and closing tags of a component." },
    "With `children`, a component can be a frame around other content. The frame does not need to know what is inside it.",

    {
      layers: ["<Box>  the frame, written once", "{children}", "<p>Any content</p>"],
      caption: "`Box` draws the frame. Whatever you write between its tags arrives as `children`."
    },

    {
      steps: {
        lanes: ["You write", "Inside Box", "On the screen"],
        frames: [
          { lanes: [["<Box>Hello</Box>"], [], []], mark: ["<Box>Hello</Box>"], note: "You write Hello between the opening and closing tags of Box." },
          { lanes: [["<Box>Hello</Box>"], ["children: Hello"], []], mark: ["children: Hello"], note: "React gives Box a prop called children. It holds Hello." },
          { lanes: [["<Box>Hello</Box>"], ["children: Hello"], ["frame + Hello"]], mark: ["frame + Hello"], note: "Box draws its own frame and puts {children} inside it. Box does not need to know what is inside." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "function Box({ children }) {\n  return <div className=\"box\">{children}</div>;\n}\n\n<Box>\n  <p>Any content</p>\n</Box>" },
    {
      table: [
        ["Part", "What it means"],
        ["`{ children }`", "Takes the inner content from the props"],
        ["`{children}`", "Places that content in the markup"],
        ["`<Box>` and `</Box>`", "The tags around the content"],
        ["`<p>Any content</p>`", "This becomes `children`"],
      ],
    },

    { heading: "When to use children" },
    {
      list: [
        "For boxes such as cards, panels and pop-ups.",
        "For page layouts that keep the same header while the middle part changes.",
        "For your own buttons, so the label can be text, an icon or both.",
      ],
    },

    { heading: "Examples" },
    "A card draws a border around anything. This shows a box with a heading and a sentence inside.",
    {
      code: `function Card({ children }) {
  return <div style={{ border: "1px solid gray", padding: 12 }}>{children}</div>;
}

function App() {
  return (
    <Card>
      <h2>Reminder</h2>
      <p>The class starts at nine.</p>
    </Card>
  );
}`,
    },
    "`children` can be plain text. This shows one button with the label `Send`.",
    {
      code: `function Button({ children }) {
  return <button className="primary">{children}</button>;
}

function App() {
  return <Button>Send</Button>;
}`,
    },
    "A component can have more than one slot, using normal props that hold markup. This shows a title row with a main area under it.",
    {
      code: `function Page({ header, children }) {
  return (
    <>
      <header>{header}</header>
      <main>{children}</main>
    </>
  );
}

function App() {
  return (
    <Page header={<h1>Recipes</h1>}>
      <p>Soup, bread and salad.</p>
    </Page>
  );
}`,
    },

    { heading: "What children can be" },
    {
      table: [
        ["You write", "children is"],
        ["`<Box>Hello</Box>`", "A string"],
        ["`<Box><p /></Box>`", "One element"],
        ["`<Box><p /><p /></Box>`", "An array of elements"],
        ["`<Box />`", "`undefined`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `{children}` in the component. The content between the tags then disappears.",
        "Writing `<Box />` and expecting content. A self-closing tag has no children.",
        "Spelling it `child` or `Children`. The prop is called `children`.",
      ],
    },
    { note: "When you pass data through many components only to reach a deep one, try passing the finished element as `children` instead." },
  ],
  code: `import { createRoot } from "react-dom/client";

function Panel({ title, children }) {
  return (
    <section style={{ border: "1px solid #cfdcd4", borderRadius: 10, padding: 12, marginBottom: 12 }}>
      <h3 style={{ marginTop: 0, color: "#2f7d5b" }}>{title}</h3>
      {children}
    </section>
  );
}

function App() {
  return (
    <>
      <Panel title="Shopping">
        <ul>
          <li>Rice</li>
          <li>Eggs</li>
        </ul>
      </Panel>

      <Panel title="Message">
        <p>Do not forget your keys.</p>
        <button>Done</button>
      </Panel>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("What does the `children` prop hold?", ["The list of parent components", "The content between a component's tags", "The CSS of the component"], 1, "React passes the inner content as `children`."),
    ask("A `Card` does not show its inner content. What is the likely reason?", ["It never renders `{children}`", "It has a capital letter", "It uses a fragment"], 0, "You must place `{children}` where the content should appear."),
    ask("What is `children` for `<Box />`?", ["An empty string", "The Box itself", "`undefined`"], 2, "Nothing was written between tags, so there are no children."),
    ask("How can a component have a second slot for a footer?", ["By using two `children` props", "By passing markup in a normal prop such as `footer`", "It cannot"], 1, "Any prop can hold elements."),
  ],
};

export default lesson;
