import { ask } from "@/content/ask";

const lesson = {
  id: "backgrounds",
  title: "Backgrounds",
  minutes: 10,
  body: [
    { definition: "A background is the colour or picture painted behind an element's content and padding." },
    "`background-color` fills a box. `background-image` puts a picture behind the content.",

    { heading: "Syntax" },
    { syntax: "selector {\n  background-color: colour;\n  background-image: url(\"picture.jpg\");\n  background-repeat: repeat-value;\n  background-position: position;\n  background-size: size;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`colour`", "Fills the box. It also shows where the picture does not cover"],
        ["`url()`", "The address of the picture"],
        ["`repeat-value`", "Whether the picture is tiled"],
        ["`position`", "Where the picture sits, such as `center`"],
        ["`size`", "How big the picture is drawn"],
    ] },

    { heading: "When to use backgrounds" },
    { list: [
        "To mark out a section, a card or a highlighted word with colour.",
        "To place a large photo behind a title.",
        "To repeat a small pattern across an area.",
        "For decoration. A picture that carries information belongs in an `<img>` tag with `alt` text.",
    ] },

    { heading: "Examples" },
    "A photo that fills the banner, stays centred and appears once. The colour shows while the picture loads.",
    { code: ".banner {\n  height: 240px;\n  background-color: #1f3d2e;\n  background-image: url(\"hills.jpg\");\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n}" },
    "The `background` shorthand writes the same thing in one line. The size comes after the position, with a `/` between them.",
    { code: ".banner {\n  height: 240px;\n  background: #1f3d2e url(\"hills.jpg\") center / cover no-repeat;\n}" },
    "A gradient is a picture made by CSS. This box blends from dark green at the top to light green at the bottom.",
    { code: ".fade {\n  height: 120px;\n  background-image: linear-gradient(#2f6b4f, #e8f1ec);\n}" },

    "A picture repeats across and down until the box is full. `background-repeat` can limit that to one direction.",
    { code: "body {\n  background-image: url(\"star.png\");\n  background-repeat: repeat-x; /* one row. repeat-y makes one column */\n}" },
    "`background-position` sets where the picture starts, and `background-attachment: fixed` stops it from moving when the page scrolls. Some phone browsers ignore `fixed`.",
    { code: ".hero {\n  height: 300px;\n  background-image: url(\"hills.jpg\");\n  background-repeat: no-repeat;\n  background-position: left top;\n  background-attachment: fixed;\n}" },

    { heading: "Size of the picture" },
    { table: [
        ["Written", "Result"],
        ["`background-size: auto;`", "The picture keeps its own size (the default)"],
        ["`background-size: cover;`", "Fills the whole box. Parts of the picture may be cut off"],
        ["`background-size: contain;`", "The whole picture shows. Some of the box may stay empty"],
        ["`background-size: 200px;`", "200px wide. The height is worked out to keep the shape"],
        ["`background-size: 200px 100px;`", "Exactly this width and height"],
    ] },

    { heading: "The shorthand, part by part" },
    "`background` can set the colour, picture, repeat, attachment and position in one line.",
    { code: ".box {\n  background: red url(\"star.png\") no-repeat fixed right top;\n}" },
    { flow: ["colour: red", "image: url()", "repeat: no-repeat", "attachment: fixed", "position: right top"], caption: "The five parts of the shorthand above." },
    "You can leave parts out, and they go back to their default values. The parts may come in almost any order. The one rule is that a size must follow the position with a `/`, as in `center / cover`.",
    "The picture here is a small circle. Change how it repeats, where it sits and how big it is drawn.",
    {
      live: {
        label: "A box with a small picture as its background",
        parent: "height:150px; border-radius:6px; background-color:var(--brand-soft); background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Ccircle cx='20' cy='20' r='14' fill='%232f6b4f'/%3E%3C/svg%3E\"); background-repeat:{repeat}; background-position:{pos}; background-size:{size}",
        items: [],
        controls: [
          {
            key: "repeat",
            label: "background-repeat",
            options: ["repeat", "no-repeat", "repeat-x", "repeat-y", "space", "round"],
          },
          {
            key: "pos",
            label: "background-position",
            options: ["center", "top left", "top right", "bottom left", "bottom right"],
          },
          { key: "size", label: "background-size", options: ["auto", "cover", "contain", "20px", "80px"] },
        ],
        code: ".box {\n  background-image: url(\"circle.svg\");\n  background-repeat: {repeat};\n  background-position: {pos};\n  background-size: {size};\n}",
      },
    },

    { heading: "Properties and values" },
    { table: [
        ["Property", "Common values", "What it does"],
        ["`background-color`", "Any colour, `transparent`", "Fills the box"],
        ["`background-image`", "`url()`, `linear-gradient()`, `none`", "Sets one or more pictures"],
        ["`background-repeat`", "`repeat`, `no-repeat`, `repeat-x`, `repeat-y`", "Tiles the picture. The default is `repeat`"],
        ["`background-position`", "`center`, `top right`, `50% 20%`", "Places the picture. The default is top left"],
        ["`background-size`", "`auto`, `cover`, `contain`, `200px`", "Sizes the picture"],
        ["`background-attachment`", "`scroll`, `fixed`", "`fixed` holds the picture still against the window"],
        ["`background`", "Several of the above", "Shorthand for all of them"],
    ] },
    "`cover` fills the whole box and may crop the picture. `contain` shows the whole picture and may leave empty space.",

    { heading: "Common mistakes" },
    { list: [
        "Giving an empty box no height. It is 0px tall, so you cannot see its background.",
        "Writing a wrong path. In a `.css` file, the path starts from the folder of that file.",
        "Using the `background` shorthand after `background-size`. The shorthand resets it.",
        "Putting text on a busy photo, where it is hard to read.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make a `div` with a set width and height and give it a background picture.",
        "Make a tall box with a background that stays still while the page scrolls.",
        "Write the `background` shorthand with some parts left out and check that it still works.",
        "Try `cover` and `contain` on the same box and compare them.",
    ] },
    { note: "To make text readable on a photo, add a see-through dark layer: `linear-gradient(rgb(0 0 0 / 0.5), rgb(0 0 0 / 0.5)), url(\"hills.jpg\")`." },
  ],
  code: `<style>
  .panel { background-color: #1f3d2e; color: white; padding: 32px; }
  .dots {
    height: 90px;
    background-color: #f1f4f2;
    background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16'><circle cx='8' cy='8' r='3' fill='%232f6b4f'/></svg>");
  }
</style>

<div class="panel">A solid colour</div>
<div class="dots"></div>`,
  quiz: [
    ask("Which value fills the whole box with a picture?", ["`cover`", "`contain`"], 0, "`contain` shows the whole picture, maybe leaving gaps."),
    ask("What stops a picture repeating?", ["`background-size: none`", "`background-repeat: no-repeat`"], 1, "Pictures tile by default."),
    ask("What is the default for `background-repeat`?", ["`repeat`", "`no-repeat`", "`repeat-x`"], 0, "A small picture is tiled unless you say otherwise."),
    ask("Where should a picture with important information go?", ["In `background-image`", "In `background-color`", "In an `<img>` tag"], 2, "An `<img>` can have `alt` text for people who cannot see it."),
  ],
};

export default lesson;
