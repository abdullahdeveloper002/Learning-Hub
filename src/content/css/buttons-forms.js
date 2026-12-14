import { ask } from "@/content/ask";

const lesson = {
  id: "buttons-forms",
  title: "Buttons and forms",
  minutes: 7,
  body: [
    { definition: "Styling buttons and forms means changing the browser's default look of controls such as buttons, text fields and checkboxes." },
    "Browsers give buttons and fields their own look. You can replace it with a few properties.",
    {
      layers: ["border and border-radius: the outer shape", "padding: room around the label", "the label text (font: inherit)"],
      caption: "A button is a box. `padding` makes it roomy, `border-radius` rounds it, and `font: inherit` makes the label match the page.",
    },

    { heading: "Syntax" },
    { syntax: "button { property: value; }\n\ninput[type=\"email\"] { property: value; }\n\nbutton:hover { property: value; }\n\ninput:focus-visible { property: value; }" },
    { table: [
        ["Part", "What it picks"],
        ["`button`", "All buttons"],
        ["`input[type=\"email\"]`", "Only email fields"],
        ["`:hover`", "The control under the pointer"],
        ["`:focus-visible`", "The control that is being used with the keyboard or typed into"],
    ] },

    { heading: "When to style controls" },
    { list: [
        "To make buttons and fields match the rest of the site.",
        "To make the main action easy to find.",
        "To make controls big enough to tap on a phone.",
        "To show clearly which field is active or has a mistake.",
    ] },

    { heading: "Examples" },
    "A filled button that gets darker on hover and faded when it is disabled.",
    { code: "button {\n  font: inherit;\n  padding: 10px 18px;\n  border: 0;\n  border-radius: 8px;\n  background: #2f6b4f;\n  color: white;\n  cursor: pointer;\n}\nbutton:hover:not(:disabled) { background: #24553e; }\nbutton:disabled { opacity: 0.5; cursor: not-allowed; }" },
    "Text fields that fill the width of the form, with a visible ring on focus.",
    { code: "input[type=\"text\"],\ntextarea {\n  box-sizing: border-box;\n  width: 100%;\n  font: inherit;\n  padding: 10px;\n  border: 1px solid #ccd5cf;\n  border-radius: 8px;\n}\ninput:focus-visible,\ntextarea:focus-visible {\n  outline: 2px solid #2f6b4f;\n  outline-offset: 2px;\n}" },
    "`accent-color` colours checkboxes and radio buttons without rebuilding them.",
    { code: "input[type=\"checkbox\"],\ninput[type=\"radio\"] {\n  accent-color: #2f6b4f;\n}" },

    "A button is a box with a little padding, a border, round corners and a colour. Change the numbers and see how the look changes.",
    {
      live: {
        label: "A button-like box with padding and round corners",
        parent: "display:flex; justify-content:center; padding:16px; background:var(--surface); border-radius:6px; padding:6px",
        items: [
          [
            "Save",
            "padding:{py}px {px}px; border-radius:{radius}px; border:2px solid var(--brand); background:var(--brand); color:var(--brand-contrast); font-family:inherit; font-size:{size}px; font-weight:600",
          ],
        ],
        controls: [
          { key: "py", label: "padding top and bottom", min: 4, max: 24, step: 2, value: 10, unit: "px" },
          { key: "px", label: "padding left and right", min: 8, max: 48, step: 2, value: 20, unit: "px" },
          { key: "radius", label: "border-radius", min: 0, max: 30, step: 2, value: 6, unit: "px" },
          { key: "size", label: "font-size", min: 12, max: 24, step: 1, value: 16, unit: "px" },
        ],
        code: ".button {\n  padding: {py}px {px}px;\n  border-radius: {radius}px;\n  font-size: {size}px;\n}",
      },
    },

    { heading: "Useful properties" },
    { table: [
        ["Property", "What it does"],
        ["`font: inherit`", "Uses the page font, which controls do not do by default"],
        ["`padding`", "Space inside the control"],
        ["`border`", "The edge. `0` removes it"],
        ["`border-radius`", "Rounds the corners"],
        ["`cursor`", "The mouse pointer, such as `pointer` or `not-allowed`"],
        ["`accent-color`", "Colour of checkboxes, radio buttons and sliders"],
        ["`resize`", "Whether a `textarea` can be resized, such as `vertical`"],
        ["`outline`", "The ring that shows focus"],
        ["`::placeholder`", "A selector for the hint text in a field"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Writing `outline: none` with nothing in its place.",
        "Using the placeholder as the only label. It disappears when the user types. Use `<label>`.",
        "Styling a `div` as a button. A real `<button>` works with the keyboard.",
        "Making field text smaller than 16px. Some phones then zoom in when the field is tapped.",
    ] },
    { note: "Never remove the focus outline without adding another. Keyboard users need it." },
  ],
  code: `<style>
  input, button { font: inherit; padding: 8px 12px; border-radius: 8px; }
  input { border: 1px solid #ccd5cf; }
  input:focus { outline: 2px solid #2f6b4f; }
  button { border: 0; background: #2f6b4f; color: white; cursor: pointer; }
  button:hover { background: #24553e; }
</style>

<input placeholder="Your email">
<button>Subscribe</button>`,
  quiz: [
    ask("What does `cursor: pointer` show?", ["The hand pointer", "A text cursor"], 0, "It signals something can be clicked."),
    ask("Why keep a focus style?", ["So keyboard users see where they are", "To load faster"], 0, "Focus shows the active control."),
    ask("Which property colours a checkbox?", ["`checkbox-color`", "`accent-color`", "`text-color`"], 1, "`accent-color` also works on radio buttons and sliders."),
    ask("Why add `font: inherit` to buttons?", ["Controls do not use the page font by default", "It adds a border", "It disables the button"], 0, "Without it, buttons and fields use the browser's own font."),
  ],
};

export default lesson;
