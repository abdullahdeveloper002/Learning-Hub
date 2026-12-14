import { ask } from "@/content/ask";

const lesson = {
  id: "variables",
  title: "CSS variables",
  minutes: 6,
  body: [
    { definition: "A CSS variable, also called a custom property, is a named value that you set once and reuse in other declarations." },
    "A variable stores a value so you can reuse it. Its name starts with `--`, and `var()` reads it.",
    "Change the value in one place and everything using it follows. This is how light and dark themes are made.",
    {
      tree: [":root", ["nav", ["a"]], [".danger", ["button"]]],
      mark: [".danger"],
      caption: "A variable set on `:root` reaches every element below it. `.danger` sets its own value, so only what is inside it changes.",
    },

    { heading: "Syntax" },
    { syntax: "selector {\n  --name: value;\n}\n\nother-selector {\n  property: var(--name, fallback);\n}" },
    { table: [
        ["Part", "What it means"],
        ["`--name`", "Your name, starting with two dashes. Capital letters matter"],
        ["`value`", "Any CSS value, such as a colour or a size"],
        ["`var()`", "Reads the variable"],
        ["`fallback`", "Used if the variable is not set. Optional"],
    ] },

    { heading: "When to use variables" },
    { list: [
        "For brand colours that appear in many rules.",
        "For a set of spacing sizes, corner radius or fonts.",
        "To switch between a light and a dark theme.",
        "To make one component with several colour versions.",
    ] },

    { heading: "Examples" },
    "Variables set on `:root` (the `html` element) can be used anywhere on the page.",
    { code: ":root {\n  --brand: #2f6b4f;\n  --radius: 8px;\n}\n\nbutton {\n  background: var(--brand);\n  border-radius: var(--radius);\n}" },
    "In dark mode only the variables change. The rule for `body` stays the same.",
    { code: ":root { --bg: white; --text: #222222; }\n\n@media (prefers-color-scheme: dark) {\n  :root { --bg: #14201a; --text: #eef2ef; }\n}\n\nbody { background: var(--bg); color: var(--text); }" },
    "A variable set on an element applies to it and everything inside it. The danger button is brown, and other buttons stay green.",
    { code: "button { background: var(--button-colour, #2f6b4f); }\n.danger { --button-colour: #8a3b12; }" },

    "Change a variable once and every box that uses it changes. The three boxes below read the variables `--gap`, `--radius` and `--color`.",
    {
      live: {
        label: "Three boxes that use CSS variables",
        parent: "--gap:{gap}px; --radius:{radius}px; --color:{color}; display:flex; gap:var(--gap); background:var(--surface); border-radius:6px; padding:6px",
        child: "background:var(--color); border-radius:var(--radius); border:none; color:#fff; width:60px; height:50px",
        items: ["1", "2", "3"],
        controls: [
          { key: "gap", label: "--gap", min: 0, max: 30, step: 2, value: 8, unit: "px" },
          { key: "radius", label: "--radius", min: 0, max: 30, step: 2, value: 6, unit: "px" },
          { key: "color", label: "--color", options: ["seagreen", "tomato", "royalblue", "goldenrod"] },
        ],
        code: ":root {\n  --gap: {gap}px;\n  --radius: {radius}px;\n  --color: {color};\n}\n\n.box {\n  background: var(--color);\n  border-radius: var(--radius);\n}",
      },
    },

    { heading: "Ways to use variables" },
    { table: [
        ["Written", "What it does"],
        ["`--space: 12px;`", "Sets a variable"],
        ["`var(--space)`", "Uses its value"],
        ["`var(--space, 8px)`", "Uses 8px if `--space` is not set"],
        ["`calc(var(--space) * 2)`", "Does a sum with it"],
        ["`--gap: var(--space);`", "Builds one variable from another"],
    ] },
    "Scripts can change a variable too, with `element.style.setProperty(\"--brand\", \"navy\")`.",

    { heading: "Common mistakes" },
    { list: [
        "Using the name without `var()`. `color: --brand;` does not work.",
        "Writing `var(--size)px`. Keep the unit in the value, or use `calc(var(--size) * 1px)`.",
        "Setting a variable on one element and using it outside that element.",
        "Using `var()` inside a media query condition. It is not supported there.",
    ] },
    { note: "Name variables by their job, such as `--brand` or `--text`, not by the colour. Then a name stays true when the colour changes." },
  ],
  code: `<style>
  :root { --brand: #2f6b4f; --space: 12px; }
  h2 { color: var(--brand); }
  button { background: var(--brand); color: white; border: 0; padding: var(--space); }
  .warm { --brand: #8a3b12; }
</style>

<h2>Green section</h2>
<button>Button</button>
<div class="warm">
  <h2>Warm section</h2>
  <button>Button</button>
</div>`,
  quiz: [
    ask("How do you read a variable?", ["`var(--brand)`", "`$brand`"], 0, "`$` is used by other tools, not by CSS."),
    ask("Where are global variables often set?", ["`:root`", "`body::after`"], 0, "`:root` is the top of the page."),
    ask("Which line creates a variable?", ["`brand: #2f6b4f;`", "`$brand: #2f6b4f;`", "`--brand: #2f6b4f;`"], 2, "Custom property names start with two dashes."),
    ask("What does `var(--gap, 10px)` give if `--gap` is not set?", ["`10px`", "`0`", "An error message"], 0, "The second value is the fallback."),
  ],
};

export default lesson;
