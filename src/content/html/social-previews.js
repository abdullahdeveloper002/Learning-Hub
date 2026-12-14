import { ask } from "@/content/ask";

const lesson = {
  id: "social-previews",
  title: "Social sharing previews",
  minutes: 7,
  body: [
    { definition: "Open Graph tags are `<meta>` tags in the head that tell chat apps and social sites which title, text and picture to show when your link is shared." },
    "When you paste a link into a chat, a small card often appears with a picture, a title and a line of text. The chat app did not guess it. It visited your page, read a few `<meta>` tags in the `<head>`, and built the card from them.",
    "The most common set of tags is called Open Graph. Facebook started it, and now almost every app reads it. Without these tags, the app guesses, and the card is often plain or wrong.",

    {
      sequence: {
        actors: ["Chat app", "Your page"],
        steps: [
          ["Chat app", "Your page", "Request the link"],
          ["Your page", "Chat app", "HTML with og: meta tags", "reply"],
          ["Chat app", "Chat app", "Build the preview card"]
        ]
      },
      caption: "The app reads the tags once, then shows a card with your title, text and picture."
    },

    { heading: "Syntax" },
    {
      syntax: `<meta property="og:title" content="Chess for beginners">
<meta property="og:description" content="Learn how each piece moves.">
<meta property="og:image" content="https://example.com/chess.png">
<meta property="og:url" content="https://example.com/chess">`,
    },
    {
      table: [
        ["Tag", "What it sets"],
        ["`og:title`", "The title on the card"],
        ["`og:description`", "One or two short lines under the title"],
        ["`og:image`", "The picture. Use the full web address, not a file path"],
        ["`og:url`", "The main address of the page"],
        ["`og:type`", "The kind of page, such as `website` or `article`"],
        ["`twitter:card`", "Asks for a large picture card (`summary_large_image`) on X (Twitter)"],
      ],
    },
    "Note that Open Graph tags use `property`, not `name`. The page `description` from the SEO lesson still matters for search results. Open Graph is only for sharing.",

    { heading: "When to use them" },
    {
      list: [
        "On every page that people may share: a blog post, a product, a course page.",
        "Give each page its own title and picture, so shared links do not all look the same.",
        "A good picture is about 1200 by 630 pixels, so it is sharp and not cut off.",
      ],
    },

    { heading: "Examples" },
    "A page with its tags. The script below reads them back and builds a small preview card, a bit like the chat app does.",
    {
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Chess for beginners</title>
  <meta property="og:title" content="Chess for beginners">
  <meta property="og:description" content="Learn how each piece moves.">
  <meta property="og:type" content="article">
</head>
<body>
  <div id="card" style="border:1px solid #999; border-radius:8px; padding:12px; max-width:260px"></div>
  <script>
    const get = (name) => document.querySelector('meta[property="' + name + '"]').content;
    document.getElementById("card").innerHTML =
      "<strong>" + get("og:title") + "</strong><br>" + get("og:description");
  </script>
</body>
</html>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `name=\"og:title\"` instead of `property=\"og:title\"`.",
        "A picture address that starts with `/images/...`. Apps need the full address, with `https://`.",
        "Changing the tags and not seeing a change. Chat apps remember the old card for a while. Most have a tool to refresh it.",
        "A very long title or text. It gets cut off.",
      ],
    },
    { note: "You cannot see these tags on the page. They are only for programs that read your HTML." },
  ],
  code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Chess for beginners</title>
  <meta property="og:title" content="Chess for beginners">
  <meta property="og:description" content="Learn how each piece moves.">
</head>
<body>
  <div id="card" style="border:1px solid #999; border-radius:8px; padding:12px; max-width:260px"></div>
  <script>
    const get = (name) => document.querySelector('meta[property="' + name + '"]').content;
    document.getElementById("card").innerHTML =
      "<strong>" + get("og:title") + "</strong><br>" + get("og:description");
  </script>
</body>
</html>`,
  quiz: [
    ask("Where do Open Graph tags go?", ["In the `<body>`", "In the `<head>`", "In a CSS file"], 1, "They are `<meta>` tags, so they belong in the head."),
    ask("Which attribute do `og:` tags use?", ["`name`", "`property`", "`id`"], 1, "Open Graph uses `property=\"og:title\"`."),
    ask("What should the `og:image` address look like?", ["A full address with `https://`", "Only the file name", "A path like `../image.png`"], 0, "The app is not on your site, so it needs the full address."),
    ask("Who reads these tags?", ["Only the visitor", "Chat apps and social sites", "The CSS engine"], 1, "They build the preview card from them."),
  ],
};

export default lesson;
