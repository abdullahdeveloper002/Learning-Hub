import { ask } from "@/content/ask";

const lesson = {
  id: "utility-classes",
  title: "Reading utility classes",
  minutes: 7,
  body: [
    { definition: "A utility class name is a short code for one CSS declaration. Most names have two parts: what to change, then the value." },
    "You do not need to memorize hundreds of names. When you know the pattern, you can guess most of them and read class lists that other people wrote.",
    {
      cells: ["bg", "blue", "500"],
      under: ["what", "color", "shade"],
      caption: "`bg-blue-500` reads as: background, blue, shade 500. The parts are joined with a dash.",
    },

    { heading: "Syntax" },
    { syntax: "name-value\ncondition:name-value" },
    {
      table: [
        ["Part", "What it means"],
        ["`name`", "A short word for what the class changes: `p` for padding, `text` for text, `bg` for background"],
        ["`value`", "A number (`4`), a size name (`lg`) or a color (`blue-500`)"],
        ["`condition:`", "Optional. The class only works when the condition is true, such as `hover:`"],
      ],
    },

    { heading: "Examples" },
    {
      table: [
        ["Class", "Read it as", "CSS it makes"],
        ["`p-4`", "padding, 4 steps", "`padding: 1rem`"],
        ["`mt-2`", "margin top, 2 steps", "`margin-top: 0.5rem`"],
        ["`text-lg`", "text, large", "`font-size: 1.125rem`"],
        ["`bg-blue-500`", "background, blue, shade 500", "`background-color` set to a medium blue"],
        ["`w-full`", "width, full", "`width: 100%`"],
        ["`flex`", "no value needed", "`display: flex`"],
      ],
    },
    { code: `<p class="p-4 text-lg bg-blue-100 text-blue-900">Four classes, four jobs.</p>` },
    "This is a pale blue bar with large dark blue text and space on all sides. Read the list aloud: padding 4, text large, background blue 100, text blue 900.",

    { heading: "The number scale" },
    "Numbers in spacing and size classes are steps, not pixels. One step is `0.25rem`, which is 4 pixels at the normal browser text size. So `p-4` is 4 steps: `1rem`, or 16 pixels.",
    {
      bars: [["p-1", 4], ["p-2", 8], ["p-4", 16], ["p-6", 24], ["p-8", 32], ["p-12", 48]],
      unit: "px",
      caption: "Multiply the number by 4 to get pixels.",
    },
    "Padding, margin, gap, width, height and position classes all use this scale. So `p-4`, `mt-4`, `gap-4` and `w-4` all mean `1rem`. Any whole number works, and so do halves such as `p-1.5`.",

    { heading: "Size names" },
    "Some values are named like T-shirt sizes: `sm`, `md`, `lg`, `xl`, `2xl`. You see them in text sizes (`text-lg`), round corners (`rounded-lg`) and shadows (`shadow-lg`). The exact value is different for each property. `lg` only tells you it is larger than `md`.",

    { heading: "A prefix adds a condition" },
    "A word and a colon in front of a class make it conditional. `hover:bg-emerald-800` changes the background only while the mouse is over the element. `md:text-xl` sets the text size only on medium and wider screens. Later lessons cover both.",
    { code: `<button class="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg">Hover me</button>` },
    "The button turns a darker green while the mouse is over it.",

    { heading: "Order does not matter" },
    "`p-4 text-lg` and `text-lg p-4` give the same result. But do not put two classes for the same property on one element, such as `p-2 p-4`. The order in your HTML does not decide which one wins, so the result can surprise you.",

    { heading: "Common mistakes" },
    {
      list: [
        "Reading the number as pixels. `p-4` is 16 pixels, not 4.",
        "Putting a space after the colon: `hover: bg-emerald-800`. The prefix and the class are one word.",
        "Inventing a name from CSS, such as `padding-4` or `font-size-lg`. The real names are `p-4` and `text-lg`.",
        "Putting two classes for the same property on one element, such as `text-sm text-lg`.",
      ],
    },
    { note: "In VS Code, the extension Tailwind CSS IntelliSense suggests class names while you type and shows the CSS that each one makes." },
  ],
  code: `<!-- Change p-4 to p-8 and watch the space grow. -->
<!-- Change text-lg to text-2xl, and both blue classes to emerald. -->
<div class="p-6 bg-white">
  <p class="p-4 text-lg bg-blue-100 text-blue-900">Padding 4, text large, background blue 100, text blue 900.</p>
  <button class="mt-4 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg">Hover me</button>
</div>`,
  quiz: [
    ask("How much padding does `p-4` add?", ["4 pixels", "`1rem`, which is 16 pixels", "4 percent"], 1, "One step is `0.25rem`, so 4 steps are `1rem`."),
    ask("What does `text-lg` change?", ["The font size", "The text color", "The width"], 0, "`lg` is a size name, so this class makes the text large."),
    ask("Which class sets `margin-top` to `0.5rem`?", ["`margin-top-2`", "`mt-0.5`", "`mt-2`"], 2, "`mt` is margin top, and 2 steps are `0.5rem`."),
    ask("What does `hover:` do in `hover:bg-emerald-800`?", ["Applies the class only while the mouse is over the element", "Makes the color lighter", "Nothing. It is a comment"], 0, "A prefix with a colon adds a condition to the class."),
  ],
};

export default lesson;
