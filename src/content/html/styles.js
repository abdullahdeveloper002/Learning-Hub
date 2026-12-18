import { ask } from "@/content/ask";

const lesson = {
  id: "styles",
  title: "Styling a page",
  minutes: 7,
  body: [
    { definition: "CSS (Cascading Style Sheets) is the language that sets how HTML looks: colours, sizes, spacing and layout." },
    "HTML describes what things are. CSS decides how they look. Keeping the two apart makes both easier to change.",
    "A CSS rule has a selector, which picks the elements, and declarations, which say what to change.",

    {
      compare: [
        {
          title: "Inline",
          lines: [
            "The `style` attribute",
            "Changes one element"
          ]
        },
        {
          title: "Internal",
          lines: [
            "A `<style>` block",
            "Changes one page"
          ]
        },
        {
          title: "External",
          lines: [
            "A linked `.css` file",
            "Changes many pages"
          ]
        }
      ],
      caption: "Three places for CSS. The wider the job, the further out the CSS should live."
    },

    { heading: "Syntax" },
    {
      syntax: `selector {
  property: value;
}

<tagname style="property: value;">`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`selector`", "Which elements to style, such as `p`"],
        ["`property`", "What to change, such as `color`"],
        ["`value`", "The new setting, such as `blue`"],
        ["`:` and `;`", "A colon follows the property and a semicolon ends the declaration"],
        ["`style`", "The attribute that styles one element. It needs no selector"],
      ],
    },

    { heading: "When to use each way" },
    {
      list: [
        "The `style` attribute, for a quick change to one element.",
        "A `<style>` block in the head, for one page.",
        "A separate file with `<link rel=\"stylesheet\" href=\"style.css\">`, for a whole site.",
      ],
    },

    { heading: "Examples" },
    "The `style` attribute changes only this paragraph. The browser shows it in blue.",
    { code: `<p style="color: blue;">This line is blue.</p>` },
    "A `<style>` block styles every matching element on the page. Both paragraphs become larger.",
    {
      code: `<style>
  p { font-size: 1.2rem; }
</style>
<p>First paragraph</p>
<p>Second paragraph</p>`,
    },
    "A linked file keeps the CSS apart. The first part goes in the HTML head and the second in the file `style.css`.",
    {
      code: `<link rel="stylesheet" href="style.css">

/* style.css */
h1 { color: green; }`,
    },

    "This is the `style` attribute at work. Change the values and look at the line of HTML under the picture.",
    {
      live: {
        label: "A paragraph styled with the style attribute",
        parent: "padding:12px; background:var(--surface); border-radius:6px; padding:6px",
        items: [
          [
            "Hello, this is my paragraph.",
            "display:block; border:none; background:transparent; color:inherit; font-family:inherit; font-size:inherit; min-height:0; padding:0; place-items:normal; text-align:inherit; color:{color}; font-size:{size}px",
          ],
        ],
        controls: [
          { key: "color", label: "color", options: ["seagreen", "tomato", "royalblue", "goldenrod", "black"] },
          { key: "size", label: "font-size", min: 12, max: 36, step: 1, value: 20, unit: "px" },
        ],
        code: "<p style=\"color: {color}; font-size: {size}px;\">\n  Hello, this is my paragraph.\n</p>",
      },
    },

    { heading: "Common CSS properties" },
    {
      table: [
        ["Property", "What it changes"],
        ["`color`", "Text colour"],
        ["`background-color`", "Colour behind the element"],
        ["`font-family`", "The font"],
        ["`font-size`", "The size of text"],
        ["`text-align`", "Where text sits: left, middle or right"],
        ["`padding`", "Space inside the border"],
        ["`margin`", "Space outside the border"],
        ["`border`", "A line around the element"],
      ],
    },

    { heading: "Which style wins" },
    "Normally the `style` attribute beats rules in a `<style>` block or a file. Between rules with the same selector, the one the browser reads last wins.",

    { heading: "Common mistakes" },
    {
      list: [
        "Writing `color=\"blue\"` inside `style`. CSS uses a colon: `color: blue`.",
        "Leaving out the semicolon between two declarations.",
        "Writing `<style>` tags inside a `.css` file. The file holds only CSS.",
        "Forgetting `rel=\"stylesheet\"` on `<link>`. The file is then not used.",
        "Using old tags such as `<font>` or `<center>`. They are obsolete, so use CSS.",
      ],
    },
    { note: "A separate file is best for real projects. One change then updates every page." },
  ],
  code: `<style>
  p { font-family: sans-serif; }
</style>

<h2 style="color:#2e8b57">Styled with an attribute</h2>
<p>Styled with a style block.</p>`,
  quiz: [
    ask("Which way styles a whole website?", ["The `style` attribute", "A linked CSS file"], 1, "Every page can link the same file."),
    ask("What is CSS for?", ["How the page looks", "The page's database"], 0, "CSS handles appearance."),
    ask("Which declaration is written correctly?", ["`color = red;`", "`color: red;`", "`red: color;`"], 1, "The property comes first, then a colon and the value."),
    ask("A `<style>` block says `p` is green, but one `<p>` has `style=\"color: red\"`. What colour is it?", ["Green", "Black", "Red"], 2, "The `style` attribute beats the style block."),
  ],
};

export default lesson;
