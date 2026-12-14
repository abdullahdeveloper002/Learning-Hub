import { ask } from "@/content/ask";

const lesson = {
  id: "lists-keys",
  title: "Lists and keys",
  minutes: 8,
  body: [
    { definition: "To show a list in React, you turn an array of data into an array of elements, usually with `map`. A key is a name that lets React tell the items apart." },
    "`map` runs a function for every item and collects the results. Each element in the list needs a `key` prop. React uses keys to match the old list with the new one when items are added, removed or moved.",

    {
      compare: [
        {
          title: "No key, or the index as key",
          tone: "bad",
          lines: ["React warns about a missing key.", "When items move, React can match the wrong ones.", "A text box may keep the wrong text."]
        },
        {
          title: "A stable `id` as key",
          tone: "good",
          lines: ["Each item keeps its own identity.", "React matches old and new items correctly.", "Only the items that changed are updated."]
        }
      ],
      caption: "A key tells React which item is which, even when the list changes order."
    },
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["Ana", "Ben", "Cy"], note: "A list of three items. Each one has its own key, so React can tell them apart." },
          { cells: ["Dee", "Ana", "Ben", "Cy"], mark: ["Dee"], note: "You add Dee at the top. React sees that the keys of Ana, Ben and Cy already exist, so those items just move down. Only Dee is new." },
          { cells: ["Dee", "Ana", "Cy"], note: "You remove Ben. React removes only Ben's element and keeps the others as they are." },
          { cells: ["Ana", "Cy", "Dee"], done: ["Ana", "Cy", "Dee"], note: "You sort the list. The same items take new places. React moves the existing elements. It does not make them again." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "<ul>\n  {items.map((item) => (\n    <li key={item.id}>{item.name}</li>\n  ))}\n</ul>" },
    {
      table: [
        ["Part", "What it means"],
        ["`items`", "An array of data"],
        ["`map`", "Makes one element for each item"],
        ["`key={item.id}`", "A value that is unique in this list and does not change"],
        ["`{item.name}`", "What to show for this item"],
      ],
    },

    { heading: "When to use lists" },
    {
      list: [
        "To show products, messages, tasks or any repeated data.",
        "To build a menu or table from an array instead of typing each line.",
        "To show only some items, by using `filter` before `map`.",
      ],
    },

    { heading: "Examples" },
    "Each name becomes one list item. This shows a list with `Apple`, `Banana` and `Mango`.",
    {
      code: `const fruits = ["Apple", "Banana", "Mango"];

function App() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}`,
    },
    "Objects usually have an `id` to use as the key. This shows two books, each with its number of pages.",
    {
      code: `const books = [
  { id: 1, title: "Sea Stories", pages: 120 },
  { id: 2, title: "Night Train", pages: 245 },
];

function App() {
  return books.map((book) => (
    <p key={book.id}>
      {book.title}, {book.pages} pages
    </p>
  ));
}`,
    },
    "`filter` keeps some items before they are shown. This lists only `Pen`, the one product that is in stock.",
    {
      code: `const products = [
  { id: "a", name: "Pen", inStock: true },
  { id: "b", name: "Ruler", inStock: false },
];

function App() {
  const available = products.filter((product) => product.inStock);
  return (
    <ul>
      {available.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}`,
    },

    { heading: "Choosing a key" },
    {
      table: [
        ["Key", "Good choice?"],
        ["An id from your data", "Yes, the best choice"],
        ["A value that is never repeated, such as an email", "Yes"],
        ["The position (index) in the array", "Only if the list never changes order, and nothing is added or removed"],
        ["`Math.random()`", "No. It is new on every render"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting the key. The list still shows, but React warns you and may update it wrongly.",
        "Putting the key on an inner element. It goes on the outer element that `map` returns.",
        "Using braces `{ }` in the arrow function without `return`. The list is then empty.",
        "Using the index as a key in a list you can sort or delete from. Text typed in one row can jump to another.",
      ],
    },
    { note: "Make the id when the item is created and save it with the item. `crypto.randomUUID()` works well for this on secure pages, such as `https` sites." },
  ],
  code: `import { createRoot } from "react-dom/client";

const lessons = [
  { id: "l1", title: "JSX", minutes: 8, done: true },
  { id: "l2", title: "Props", minutes: 8, done: true },
  { id: "l3", title: "State", minutes: 10, done: false },
  { id: "l4", title: "Effects", minutes: 10, done: false },
];

function App() {
  const left = lessons.filter((lesson) => !lesson.done);
  console.log("Lessons left: " + left.length);

  return (
    <>
      <h2>All lessons</h2>
      <ol>
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            {lesson.title} ({lesson.minutes} min) {lesson.done && "done"}
          </li>
        ))}
      </ol>

      <h2>Still to do</h2>
      <ul>
        {left.map((lesson) => (
          <li key={lesson.id}>{lesson.title}</li>
        ))}
      </ul>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);`,
  quiz: [
    ask("Which array method is most often used to show a list?", ["`forEach`", "`map`", "`push`"], 1, "`map` returns a new array of elements. `forEach` returns nothing."),
    ask("Why does React need keys?", ["To tell list items apart when the list changes", "To sort the list", "To style the items"], 0, "Keys match old items with new ones."),
    ask("Which is the best key?", ["`Math.random()`", "The array index", "A stable id from the data"], 2, "A key should be unique and stay the same."),
    ask("Where does the key go?", ["On the `ul`", "On the outer element returned inside `map`", "On every element inside the item"], 1, "React looks for the key on each element of the array."),
  ],
};

export default lesson;
