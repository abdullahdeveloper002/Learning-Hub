import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "HTML interview questions",
  minutes: 10,
  body: [
    "These are questions that junior web developers are often asked about HTML. Read a question, cover the answer and say your own answer out loud. Then compare. Saying it out loud is the practice, because that is what you do in an interview.",

    { heading: "Basics" },
    {
      qa: [
        ["What is HTML?", "HTML (HyperText Markup Language) is the language that describes the content and structure of a web page. It is not a programming language: it does not calculate or make decisions."],
        ["What is the difference between a tag, an element and an attribute?", "A tag is a word in angle brackets, such as `<p>`. An element is the opening tag, the content and the closing tag together. An attribute is extra information inside the opening tag, such as `href`."],
        ["What does `<!DOCTYPE html>` do?", "It is the first line of a page and tells the browser that this is a modern HTML page. Without it, browsers switch to an old way of drawing pages, and parts of the layout can look different."],
        ["What is a void element?", "An element with no content and no closing tag, such as `<br>`, `<hr>`, `<img>` and `<input>`."],
        ["What is the difference between block and inline elements?", "A block element starts on a new line and normally takes the full width, like `<p>` and `<div>`. An inline element stays inside the line and takes only the space its content needs, like `<a>` and `<span>`."],
      ],
    },

    { heading: "Structure and meaning" },
    {
      qa: [
        ["What is semantic HTML, and why use it?", "It means using tags whose names say what the content is for, such as `<nav>`, `<main>` and `<article>`. Screen readers and search engines then understand the page, and the code is easier to read."],
      ],
    },
    {
      code: `<!-- No meaning -->
<div class="top">
  <div class="menu">...</div>
</div>

<!-- Semantic -->
<header>
  <nav>...</nav>
</header>`,
    },
    {
      qa: [
        ["What is the difference between `<div>` and `<span>`?", "Both are general wrappers with no meaning. `<div>` is a block and groups big pieces of a page. `<span>` is inline and marks a few words inside a line."],
        ["What is the difference between `<section>`, `<article>` and `<div>`?", "An `<article>` is content that makes sense by itself, such as a blog post. A `<section>` is a part of a page about one topic, usually with a heading. A `<div>` has no meaning and is only for grouping and styling."],
        ["What is the difference between `id` and `class`?", "An `id` names one single element and must be unique on the page. A `class` is a name that many elements can share, and one element can have several classes."],
        ["What is the difference between `<strong>` and `<b>`?", "Both usually look bold. `<strong>` says the text is important, and `<b>` only draws attention to the words. `<em>` and `<i>` differ in the same way: `<em>` adds stress, `<i>` does not."],
      ],
    },

    { heading: "Links and images" },
    {
      qa: [
        ["What is the `alt` attribute for?", "It is the text that stands in for a picture. A screen reader reads it aloud, and the browser shows it if the picture fails to load. A picture that is only decoration gets `alt=\"\"`."],
        ["What is the difference between a relative path and an absolute address?", "A relative path starts from the folder of the page you are on, such as `images/photo.jpg`. An absolute address is the full address, such as `https://example.com/photo.jpg`. Use relative paths for your own files."],
        ["What does `target=\"_blank\"` do, and why do people add `rel=\"noopener\"`?", "`target=\"_blank\"` opens the link in a new tab. `rel=\"noopener\"` stops the new tab from controlling your page. Modern browsers already do this for `_blank`, but many teams still write it."],
        ["What is the difference between SVG and canvas?", "SVG draws with tags. Each shape is an element, and the picture stays sharp at any size. A canvas is one drawing area that you paint with JavaScript, which suits games and thousands of moving items."],
      ],
    },

    { heading: "Forms" },
    {
      qa: [
        ["What is the difference between `get` and `post`?", "`get` puts the form data in the web address after `?`, which suits searches and filters. `post` sends the data inside the request, which suits sign-ups, passwords and changes."],
        ["Why does a form field need a `name`?", "The value is sent under that name, so the server knows which value is which. A field with no `name` is not sent."],
        ["How do you connect a `<label>` to a field, and why?", "Give the label a `for` with the same value as the `id` of the field, or put the field inside the label. A click on the label then focuses the field, and a screen reader reads the label out."],
      ],
    },
    {
      code: `<label for="email">Email</label>
<input id="email" name="email" type="email" required>`,
    },
    {
      qa: [
        ["How can HTML check a form without JavaScript?", "With attributes such as `required`, `minlength`, `min`, `max` and `pattern`, and with types such as `email` and `url`. The browser stops the form and shows a message. The server must still check the data again."],
        ["What does a `<button>` inside a form do when you give it no `type`?", "It sends the form, because its default type is `submit`. Write `type=\"button\"` for a button that does another job."],
      ],
    },

    { heading: "The head" },
    {
      qa: [
        ["What is the difference between `<head>` and `<body>`?", "`<head>` holds information about the page, such as its title and the CSS files it needs. Visitors do not see it as page content. `<body>` holds everything they see."],
        ["What is the viewport meta tag for?", "`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` tells a phone to use its real screen width. Without it, the phone shows the page as if the screen were wide, and everything looks tiny."],
        ["How does HTML help search engines?", "Give each page its own clear `<title>` and a meta description. Use one `<h1>`, headings in order, semantic tags and `alt` text, so a search engine can understand the content."],
        ["What do `defer` and `async` do on a `<script>` tag?", "A plain script stops the browser from reading the page until the script has loaded and run. With `defer`, the script runs after the whole page is read, in the order written. With `async`, it runs as soon as it has loaded, in any order."],
      ],
    },
    { code: `<script src="app.js" defer></script>` },

    { heading: "Accessibility and storage" },
    {
      qa: [
        ["What is accessibility, and what can you do in HTML to help?", "It means making a page that everyone can use, including people with disabilities. In HTML: give pictures `alt` text, give every field a label, keep headings in order, set `lang` on `<html>`, and use real buttons and links."],
        ["Why use a `<button>` and not a clickable `<div>`?", "A real button can be reached with the Tab key, works with Enter and Space, and is announced as a button by a screen reader. A `<div>` does none of this without extra code."],
        ["What is ARIA, and when do you use it?", "ARIA is a set of attributes, such as `aria-label`, that give screen readers extra information. Use it only when no normal element does the job, for example to name a button that shows only a symbol."],
        ["What is the difference between `localStorage`, `sessionStorage` and cookies?", "All three keep small pieces of text in the browser. `localStorage` stays until it is deleted, and `sessionStorage` is gone when the tab is closed. Cookies are sent to the server with every request, and the other two are not."],
      ],
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Answer in three steps: what it is, why it matters, and one small example.",
        "When you write HTML in front of someone, use semantic tags, labels and `alt` text without being asked. Interviewers look for these habits.",
        "If you do not know an answer, say so, and say how you would find out. An honest answer is better than a guess.",
        "Before the interview, build a small page from memory: the skeleton, a menu, a table and a form.",
      ],
    },
  ],
  code: `<!-- Task: build a sign-up form that everyone can use.
     Every field has a label, the browser checks the input,
     and the whole form works with only the keyboard.
     Try: add a "Phone" field with type="tel" and its own label. -->
<main>
  <h1>Join the newsletter</h1>

  <form onsubmit="event.preventDefault(); alert('Thanks for joining')">
    <p>
      <label for="name">Name</label><br>
      <input id="name" name="name" required minlength="2">
    </p>
    <p>
      <label for="email">Email</label><br>
      <input id="email" name="email" type="email" required>
    </p>
    <fieldset>
      <legend>How often?</legend>
      <label><input type="radio" name="often" value="weekly" checked> Weekly</label>
      <label><input type="radio" name="often" value="monthly"> Monthly</label>
    </fieldset>
    <p><button type="submit">Sign up</button></p>
  </form>
</main>`,
  quiz: [
    ask("Which answer best explains semantic HTML?", ["Tags that make the page load faster", "Tags whose names say what the content is for", "Tags that add colour and spacing"], 1, "`<nav>` and `<article>` describe their content. `<div>` does not."),
    ask("A script must run after the whole page is read, in the order written. Which attribute fits?", ["`defer`", "`async`", "`hidden`"], 0, "`async` scripts run as soon as they load, in any order."),
    ask("Which storage is sent to the server with every request?", ["`localStorage`", "`sessionStorage`", "Cookies"], 2, "Web storage stays in the browser. Cookies travel with each request."),
  ],
};

export default lesson;
