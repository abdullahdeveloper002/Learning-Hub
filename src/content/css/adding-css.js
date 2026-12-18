import { ask } from "@/content/ask";

const lesson = {
  id: "adding-css",
  title: "Adding CSS",
  minutes: 8,
  body: [
    { definition: "Adding CSS means connecting style rules to an HTML page, so the browser knows how to show it." },
    "A CSS rule has a selector and declarations: `p { color: green; }`.",
    "You can add CSS inline with the `style` attribute, inside a `<style>` block, or in a separate `.css` file linked from the head.",

    { heading: "Syntax" },
    { syntax: "<link rel=\"stylesheet\" href=\"file.css\">\n\n<style>\n  selector { property: value; }\n</style>\n\n<p style=\"property: value;\">Text</p>" },
    { table: [
        ["Method", "Where you write it", "What it styles"],
        ["External", "A `.css` file, joined with `<link>`", "Every page that links the file"],
        ["Internal", "A `<style>` block, usually in `<head>`", "Only that page"],
        ["Inline", "The `style` attribute of a tag", "Only that element"],
    ] },
    "In the `<link>` tag, `rel=\"stylesheet\"` says what the file is, and `href` says where to find it.",

    { heading: "Which one wins" },
    "An inline style is the strongest of the three. It overrides rules from an external file and from a `<style>` block, unless a rule is marked `!important`.",
    "Between a file and a `<style>` block neither is stronger. If two rules with the same selector set the same property, the one the browser reads later wins.",
    { flow: ["Browser default", "File or <style>", "style attribute"], caption: "Each step overrides the one before it." },
    { heading: "When to use each way" },
    { list: [
        "Use an external file for almost every real website. You edit one file and all pages change.",
        "Use a `<style>` block for a single page, a quick test or practice.",
        "Use inline styles rarely, for example when a script must set a value on one element.",
    ] },

    { heading: "Examples" },
    "An external file contains only CSS rules, with no `<style>` tags around them.",
    { code: "/* style.css */\nbody {\n  font-family: system-ui, sans-serif;\n}\n\np {\n  color: #2f6b4f;\n}" },
    "The HTML page links that file inside `<head>`. All paragraphs on the page then become green.",
    { code: "<head>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <p>I am styled by style.css.</p>\n</body>" },
    "An inline style has no selector and no braces. Only this one paragraph turns brown.",
    { code: "<p style=\"color: #8a3b12; font-weight: bold;\">Only me.</p>" },

    { heading: "Comments and imports" },
    { table: [
        ["Written", "What it does"],
        ["`/* note */`", "A comment. The browser ignores it. It can cover several lines"],
        ["`@import url(\"other.css\");`", "Loads another CSS file from inside CSS. It must come before your style rules"],
    ] },

    { heading: "Common mistakes" },
    { list: [
        "Writing the wrong path in `href`. The page then shows with no styles.",
        "Putting `<style>` tags inside a `.css` file.",
        "Using `// text` as a comment. CSS does not support it, and it can break the rule that follows.",
        "Using inline styles everywhere. They are hard to change and they override your style rules.",
    ] },
    { heading: "Practice" },
    { list: [
        "Make an element with `id=\"head\"` and give it a background colour with an inline style.",
        "Remove the inline style and set the colour for `#head` in a `<style>` block.",
        "Move the same rule into a `.css` file and link it. Check that all three ways work.",
        "Use all three at once with three different colours. Which colour do you see, and why?",
    ] },
    { note: "When two rules are equally strong, the one written last wins." },
  ],
  code: `<style>
  /* This is a CSS comment */
  p { color: #2e8b57; }
  p { font-weight: bold; }
</style>

<p>I am green and bold.</p>
<p style="color: #c2570c">My inline style wins.</p>`,
  quiz: [
    ask("Which part chooses the elements?", ["The selector", "The value"], 0, "The selector comes before the braces."),
    ask("How is a CSS comment written?", ["`// like this`", "`/* like this */`"], 1, "CSS only has the `/* */` form."),
    ask("Which way is best for styling many pages?", ["Inline styles", "A `<style>` block in each page", "One external `.css` file"], 2, "All the pages link the same file, so one edit changes them all."),
    ask("Which tag connects a CSS file to a page?", ["`<link>`", "`<css>`", "`<script>`"], 0, "Use `<link rel=\"stylesheet\" href=\"style.css\">` inside `<head>`."),
  ],
};

export default lesson;
