import { ask } from "@/content/ask";

const lesson = {
  id: "props",
  title: "Props",
  minutes: 8,
  body: [
    { definition: "Props are the values that a parent component passes to a child component. They work like the arguments of a function." },
    "Props let one component show different data each time you use it. All the props arrive together in one object. The child can read them, but it must not change them.",

    {
      flow: [
        ["Parent", "<Child name=\"Abdullah\" />"],
        ["props", "{ name: \"Abdullah\" }"],
        ["Child", "reads props.name"]
      ],
      via: ["passes", "arrive as"],
      caption: "Data flows one way: from the parent down to the child."
    },

    {
      steps: {
        lanes: ["Parent", "props", "Child"],
        frames: [
          { lanes: [["name = Ana"], [], []], note: "The parent has a value: name = Ana." },
          { lanes: [["name = Ana"], ["name: Ana"], []], mark: ["name: Ana"], note: "The parent writes the child with name=\"Ana\". React puts it in the props object." },
          { lanes: [["name = Ana"], ["name: Ana"], ["Hello, Ana"]], mark: ["Hello, Ana"], note: "The child reads props.name and shows Hello, Ana. It only reads. It does not change props." },
          { lanes: [["name = Bo"], ["name: Ana"], ["Hello, Ana"]], mark: ["name = Bo"], note: "The parent's value changes to Bo." },
          { lanes: [["name = Bo"], ["name: Bo"], ["Hello, Ana"]], mark: ["name: Bo"], note: "React renders the parent again and passes new props to the child." },
          { lanes: [["name = Bo"], ["name: Bo"], ["Hello, Bo"]], mark: ["Hello, Bo"], note: "The child shows Hello, Bo. Data always flows down, from parent to child." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "function Child({ name, age = 18 }) {\n  return <p>{name} is {age}</p>;\n}\n\n<Child name=\"Abdullah\" age={30} />" },
    {
      table: [
        ["Part", "What it means"],
        ["`name=\"Abdullah\"`", "Passes text. Quotes are enough"],
        ["`age={30}`", "Passes a number or any other value. Use braces"],
        ["`{ name, age }`", "Takes the values out of the props object"],
        ["`age = 18`", "A default, used when no `age` is passed"],
      ],
    },

    { heading: "When to use props" },
    {
      list: [
        "To reuse one component with different text, pictures or numbers.",
        "To send data from a parent down to its children.",
        "To give a child a function that it can call, for example when a button is clicked.",
      ],
    },

    { heading: "Examples" },
    "The same component can show different names. This shows `Hello, Muhammad Abdullah` and `Hello, friend` on two lines.",
    {
      code: `function Hello({ name }) {
  return <p>Hello, {name}</p>;
}

function App() {
  return (
    <>
      <Hello name="Muhammad Abdullah" />
      <Hello name="friend" />
    </>
  );
}`,
    },
    "Props can be numbers and true or false values. This shows `Laptop: 900` with the word `New` after it.",
    {
      code: `function Item({ title, price, isNew = false }) {
  return (
    <p>
      {title}: {price} {isNew && <strong>New</strong>}
    </p>
  );
}

function App() {
  return <Item title="Laptop" price={900} isNew />;
}`,
    },
    "An object can be a prop too. This shows a name in bold and the city under it.",
    {
      code: `function Profile({ person }) {
  return (
    <div>
      <strong>{person.name}</strong>
      <p>{person.city}</p>
    </div>
  );
}

function App() {
  const student = { name: "Muhammad Abdullah", city: "London" };
  return <Profile person={student} />;
}`,
    },

    { heading: "Ways to pass props" },
    {
      table: [
        ["Write this", "The child receives"],
        ["`title=\"Hi\"`", "The text `Hi`"],
        ["`count={5}`", "The number `5`"],
        ["`active`", "The value `true`"],
        ["`items={[1, 2]}`", "An array"],
        ["`onSave={handleSave}`", "A function"],
        ["`{...user}`", "Each property of `user` as its own prop"],
      ],
    },
    "`key` is special. React uses it itself, so the child cannot read it as a prop.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `function Hello(name)`. The function gets one object, so write `function Hello({ name })`.",
        "Passing a number in quotes. `age=\"30\"` is text, `age={30}` is a number.",
        "Changing a prop inside the child. If a value must change, use state in the parent.",
        "Using `defaultProps` on a function component. React 19 ignores it. Use a default value instead.",
      ],
    },
    { note: "Data flows one way: from parent to child. This makes it easier to find where a value came from." },
  ],
  code: `import { createRoot } from "react-dom/client";

function Card({ title, level = "Beginner", minutes }) {
  console.log("Card for " + title);
  return (
    <div style={{ border: "1px solid #cfdcd4", borderRadius: 10, padding: 12, marginBottom: 10 }}>
      <h3 style={{ margin: 0 }}>{title}</h3>
      <p style={{ margin: 0 }}>
        {level}, {minutes} minutes
      </p>
    </div>
  );
}

function App() {
  return (
    <>
      <Card title="HTML basics" minutes={20} />
      <Card title="CSS layout" level="Intermediate" minutes={35} />
      <Card title="React props" minutes={15} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("Who can change a prop?", ["The child that receives it", "Nobody inside the child. The parent decides the value", "The browser"], 1, "Props are read only. A parent can pass a new value on the next render."),
    ask("How do you pass the number 7?", ["`size={7}`", "`size=\"7\"`", "`size=(7)`"], 0, "Braces pass a JavaScript value. Quotes would pass text."),
    ask("What does `function Tag({ color = \"green\" })` do?", ["Always uses green", "Stops if no color is passed", "Uses green only when no color is passed"], 2, "A default value fills in for a missing prop."),
    ask("What value does `<Box open />` give to `open`?", ["`\"open\"`", "`undefined`", "`true`"], 2, "A prop written with no value is `true`."),
  ],
};

export default lesson;
