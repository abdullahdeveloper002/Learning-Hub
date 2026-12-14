import { ask } from "@/content/ask";

const lesson = {
  id: "colors",
  title: "Colours",
  minutes: 7,
  body: [
    { definition: "A colour value tells the browser which colour to paint, for example behind a box or on its text." },
    "HTML has no colours of its own. You set them with CSS, often in the `style` attribute. The CSS property is spelled `color`.",
    "A screen makes every colour by mixing red, green and blue light. You can write a colour as a name, a hex code, an `rgb()` value or an `hsl()` value. They are different ways to say the same thing.",

    {
      cells: [
        "#",
        "ff",
        "63",
        "47"
      ],
      under: [
        "start",
        "red",
        "green",
        "blue"
      ],
      mark: [
        1,
        2,
        3
      ],
      caption: "The hex code `#ff6347` is three pairs. Each pair runs from `00` (none) to `ff` (the most), and together they make tomato red."
    },

    { heading: "Syntax" },
    { syntax: "<tagname style=\"color: value; background-color: value;\">" },
    {
      table: [
        ["Part", "What it means"],
        ["`style`", "The attribute that holds CSS for one element"],
        ["`color`", "The colour of the text"],
        ["`background-color`", "The colour behind the element"],
        ["`value`", "A name, a hex code, `rgb()` or `hsl()`"],
      ],
    },

    { heading: "When to use each form" },
    {
      list: [
        "A name, such as `navy`, for quick tests and simple pages.",
        "A hex code, such as `#1f6f50`, when you copy a colour from a design tool.",
        "`rgb()` when you have the three amounts, or want to see through the colour.",
        "`hsl()` when you want a lighter or darker version of the same colour.",
      ],
    },

    { heading: "Examples" },
    "These four lines show the same tomato red, written in four ways.",
    {
      code: `<p style="color: tomato">Name</p>
<p style="color: #ff6347">Hex code</p>
<p style="color: rgb(255 99 71)">RGB</p>
<p style="color: hsl(9 100% 64%)">HSL</p>`,
    },
    "A background and a text colour set together. The pale text is easy to read on the dark green box.",
    {
      code: `<p style="background-color: #14452f; color: #f4fbf7; padding: 12px">
  Open every day from 9 to 5.
</p>`,
    },
    "A fourth number after a `/` sets how solid the colour is. `0` is clear and `1` is solid, so the white box below lets some of the navy behind it show through.",
    {
      code: `<div style="background-color: navy; padding: 12px">
  <p style="background-color: rgb(255 255 255 / 0.8); padding: 8px">
    A see-through white box
  </p>
</div>`,
    },

    "Mix red, green and blue light with the sliders. At 0, 0, 0 there is no light, so the colour is black. At 255, 255, 255 you get white.",
    {
      live: {
        label: "A box coloured by mixing red, green and blue",
        parent: "display:flex; justify-content:center; padding:12px; background:var(--surface); border-radius:6px; padding:6px",
        items: [
          [
            "rgb",
            "width:140px; height:70px; background:rgb({r} {g} {b}); color:#fff; border-color:var(--border-strong); text-shadow:0 0 3px rgba(0,0,0,0.6)",
          ],
        ],
        controls: [
          { key: "r", label: "red", min: 0, max: 255, step: 1, value: 47, unit: "" },
          { key: "g", label: "green", min: 0, max: 255, step: 1, value: 107, unit: "" },
          { key: "b", label: "blue", min: 0, max: 255, step: 1, value: 79, unit: "" },
        ],
        code: "<p style=\"color: rgb({r} {g} {b});\">Hello</p>",
      },
    },

    { heading: "Colour values" },
    {
      table: [
        ["Colour", "Name", "Hex", "RGB"],
        ["Black", "`black`", "`#000000`", "`rgb(0 0 0)`"],
        ["White", "`white`", "`#ffffff`", "`rgb(255 255 255)`"],
        ["Red", "`red`", "`#ff0000`", "`rgb(255 0 0)`"],
        ["Green", "`green`", "`#008000`", "`rgb(0 128 0)`"],
        ["Blue", "`blue`", "`#0000ff`", "`rgb(0 0 255)`"],
        ["Yellow", "`yellow`", "`#ffff00`", "`rgb(255 255 0)`"],
        ["Grey", "`gray`", "`#808080`", "`rgb(128 128 128)`"],
      ],
    },
    "A hex code is `#` and then six characters: two for red, two for green and two for blue. Each pair goes from `00` (none) to `ff` (the most). In `rgb()` the same amounts go from 0 to 255.",
    "In `hsl()` the first number is the hue, a position on a colour circle from 0 to 360. Red is 0, green is 120 and blue is 240. The second number is how strong the colour is, and the third is how light it is.",

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting the `#` before a hex code.",
        "Spelling the property `colour`. CSS only knows `color`.",
        "Putting pale text on a pale background. Normal text needs a contrast of at least 4.5 to 1.",
        "Using colour as the only signal. Some people cannot tell red from green, so add words or a symbol too.",
        "Using old HTML such as `<font color=\"red\">` or the `bgcolor` attribute. Use CSS instead.",
      ],
    },
    { note: "Choose a few colours and use them everywhere. A small set looks calmer and is easier to change." },
  ],
  code: `<h2 style="color: #1f6f50">Colour practice</h2>

<p style="background-color: gold; padding: 8px">Named colour</p>
<p style="background-color: #14452f; color: white; padding: 8px">Hex code</p>
<p style="background-color: rgb(30 90 200 / 0.2); padding: 8px">See-through RGB</p>
<p style="background-color: hsl(150 50% 85%); padding: 8px">HSL: change 85% to 40%</p>`,
  quiz: [
    ask("Which hex code is pure red?", ["`#0000ff`", "`#ff0000`", "`#00ff00`"], 1, "The first pair is red, so `ff` there with `00` for the others is pure red."),
    ask("Which property sets the colour behind an element?", ["`background-color`", "`color`", "`bg-color`"], 0, "`color` changes the text, and `background-color` changes what is behind it."),
    ask("In `rgb()`, what is the largest amount of one colour?", ["100", "360", "255"], 2, "Each amount goes from 0 to 255."),
    ask("What does the `0.5` do in `rgb(0 0 0 / 0.5)`?", ["Makes the colour half see-through", "Halves the size of the text", "Makes the red amount 0.5"], 0, "The value after `/` is the opacity."),
    ask("In `hsl()`, which number do you raise to make a colour lighter?", ["The first", "The second", "The third"], 2, "The third number is the lightness."),
  ],
};

export default lesson;
