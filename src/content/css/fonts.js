import { ask } from "@/content/ask";

const lesson = {
  id: "fonts",
  title: "Fonts",
  minutes: 9,
  body: [
    { definition: "A font is the design of the letters, and CSS font properties choose that design and set its size, thickness and style." },
    "`font-family` takes a list. The browser uses the first one it has, so end with a general family.",

    { heading: "Syntax" },
    { syntax: "selector {\n  font-family: \"First Choice\", second-choice, generic-family;\n  font-size: size;\n  font-weight: weight;\n  line-height: number;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`\"First Choice\"`", "The font you want most. Use quotes when the name has spaces"],
        ["`second-choice`", "A backup if the first is missing"],
        ["`generic-family`", "A general type such as `serif` or `sans-serif`. No quotes"],
        ["`size`", "How big the text is, such as `1rem`"],
        ["`weight`", "How thick the letters are"],
        ["`number`", "Line height as a multiple of the font size"],
    ] },

    { heading: "Generic families" },
    { table: [
        ["Family", "Looks like"],
        ["`serif`", "Letters with small strokes at the ends, as in many books"],
        ["`sans-serif`", "Plain letters without those strokes"],
        ["`monospace`", "Every character has the same width, used for code"],
        ["`cursive`", "Like handwriting"],
        ["`system-ui`", "The font the device uses for its own screens"],
    ] },

    "A family is one particular font, such as `Georgia`. A generic family is a whole group of similar fonts: just as the word fruit can mean any fruit, `serif` can mean any serif font.",
    { flow: ["Poppins?", "Arial?", "any sans-serif"], caption: "For font-family: Poppins, Arial, sans-serif the browser uses the first font it can." },

    { heading: "Web safe fonts" },
    "Web safe fonts are fonts that are already installed on most computers, so nothing has to be downloaded. No font is on every device, so still finish the list with a generic family.",
    { table: [
        ["Web safe font", "Generic family"],
        ["Arial, Verdana, Tahoma, Trebuchet MS", "`sans-serif`"],
        ["Georgia, Times New Roman", "`serif`"],
        ["Courier New", "`monospace`"],
    ] },

    { heading: "Google Fonts" },
    "Google Fonts is a free library of web fonts. To use one:",
    { list: [
        "Open fonts.google.com and choose a font.",
        "Choose the styles you want and copy the code the site gives you.",
        "Paste the `<link>` lines inside the `<head>` of your HTML, or the `@import` line at the very top of your CSS file.",
        "Use the font's name in `font-family`.",
    ] },
    { code: "<link href=\"https://fonts.googleapis.com/css2?family=Baloo+Bhai+2&display=swap\" rel=\"stylesheet\">\n\n<style>\n  footer {\n    font-family: \"Baloo Bhai 2\", sans-serif;\n  }\n</style>" },
    { heading: "When to set fonts" },
    { list: [
        "Set a family and line height once on `body`. The rest of the page inherits them.",
        "Use a different family or weight to make headings stand out.",
        "Use `monospace` for code.",
        "Load a web font when your design needs a font that devices may not have.",
    ] },

    { heading: "Examples" },
    "The whole page uses the device's own font, with comfortable space between lines.",
    { code: "body {\n  font-family: system-ui, sans-serif;\n  line-height: 1.6;\n}" },
    "`@font-face` loads a font file and gives it a name. `font-display: swap` shows a backup font while it loads.",
    { code: "@font-face {\n  font-family: \"My Font\";\n  src: url(\"my-font.woff2\") format(\"woff2\");\n  font-display: swap;\n}\n\nh1 { font-family: \"My Font\", sans-serif; }" },
    "The `font` shorthand writes weight, size, line height and family in one line. Size and family are required.",
    { code: ".intro {\n  font: 700 1.25rem/1.4 Georgia, serif;\n}" },

    "Pick a font family and change the other font properties. Every browser has its own font for `serif`, `sans-serif` and `monospace`, so your screen may look a little different from someone else's.",
    {
      live: {
        label: "A sentence in a font you can change",
        parent: "font-family:{family}; font-size:{size}px; font-weight:{weight}; font-style:{style}; color:var(--foreground); padding:12px; background:var(--surface); border-radius:6px; padding:6px",
        items: [
          [
            "The quick brown fox jumps over the lazy dog.",
            "display:block; border:none; background:transparent; color:inherit; font-family:inherit; font-size:inherit; min-height:0; padding:0; place-items:normal; text-align:inherit",
          ],
        ],
        controls: [
          {
            key: "family",
            label: "font-family",
            options: ["serif", "sans-serif", "monospace", "cursive", "system-ui"],
          },
          { key: "size", label: "font-size", min: 12, max: 40, step: 1, value: 22, unit: "px" },
          { key: "weight", label: "font-weight", options: ["400", "700"] },
          { key: "style", label: "font-style", options: ["normal", "italic"] },
        ],
        code: "p {\n  font-family: {family};\n  font-size: {size}px;\n  font-weight: {weight};\n  font-style: {style};\n}",
      },
    },

    { heading: "Font properties" },
    { table: [
        ["Property", "What it sets", "Common values"],
        ["`font-family`", "Which font", "`Georgia, serif`"],
        ["`font-size`", "How big", "`1rem`, `1.5rem`, `18px`"],
        ["`font-weight`", "How thick", "`normal` (400), `bold` (700), `100` to `900`"],
        ["`font-style`", "Upright or slanted", "`normal`, `italic`"],
        ["`font-variant`", "Small capital letters", "`normal`, `small-caps`"],
        ["`line-height`", "Space between lines", "`1.5`, `1.2` for headings"],
        ["`letter-spacing`", "Space between letters", "`0.05em`, `-0.02em`"],
        ["`font`", "Several of these at once", "`italic 1rem/1.5 serif`"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Ending the list without a generic family.",
        "Putting quotes around `sans-serif`. It is then read as the name of a font.",
        "Asking for a weight the font does not have. The browser uses another weight or fakes it.",
        "Loading many fonts and weights, which makes the page slow.",
    ] },
    { heading: "Practice" },
    { list: [
        "Add a footer to your page layout and give it the Google Font `Baloo Bhai 2`.",
        "Make all the text in the footer uppercase with `text-transform: uppercase`.",
        "Try `font-style: italic` and `font-variant: small-caps` on a heading.",
    ] },
    { note: "A `line-height` without a unit, such as `1.5`, grows with each element's own font size." },
  ],
  code: `<style>
  body { font-family: Georgia, "Times New Roman", serif; line-height: 1.7; }
  h2 { font-family: system-ui, sans-serif; font-weight: 800; letter-spacing: -0.02em; }
</style>

<h2>A bold sans-serif heading</h2>
<p>This paragraph uses a serif font with comfortable line spacing, which makes longer text easier to read.</p>`,
  quiz: [
    ask("Why list several fonts?", ["A backup if one is missing", "To use them all at once"], 0, "The browser picks the first available."),
    ask("Which property sets thickness?", ["`font-size`", "`font-weight`"], 1, "400 is normal, 700 is bold."),
    ask("Which is a generic font family?", ["`Georgia`", "`Arial`", "`monospace`"], 2, "`monospace` is a general type that every browser has."),
    ask("What does `font-style: italic` do?", ["Slants the text", "Makes the text thicker", "Underlines the text"], 0, "Thickness is set by `font-weight`."),
  ],
};

export default lesson;
