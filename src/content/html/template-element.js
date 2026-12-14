import { ask } from "@/content/ask";

const lesson = {
  id: "template-element",
  title: "The template element",
  minutes: 7,
  body: [
    { definition: "A `<template>` holds a piece of HTML that the browser keeps but does not show. You copy it with JavaScript whenever you need it." },
    "Sometimes the page needs the same small piece again and again: a row in a list, a card, a comment. Writing it as a long string in JavaScript is messy. A `<template>` lets you write it as normal HTML instead.",
    "The content inside is inactive. Images inside do not load, scripts inside do not run, and nothing is drawn. It waits until you make a copy and place it on the page.",

    {
      flow: [
        ["`<template>`", "hidden, not drawn"],
        ["`cloneNode(true)`", "make a copy"],
        ["Fill in the copy", "set the text"],
        ["`append()`", "put it on the page"]
      ],
      via: ["read", "change", "add"],
      mark: [3],
      caption: "The template is the mould. Every copy is a new piece of the page. The mould itself never shows."
    },

    { heading: "Syntax" },
    {
      syntax: `<template id="card">
  <article><h3></h3></article>
</template>

<script>
  const copy = card.content.cloneNode(true);
  copy.querySelector("h3").textContent = "Hello";
  document.body.append(copy);
</script>`,
    },
    {
      table: [
        ["Part", "What it means"],
        ["`<template>`", "Holds HTML that is not shown"],
        ["`.content`", "The hidden pieces inside the template"],
        ["`cloneNode(true)`", "Makes a full copy, with everything inside. `true` means: include the children"],
        ["`append()`", "Puts the copy on the page"],
      ],
    },

    { heading: "When to use it" },
    {
      list: [
        "To build a list from data, one item at a time.",
        "To keep the look of a card in HTML, not in a JavaScript string.",
        "As the base for a web component, which you meet in the next lesson.",
      ],
    },

    { heading: "Examples" },
    "A list of names made from a template. Each name makes one copy of the card.",
    {
      code: `<template id="card">
  <li><strong class="name"></strong></li>
</template>

<ul id="list"></ul>

<script>
  const names = ["Amina", "Bilal", "Chen"];
  const template = document.getElementById("card");
  const list = document.getElementById("list");

  for (const name of names) {
    const copy = template.content.cloneNode(true);
    copy.querySelector(".name").textContent = name;
    list.append(copy);
  }
</script>`,
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting `.content`. The template element itself is not the HTML inside it.",
        "Using `cloneNode()` without `true`. You get an empty copy.",
        "Adding the template itself to the page. You must add the copy.",
        "Putting a user's text in with `innerHTML`. Use `textContent`, which is safe.",
      ],
    },
    { note: "Each copy is independent. Changing one card does not change the others or the template." },
  ],
  code: `<template id="card">
  <li><strong class="name"></strong></li>
</template>

<ul id="list"></ul>

<script>
  const names = ["Amina", "Bilal", "Chen"];
  const template = document.getElementById("card");
  const list = document.getElementById("list");

  for (const name of names) {
    const copy = template.content.cloneNode(true);
    copy.querySelector(".name").textContent = name;
    list.append(copy);
  }
</script>`,
  quiz: [
    ask("Is the content of a `<template>` shown on the page?", ["Yes, always", "No, until you copy it onto the page", "Only on phones"], 1, "It is kept inactive and hidden."),
    ask("Which line makes a full copy of a template?", ["`template.content.cloneNode(true)`", "`template.copy()`", "`template.cloneNode()`"], 0, "`content` holds the inner HTML, and `true` copies the children."),
    ask("How do you put the copy on the page?", ["`copy.show()`", "`list.append(copy)`", "`template.run()`"], 1, "You must add the copy to an element that is on the page."),
    ask("Why is `textContent` better than `innerHTML` for a name?", ["It is safe if the name has HTML in it", "It is longer to write", "It makes text bold"], 0, "`textContent` shows text as text, never as code."),
  ],
};

export default lesson;
