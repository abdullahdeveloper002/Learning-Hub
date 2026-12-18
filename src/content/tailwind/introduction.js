import { ask } from "@/content/ask";

const lesson = {
  id: "introduction",
  title: "What is Tailwind CSS?",
  minutes: 6,
  body: [
    { definition: "Tailwind CSS is a CSS framework made of many small classes. Each class does one job, such as adding padding or changing a color. These are called utility classes." },
    "In the CSS course you gave an element a class name, then wrote the rules for that name in a CSS file. With Tailwind you do not write the rules. You pick ready-made classes and put them on the element in your HTML.",
    {
      compare: [
        { title: "Plain CSS", code: true, lines: [`<button class="btn">`, ".btn {", "background: #007a55;", "color: white;", "padding: 8px 16px;", "border-radius: 8px;", "}"] },
        { title: "Tailwind", tone: "good", code: true, lines: [`<button class="`, "bg-emerald-700", "text-white", "px-4 py-2", "rounded-lg", `">`] },
      ],
      caption: "The same green button. On the left the look is in a CSS file. On the right it is in the class list.",
    },

    { heading: "Your first Tailwind button" },
    "Each class in the list adds one piece of the look.",
    { code: `<button class="bg-emerald-700 text-white px-4 py-2 rounded-lg">Save</button>` },
    "The result is a green button with white text, some space around the word and round corners.",
    {
      table: [
        ["Class", "CSS it makes"],
        ["`bg-emerald-700`", "`background-color` set to a dark green"],
        ["`text-white`", "`color: white`"],
        ["`px-4`", "`1rem` of padding on the left and right"],
        ["`py-2`", "`0.5rem` of padding on the top and bottom"],
        ["`rounded-lg`", "`border-radius: 0.5rem`"],
      ],
    },

    { heading: "How it works" },
    "Tailwind reads your files and looks for class names it knows. For each one it finds, it writes the CSS rule. A class you never use gets no rule, so the final CSS file stays small.",
    {
      flow: [["Your HTML", "class names"], ["Tailwind", "finds them"], ["CSS file", "only used rules"], ["Browser", "shows the page"]],
      caption: "Tailwind turns the class names in your files into one CSS file.",
    },

    { heading: "What you gain" },
    {
      list: [
        "You do not have to invent class names such as `card-wrapper-2`.",
        "You style an element without leaving the HTML file.",
        "Sizes and colors come from one fixed set, so your pages look consistent.",
        "Changing one element does not break another, because no rule is shared by accident.",
      ],
    },

    { heading: "What it costs" },
    {
      list: [
        "Class lists get long. One button can have ten classes.",
        "You must learn the class names. They follow a pattern, and a later lesson teaches you to read it.",
        "A real project needs a build step. The next lesson shows it.",
        "You still need to know CSS. Tailwind is a faster way to write CSS. It does not replace understanding it.",
      ],
    },

    { heading: "Tailwind removes the browser styles" },
    "Tailwind starts by removing most of the browser's default styles. A heading is the same size as normal text, a list has no bullets, and elements have no margin. You add the look you want with classes.",
    {
      code: `<h1>Plain heading</h1>
<h1 class="text-2xl font-bold">Styled heading</h1>`,
    },
    "The first heading looks like normal text. The second is large and bold.",

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting `<h1>` to be big by itself. With Tailwind you add classes such as `text-2xl font-bold`.",
        "Misspelling a class, such as `text-whit`. Tailwind makes no CSS for a name it does not know, and shows no error.",
        "Expecting ready-made parts such as a navbar or a card. Tailwind gives you small classes, and you build the parts.",
        "Writing a `style` attribute for something Tailwind has a class for.",
      ],
    },
    { note: "This course teaches Tailwind version 4. Many older tutorials use version 3, where the setup and a few class names are different." },
  ],
  code: `<!-- Change bg-emerald-700 to bg-slate-800. -->
<!-- Change rounded-lg to rounded-full. -->
<div class="p-6 bg-white">
  <h1 class="text-2xl font-bold text-slate-900">Hello, Tailwind</h1>
  <p class="mt-2 text-slate-600">Every class on this page does one small job.</p>
  <button class="mt-4 bg-emerald-700 text-white px-4 py-2 rounded-lg">Save</button>
</div>`,
  quiz: [
    ask("What is a utility class?", ["A class that does one small job", "A class you write in your own CSS file", "A JavaScript function"], 0, "Each utility class sets one thing, such as a color or a padding."),
    ask("Which class list gives white text on a green background?", ["`color-white bg-green`", "`text-white bg-emerald-700`", "`white emerald`"], 1, "`text-` sets the text color and `bg-` sets the background."),
    ask("Why is the final CSS file small?", ["Tailwind has very few classes", "The browser deletes unused rules", "Tailwind only writes rules for the classes you used"], 2, "It looks for class names in your files and makes CSS only for those."),
    ask("How does an `<h1>` with no classes look on a Tailwind page?", ["Big and bold", "Like normal text", "It is hidden"], 1, "Tailwind removes the default heading styles, so you add size and weight yourself."),
  ],
};

export default lesson;
