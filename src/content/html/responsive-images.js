import { ask } from "@/content/ask";

const lesson = {
  id: "responsive-images",
  title: "Responsive images",
  minutes: 8,
  body: [
    { definition: "A responsive image is a picture where the browser picks the best file for the visitor's screen." },
    "A big photo looks sharp on a laptop, but it wastes data on a small phone. A tiny photo loads fast, but it looks blurry on a large screen. HTML lets you list several files, and the browser picks one.",
    "There are two tools. `srcset` and `sizes` give the browser several sizes of the same picture and let it choose. `<picture>` lets you choose yourself, for example a different crop on a phone.",

    {
      flow: [
        ["Page", "lists the files"],
        ["Browser", "checks screen and speed"],
        ["One file", "downloaded"]
      ],
      via: ["srcset", "chooses"],
      mark: [2],
      caption: "You list the choices. The browser downloads only one of them."
    },

    { heading: "Syntax" },
    {
      syntax: `<img src="photo-800.jpg"
     srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
     sizes="(min-width: 700px) 50vw, 100vw"
     alt="A red bicycle" width="800" height="600">`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`src`", "The fallback file, for browsers that do not understand `srcset`"],
        ["`srcset`", "A list of files, each with its real width. `400w` means the file is 400 pixels wide"],
        ["`sizes`", "How wide the picture will be on the page, so the browser can pick before the CSS loads"],
        ["`vw`", "A unit that means a percent of the screen width. `50vw` is half the screen"],
      ],
    },

    { heading: "The picture element" },
    "With `<picture>` you decide. The browser reads the `<source>` elements from top to bottom and uses the first one that matches. The `<img>` inside is always required. It is the fallback, and it shows the picture.",
    {
      syntax: `<picture>
  <source media="(min-width: 700px)" srcset="wide.jpg">
  <source type="image/webp" srcset="photo.webp">
  <img src="photo.jpg" alt="A red bicycle" width="800" height="600">
</picture>`,
    },
    {
      table: [
        ["Attribute on `<source>`", "Use it to"],
        ["`media`", "Choose by screen size, for a wider or tighter crop"],
        ["`type`", "Choose by file format, such as `image/webp` or `image/avif`"],
        ["`srcset`", "Name the file (or files) to use"],
      ],
    },

    { heading: "Load pictures later" },
    "Add `loading=\"lazy\"` to a picture far down the page. The browser then waits until the visitor scrolls near it. Do not use it for the first big picture at the top, because that one should load at once.",
    "Always give `width` and `height` too. The browser then keeps the right space, and the page does not jump when the picture arrives.",

    { heading: "When to use which" },
    {
      list: [
        "Same picture, different sizes: `srcset` with `sizes`.",
        "A different crop or picture for phones: `<picture>` with `media`.",
        "A modern format with a fallback: `<picture>` with `type`.",
        "A small icon or logo that never changes size: a plain `<img>` (or an SVG).",
      ],
    },

    { heading: "Examples" },
    "Here the sources are tiny pictures drawn inside the code, so you can try this without any files. Make the preview wider to see the big one.",
    {
      code: `<picture>
  <source media="(min-width: 400px)"
    srcset="data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27360%27%20height=%2780%27%3E%3Crect%20width=%27360%27%20height=%2780%27%20fill=%27%2314452f%27/%3E%3Ctext%20x=%2716%27%20y=%2750%27%20font-size=%2726%27%20fill=%27white%27%3EWide%20picture%3C/text%3E%3C/svg%3E">
  <img alt="Shows which picture was chosen" width="200" height="80"
    src="data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27200%27%20height=%2780%27%3E%3Crect%20width=%27200%27%20height=%2780%27%20fill=%27%23bfe3c8%27/%3E%3Ctext%20x=%2716%27%20y=%2750%27%20font-size=%2722%27%3ESmall%20picture%3C/text%3E%3C/svg%3E">
</picture>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `w` numbers that are not the real width of the file. The browser trusts them.",
        "Leaving out `sizes`. The browser then thinks the picture fills the whole screen and may download too much.",
        "Leaving out the `<img>` inside `<picture>`. Nothing is shown without it.",
        "Forgetting `alt`. Put it on the `<img>`, not on the `<source>`.",
        "Using `loading=\"lazy\"` on the first picture at the top of the page. It then appears late.",
      ],
    },
    { note: "The browser may choose a different file from the one you expect. It also thinks about screen sharpness and the connection speed. That is a feature, not a bug." },
  ],
  code: `<p>Widen or narrow the preview to see the picture change.</p>
<picture>
  <source media="(min-width: 400px)"
    srcset="data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27360%27%20height=%2780%27%3E%3Crect%20width=%27360%27%20height=%2780%27%20fill=%27%2314452f%27/%3E%3Ctext%20x=%2716%27%20y=%2750%27%20font-size=%2726%27%20fill=%27white%27%3EWide%20picture%3C/text%3E%3C/svg%3E">
  <img alt="Shows which picture was chosen" width="200" height="80"
    src="data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27200%27%20height=%2780%27%3E%3Crect%20width=%27200%27%20height=%2780%27%20fill=%27%23bfe3c8%27/%3E%3Ctext%20x=%2716%27%20y=%2750%27%20font-size=%2722%27%3ESmall%20picture%3C/text%3E%3C/svg%3E">
</picture>`,
  quiz: [
    ask("What does `400w` in `srcset` mean?", ["The picture is 400 words long", "The file is 400 pixels wide", "Use it only below 400 pixels"], 1, "It is the real width of that file."),
    ask("Which tool lets YOU choose a different picture for phones?", ["`<picture>` with `<source media>`", "`loading=\"lazy\"`", "`alt`"], 0, "`<source>` with `media` matches a screen size."),
    ask("Which element inside `<picture>` is always required?", ["`<source>`", "`<img>`", "`<figure>`"], 1, "The `<img>` is the fallback and it shows the picture."),
    ask("Where should you NOT use `loading=\"lazy\"`?", ["On pictures far down the page", "On the big picture at the top", "On pictures in a long list"], 1, "The first picture should load right away."),
  ],
};

export default lesson;
