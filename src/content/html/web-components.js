import { ask } from "@/content/ask";

const lesson = {
  id: "web-components",
  title: "Web components",
  minutes: 10,
  body: [
    { definition: "A web component is your own HTML tag, such as `<user-card>`, with its own look and behaviour, built into the browser. No library is needed." },
    "HTML has a fixed list of tags. A custom element lets you add your own. You write a JavaScript class, give it a name, and from then on you can use it like any other tag, as many times as you want.",
    "Web components stand on three ideas: custom elements (your own tag), the shadow DOM (a private place for its HTML and CSS) and templates with slots (the places where the user's content goes).",

    {
      layers: [
        "Your page: `<user-card>Amina</user-card>`",
        "Custom element: the class that runs when the tag is used",
        "Shadow DOM: private HTML and CSS inside the tag",
        "`<slot>`: the hole where \"Amina\" is shown"
      ],
      caption: "The page sees one tag. Inside, the component keeps its own styles, and the text you write between the tags fills the slot."
    },

    { heading: "Syntax" },
    {
      syntax: `class UserCard extends HTMLElement {
  connectedCallback() {
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<p>Hello, <slot></slot>!</p>";
  }
}
customElements.define("user-card", UserCard);`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`extends HTMLElement`", "Your class is a kind of HTML element"],
        ["`connectedCallback()`", "Runs when the tag is added to the page"],
        ["`attachShadow({ mode: \"open\" })`", "Makes a private area inside the tag. Its CSS does not leak out and the page's CSS does not leak in"],
        ["`<slot>`", "A hole that shows whatever the user writes between the tags"],
        ["`customElements.define(name, class)`", "Registers the tag. The name must contain a dash, such as `user-card`"],
      ],
    },

    { heading: "When to use it" },
    {
      list: [
        "A small piece you use many times: a card, a rating, a button with its own style.",
        "A piece that must look the same on any page, whatever the page's CSS says.",
        "A piece you want to share between projects, even ones that use different frameworks.",
        "Not for a big app. A framework such as React is easier there.",
      ],
    },

    { heading: "Examples" },
    "A card with a slot. The shadow DOM holds its own style, so the page's styles cannot change it.",
    {
      code: `<style>p { color: red; }</style>

<user-card>Amina</user-card>
<user-card>Bilal</user-card>
<p>This normal paragraph is red.</p>

<script>
  class UserCard extends HTMLElement {
    connectedCallback() {
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML =
        "<style>p { border: 1px solid #14452f; padding: 8px; border-radius: 6px; }</style>" +
        "<p>Hello, <slot></slot>!</p>";
    }
  }
  customElements.define("user-card", UserCard);
</script>`,
    },
    "A component can take an attribute. Here `name=\"Chen\"` is read inside the class.",
    {
      code: `<hello-tag name="Chen"></hello-tag>

<script>
  class HelloTag extends HTMLElement {
    connectedCallback() {
      this.textContent = "Hello, " + this.getAttribute("name") + "!";
    }
  }
  customElements.define("hello-tag", HelloTag);
</script>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "A tag name without a dash, such as `card`. The browser refuses it. Use `my-card`.",
        "Trying to define the same name twice. It causes an error.",
        "Expecting the page's CSS to style the inside of a shadow DOM. It does not reach in. The styles must be inside the component.",
        "Reading the attributes in the `constructor`. They may not exist yet. Use `connectedCallback`.",
        "Putting a user's text into `innerHTML`. Use `textContent`.",
      ],
    },
    { note: "Browsers built the custom element and shadow DOM parts into the standard, so they work in every modern browser. In the first example, the red paragraph rule from the page does not touch the card." },
  ],
  code: `<user-card>Amina</user-card>
<user-card>Bilal</user-card>

<script>
  class UserCard extends HTMLElement {
    connectedCallback() {
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML =
        "<style>p { border: 1px solid #14452f; padding: 8px; border-radius: 6px; }</style>" +
        "<p>Hello, <slot></slot>!</p>";
    }
  }
  customElements.define("user-card", UserCard);
</script>`,
  quiz: [
    ask("Which name is allowed for a custom element?", ["`card`", "`user-card`", "`UserCard`"], 1, "The name must contain a dash and be in lower case."),
    ask("What does the shadow DOM give a component?", ["A private place for its HTML and CSS", "A faster internet", "A dark theme"], 0, "Its styles do not leak out and the page's styles do not leak in."),
    ask("What is a `<slot>` for?", ["To load a script", "To show the content written between the tags", "To make a list"], 1, "The text between `<user-card>` and `</user-card>` appears in the slot."),
    ask("When does `connectedCallback()` run?", ["When the tag is added to the page", "When the page is closed", "Every second"], 0, "It runs once the element is placed in the page."),
  ],
};

export default lesson;
