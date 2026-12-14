import { ask } from "@/content/ask";

const lesson = {
  id: "filters-and-blend",
  title: "Filters and blending",
  minutes: 7,
  body: [
    { definition: "Filters change how an element looks after it is drawn, such as blurring it or turning it grey. Blend modes mix an element's colours with what is behind it." },
    "Photo apps let you blur, brighten and tint pictures. CSS can do the same to any element, with no image editor, and you can still change the effect with hover or a variable.",
    {
      flow: [["Original", "the element, drawn"], ["filter", "blur, grey, bright"], ["Shown on screen", "the changed result"]],
      via: ["goes through", "gives"],
      caption: "A filter is applied after the element is drawn. The page code stays the same.",
    },

    { heading: "Syntax" },
    { syntax: "selector {\n  filter: function(value);\n  backdrop-filter: function(value);\n  mix-blend-mode: mode;\n}" },
    { table: [
        ["Property", "What it does"],
        ["`filter`", "Changes the element and everything inside it"],
        ["`backdrop-filter`", "Changes what is behind the element. The element must be see-through"],
        ["`mix-blend-mode`", "Mixes the element with what is behind it"],
        ["`background-blend-mode`", "Mixes an element's own background layers"],
    ] },

    { heading: "Filter functions" },
    { table: [
        ["Function", "Effect", "Example"],
        ["`blur()`", "Soft edges", "`blur(4px)`"],
        ["`brightness()`", "Lighter or darker. `1` is normal", "`brightness(1.2)`"],
        ["`contrast()`", "Less or more difference between tones", "`contrast(1.4)`"],
        ["`grayscale()`", "Removes colour. `1` is fully grey", "`grayscale(1)`"],
        ["`sepia()`", "An old photo tone", "`sepia(0.6)`"],
        ["`saturate()`", "Stronger or weaker colours", "`saturate(1.5)`"],
        ["`hue-rotate()`", "Shifts all colours around the wheel", "`hue-rotate(90deg)`"],
        ["`drop-shadow()`", "A shadow that follows the shape", "`drop-shadow(0 4px 6px gray)`"],
    ] },
    "You can list several filters in one line. They run from left to right.",

    "These three boxes have a filter on the box around them. Slide the values and see how the filter changes everything inside.",
    {
      live: {
        label: "Three coloured boxes with filters",
        parent: "display:flex; gap:8px; justify-content:center; padding:12px; background:var(--surface); border-radius:6px; filter:blur({blur}px) grayscale({gray}%) hue-rotate({hue}deg) brightness({bright}%)",
        items: [
          ["A", "background:var(--chart-1); color:#fff; border-color:transparent; width:70px; height:60px"],
          ["B", "background:var(--chart-2); color:#fff; border-color:transparent; width:70px; height:60px"],
          ["C", "background:var(--chart-3); color:#fff; border-color:transparent; width:70px; height:60px"],
        ],
        controls: [
          { key: "blur", label: "blur", min: 0, max: 10, step: 1, value: 0, unit: "px" },
          { key: "gray", label: "grayscale", min: 0, max: 100, step: 5, value: 0, unit: "%" },
          { key: "hue", label: "hue-rotate", min: 0, max: 360, step: 15, value: 0, unit: "deg" },
          { key: "bright", label: "brightness", min: 50, max: 150, step: 5, value: 100, unit: "%" },
        ],
        code: ".boxes {\n  filter: blur({blur}px) grayscale({gray}%)\n          hue-rotate({hue}deg) brightness({bright}%);\n}",
      },
    },

    { heading: "When to use them" },
    { list: [
        "To make a picture grey until the mouse is over it.",
        "To blur the page behind a popup or a menu.",
        "To add a shadow to a logo with a see-through background.",
        "To make a frosted glass panel with `backdrop-filter`.",
    ] },

    { heading: "Examples" },
    "A picture that is grey at first and shows its colour on hover. The `transition` makes the change smooth.",
    { code: "img {\n  filter: grayscale(1);\n  transition: filter 0.3s;\n}\n\nimg:hover {\n  filter: grayscale(0);\n}" },
    "`box-shadow` follows the box. `drop-shadow()` follows the real shape, so it works on a see-through logo.",
    { code: ".logo {\n  filter: drop-shadow(0 4px 6px rgb(0 0 0 / 0.3));\n}" },
    "Frosted glass. The panel is a little see-through, and `backdrop-filter` blurs what is behind it.",
    { code: ".glass {\n  background: rgb(255 255 255 / 0.4);\n  backdrop-filter: blur(10px);\n  border-radius: 12px;\n}" },
    {
      layers: ["page picture, behind", "backdrop-filter: blur(10px)", "see-through white panel", "text on top, sharp"],
      caption: "The panel blurs only what is behind it. The text on top stays sharp.",
    },
    "A blend mode mixes the colours. `multiply` makes a darker result, and it is common for putting a colour over a photo.",
    { code: ".tinted {\n  background: url(photo.jpg) center / cover;\n  background-color: #2f6b4f;\n  background-blend-mode: multiply;\n}" },

    { heading: "Common blend modes" },
    { table: [
        ["Mode", "Result"],
        ["`multiply`", "Darker. White disappears, like ink on paper"],
        ["`screen`", "Lighter. Black disappears, like projected light"],
        ["`overlay`", "More contrast. Dark gets darker, light gets lighter"],
        ["`difference`", "Strong, strange colours. Fun for effects"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Using `filter: blur()` on a box with text. The text becomes blurry as well. Use `backdrop-filter` for glass.",
        "Using `backdrop-filter` with a solid background. There is nothing to see through.",
        "Using filters on very large or animated areas on weak phones. They cost speed.",
        "Making text hard to read with a see-through panel. Check the contrast.",
    ] },
    { note: "Filters can add colour or blur, but they cannot fix a bad photo. Keep the effects light." },
  ],
  code: `<style>
  body { font-family: system-ui, sans-serif; margin: 0; }
  .scene {
    height: 220px; display: grid; place-items: center;
    background: linear-gradient(135deg, #2f6b4f 0 35%, #e8a33d 35% 65%, #3b6fb6 65%);
  }
  .glass {
    padding: 16px 28px; border-radius: 12px;
    background: rgb(255 255 255 / 0.35);
    backdrop-filter: blur(8px);
    border: 1px solid rgb(255 255 255 / 0.6);
  }
  .row { display: flex; gap: 8px; padding: 12px; }
  .row div { width: 70px; height: 50px; border-radius: 8px; background: #2f6b4f; color: white; display: grid; place-items: center; font-size: 12px; }
  .a { filter: grayscale(1); } .b { filter: blur(2px); } .c { filter: hue-rotate(120deg); } .d { filter: brightness(1.5); }
</style>

<div class="scene"><div class="glass">Frosted glass</div></div>
<div class="row"><div>Normal</div><div class="a">Grey</div><div class="b">Blur</div><div class="c">Hue</div><div class="d">Bright</div></div>`,
  quiz: [
    ask("Which property blurs what is behind an element?", ["`filter`", "`backdrop-filter`", "`opacity`"], 1, "`backdrop-filter` works on the area behind the element."),
    ask("Why use `drop-shadow()` and not `box-shadow` on a logo?", ["It follows the real shape of the picture", "It is faster", "It works only on text"], 0, "`box-shadow` always makes a rectangle."),
    ask("What does `grayscale(1)` do?", ["Makes the element fully grey", "Makes it half see-through", "Makes it bigger"], 0, "`1` means full, and `0` means none."),
    ask("What does `backdrop-filter` need to be seen?", ["A see-through background", "A solid background", "A border"], 0, "Otherwise the blurred area behind is hidden."),
  ],
};

export default lesson;
