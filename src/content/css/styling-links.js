import { ask } from "@/content/ask";

const lesson = {
  id: "styling-links",
  title: "Styling links",
  minutes: 7,
  body: [
    { definition: "Styling links means changing how `a` elements look, both normally and in states such as hover, focus and visited." },
    "A new link is blue and underlined, and a visited one is purple. You can change all of this, but people must still see at a glance what is a link. They must also see which link they are on when they use the keyboard.",
    {
      flow: [[":link", "not visited"], [":visited", "visited before"], [":hover", "mouse over it"], [":focus-visible", "Tab key on it"], [":active", "being pressed"]],
      via: ["then", "then", "then", "then"],
      caption: "Write the link states in this order. If two rules are equally strong, the later one wins.",
    },

    { heading: "Syntax" },
    { syntax: "a:state {\n  color: color;\n  text-decoration: line style color thickness;\n  text-underline-offset: length;\n}" },
    { table: [
        ["Part", "What it means"],
        ["`a`", "The link element"],
        ["`:state`", "Optional. `link`, `visited`, `hover`, `focus-visible` or `active`"],
        ["`color`", "The colour of the link text"],
        ["`text-decoration`", "The line: such as `underline` or `none`, plus its look"],
        ["`text-underline-offset`", "The gap between the text and the underline"],
    ] },

    { heading: "When to style links" },
    { list: [
        "To match link colours to the colours of your site.",
        "To make a menu of links look clean.",
        "To show clearly which link the mouse or keyboard is on.",
        "To make one important link look like a button.",
    ] },

    { heading: "Examples" },
    "Links in the text keep their underline, which becomes thicker on hover. The offset makes it easier to read.",
    { code: "a {\n  color: #2f6b4f;\n  text-underline-offset: 3px;\n}\na:hover {\n  text-decoration-thickness: 3px;\n}" },
    "Keyboard users get a strong outline around the link that has focus.",
    { code: "a:focus-visible {\n  outline: 3px solid #b45309;\n  outline-offset: 2px;\n}" },
    "A link in a menu becomes a larger block. It is easier to tap with a finger.",
    { code: "nav a {\n  display: block;\n  padding: 12px 16px;\n  text-decoration: none;\n}\nnav a:hover,\nnav a:focus-visible {\n  background: #e8f1ec;\n}" },

    { heading: "Link states" },
    { table: [
        ["State", "When it applies"],
        ["`a:link`", "A link that has not been visited"],
        ["`a:visited`", "A link the browser has already opened"],
        ["`a:hover`", "While the mouse is over it"],
        ["`a:focus-visible`", "When it has focus that should be shown, such as after the Tab key"],
        ["`a:active`", "While it is being pressed"],
    ] },
    "Write them in the order of the table. When two rules are equally strong, the later one wins. For privacy, `:visited` can change colours only, not size or other things.",

    { heading: "Common mistakes" },
    { list: [
        "Writing `a:hover` before `a:visited`. A visited link then shows no hover colour.",
        "Using `outline: none` with nothing in its place. Keyboard users get lost.",
        "Removing the underline from links inside a paragraph, so only colour marks them. Some people cannot see the difference.",
        "Putting important information in a hover style only. Touch screens have no real hover.",
        "Styling a link button with just `.button`. `a:visited` is stronger and changes its colour. Write `a.button`.",
    ] },
    { heading: "Practice" },
    { list: [
        "Remove the underlines from the menu links of your page layout, and show an underline or a background on hover and focus instead.",
        "Give links four different looks with `:link`, `:visited`, `:hover` and `:active`.",
    ] },
    { note: "Use a link to go somewhere and a `button` to do something, even if they look the same." },
  ],
  code: `<style>
  a { color: #2e8b57; text-underline-offset: 3px; }
  a:visited { color: #5b4a8a; }
  a:hover { text-decoration-thickness: 3px; }
  a:focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }
  a:active { color: #b3261e; }

  a.button {
    display: inline-block;
    padding: 10px 18px;
    border-radius: 6px;
    background: #2f6b4f;
    color: white;
    text-decoration: none;
  }
  a.button:hover { background: #24553e; }
</style>

<p>Read the <a href="#guide">beginner guide</a> first.</p>
<p><a class="button" href="#start">Start learning</a></p>
<p>Click here, then press Tab.</p>`,
  quiz: [
    ask("Which order of link states works well?", ["`:hover`, `:link`, `:active`, `:visited`", "`:active`, `:hover`, `:visited`, `:link`", "`:link`, `:visited`, `:hover`, `:active`"], 2, "Later rules win, so the pressed state goes last."),
    ask("Which shows an outline mainly for keyboard users?", ["`a:focus-visible`", "`a:visited`", "`a:link`"], 0, "The browser shows it when focus should be visible."),
    ask("Which property moves the underline away from the text?", ["`text-underline-offset`", "`text-indent`", "`line-height`"], 0, "A small offset such as `3px` is common."),
    ask("What can `a:visited` change?", ["The size of the link", "Mainly colours", "The width and padding"], 1, "Browsers limit it so sites cannot learn your history."),
  ],
};

export default lesson;
