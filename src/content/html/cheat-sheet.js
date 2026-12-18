import { ask } from "@/content/ask";

const lesson = {
  id: "cheat-sheet",
  title: "HTML cheat sheet",
  minutes: 8,
  body: [
    { definition: "One page with the HTML from this course, grouped by what you want to do, to keep open while you practise." },

    { heading: "The skeleton of a page" },
    {
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Page name</title>
  </head>
  <body>
    <h1>What visitors see goes here</h1>
  </body>
</html>`,
    },

    { heading: "In the head" },
    {
      table: [
        ["Code", "What it does"],
        ["`<meta charset=\"utf-8\">`", "Makes letters and symbols from all languages show correctly"],
        ["`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`", "Fits the page to the screen of a phone"],
        ["`<title>`", "The name on the browser tab, and usually in search results"],
        ["`<meta name=\"description\" content=\"...\">`", "A summary that search engines may show"],
        ["`<link rel=\"stylesheet\" href=\"style.css\">`", "Connects a CSS file"],
        ["`<link rel=\"icon\" href=\"icon.png\">`", "Sets the small icon on the tab"],
        ["`<script src=\"app.js\" defer></script>`", "Loads JavaScript and runs it after the page is read"],
        ["`<meta property=\"og:image\" content=\"...\">`", "The picture on the card when the link is shared"],
      ],
    },

    { heading: "Text" },
    {
      table: [
        ["Code", "What it does"],
        ["`<h1>` to `<h6>`", "Six levels of heading. `<h1>` is the main title"],
        ["`<p>`", "A paragraph"],
        ["`<br>`", "A line break inside text"],
        ["`<hr>`", "A change of topic, drawn as a line"],
        ["`<strong>`, `<em>`", "Important text, stressed text"],
        ["`<mark>`, `<small>`", "Highlighted text, fine print"],
        ["`<del>`, `<ins>`", "Removed text, added text"],
        ["`<sub>`, `<sup>`", "Text below the line, text above the line"],
        ["`<code>`, `<pre>`", "Computer code, text kept as typed"],
        ["`<blockquote>`, `<q>`", "A long quotation, a short quotation in a line"],
        ["`<!-- note -->`", "A comment. The browser does not show it"],
      ],
    },

    { heading: "Links and images" },
    {
      table: [
        ["Code", "What it does"],
        ["`<a href=\"about.html\">About</a>`", "A link to another page"],
        ["`<a href=\"#prices\">`", "Jumps to the element with `id=\"prices\"`"],
        ["`<a href=\"mailto:hello@example.com\">`", "Opens an email program"],
        ["`target=\"_blank\"`", "Opens the link in a new tab"],
        ["`download`", "Saves a file from your own site instead of opening it"],
        ["`<img src=\"cat.jpg\" alt=\"A grey cat\">`", "Shows a picture. `alt` is the text that stands in for it"],
        ["`width=\"300\" height=\"200\"`", "The size in pixels. The browser keeps the space while the picture loads"],
        ["`loading=\"lazy\"`", "Waits to load the picture until it is nearly on screen"],
        ["`srcset=\"small.jpg 400w, big.jpg 800w\"`", "A list of files. The browser picks the best one for the screen"],
        ["`<figure>`, `<figcaption>`", "A picture together with its caption"],
      ],
    },

    { heading: "File paths" },
    {
      table: [
        ["Code", "What it does"],
        ["`photo.jpg`", "A file in the same folder as the page"],
        ["`images/photo.jpg`", "A file inside the `images` folder"],
        ["`../photo.jpg`", "A file one folder up"],
        ["`/images/photo.jpg`", "Starts from the top folder of the site"],
        ["`https://example.com/a.jpg`", "A full address on another website"],
      ],
    },

    { heading: "Lists" },
    {
      table: [
        ["Code", "What it does"],
        ["`<ul>`", "A bulleted list"],
        ["`<ol>`", "A numbered list"],
        ["`<li>`", "One item in `<ul>` or `<ol>`"],
        ["`<ol start=\"3\">`", "Starts the numbers at 3"],
        ["`<ol reversed>`", "Counts down"],
        ["`<dl>`, `<dt>`, `<dd>`", "A description list, a term, its description"],
      ],
    },

    { heading: "Tables" },
    {
      table: [
        ["Code", "What it does"],
        ["`<table>`", "Wraps the whole table"],
        ["`<caption>`", "The title of the table. It comes first inside `<table>`"],
        ["`<tr>`", "One row"],
        ["`<th>`, `<td>`", "A header cell, a data cell"],
        ["`<thead>`, `<tbody>`, `<tfoot>`", "The heading rows, the main rows, the summary rows"],
        ["`colspan=\"2\"`, `rowspan=\"2\"`", "A cell that covers two columns, or two rows"],
        ["`scope=\"col\"`, `scope=\"row\"`", "On `<th>`: a header for its column, or for its row"],
      ],
    },

    { heading: "Page areas" },
    "Use a tag that says what the content is. Use `<div>` and `<span>` only when no such tag fits.",
    {
      table: [
        ["Code", "What it does"],
        ["`<header>`, `<footer>`", "The top and the bottom of a page or section"],
        ["`<nav>`", "The main navigation links"],
        ["`<main>`", "The main content. One on each page"],
        ["`<section>`", "A part about one topic, usually with a heading"],
        ["`<article>`", "Content that makes sense by itself"],
        ["`<aside>`", "Related extra content"],
        ["`<div>`", "A general block box with no meaning"],
        ["`<span>`", "A general inline wrapper with no meaning"],
        ["`class=\"note big\"`", "Names that many elements can share. In CSS: `.note`"],
        ["`id=\"intro\"`", "A unique name for one element. In CSS: `#intro`"],
      ],
    },

    { heading: "Forms" },
    {
      table: [
        ["Code", "What it does"],
        ["`<form action=\"/signup\" method=\"post\">`", "Wraps the fields. Says where and how to send them"],
        ["`<label for=\"email\">`", "The text that names the field with `id=\"email\"`"],
        ["`<input id=\"email\" name=\"email\">`", "A field. Its value is sent under its `name`"],
        ["`<textarea rows=\"4\">`", "Several lines of text"],
        ["`<select>`, `<option>`", "A drop-down list, one choice in it"],
        ["`<button>`", "Inside a form, sends the form"],
        ["`<button type=\"button\">`", "A button that does not send the form"],
        ["`<fieldset>`, `<legend>`", "A group of fields, the title of the group"],
      ],
    },

    { heading: "Input types" },
    {
      table: [
        ["Code", "What it does"],
        ["`type=\"text\"`", "A line of text. Used when you write no type"],
        ["`type=\"email\"`, `type=\"url\"`", "An email address, a web address. The browser checks the shape"],
        ["`type=\"password\"`", "Hidden characters"],
        ["`type=\"number\"`, `type=\"range\"`", "An amount that can go up and down, a slider"],
        ["`type=\"date\"`, `type=\"time\"`", "A calendar, a time of day"],
        ["`type=\"checkbox\"`", "Yes or no"],
        ["`type=\"radio\"`", "One choice from a group. The group shares one `name`"],
        ["`type=\"file\"`", "Choosing a file to upload"],
        ["`type=\"hidden\"`", "A value sent with the form but not shown"],
      ],
    },

    { heading: "Checking a form" },
    {
      table: [
        ["Code", "What it does"],
        ["`required`", "The field cannot be empty"],
        ["`minlength=\"2\"`, `maxlength=\"20\"`", "The fewest and the most characters allowed"],
        ["`min=\"1\"`, `max=\"6\"`", "The smallest and the largest number or date"],
        ["`step=\"5\"`", "The size of the allowed steps"],
        ["`pattern=\"[0-9]{4}\"`", "A shape the whole value must match. Here: four digits"],
        ["`novalidate`", "On `<form>`: turns the checks off"],
      ],
    },
    "The browser's checks help the visitor. The server must check the data again, because these checks can be switched off.",

    { heading: "Sound, video and embeds" },
    {
      table: [
        ["Code", "What it does"],
        ["`<audio controls src=\"hello.mp3\">`", "A sound player with its buttons"],
        ["`<video controls src=\"movie.mp4\">`", "A video player with its buttons"],
        ["`<source src=\"movie.webm\" type=\"video/webm\">`", "One file choice inside `<video>` or `<audio>`. The browser uses the first it can play"],
        ["`autoplay muted loop`", "Starts by itself, with the sound off, and repeats"],
        ["`poster=\"cover.jpg\"`", "The picture shown before the video plays"],
        ["`<iframe src=\"...\" title=\"Map\">`", "Shows another page inside yours. `title` describes it"],
        ["`<svg>`", "A picture drawn with tags. It stays sharp at any size"],
        ["`<canvas>`", "An empty drawing area. You draw on it with JavaScript"],
      ],
    },

    { heading: "Symbols" },
    {
      table: [
        ["Code", "What it does"],
        ["`&lt;` and `&gt;`", "Show `<` and `>` as text"],
        ["`&amp;`", "Shows `&`"],
        ["`&quot;`", "Shows `\"`, for example inside an attribute value"],
        ["`&nbsp;`", "A space that does not break onto a new line"],
        ["`&copy;`", "Shows `©`"],
      ],
    },

    { heading: "Accessibility" },
    {
      table: [
        ["Code", "What it does"],
        ["`<html lang=\"en\">`", "Names the language, so a screen reader uses the right pronunciation"],
        ["`alt=\"Sales doubled in June\"`", "Gives the meaning of a picture to people who cannot see it"],
        ["`alt=\"\"`", "Marks a picture as decoration, so screen readers skip it"],
        ["`<label>`", "Names a field. The field is announced with its label"],
        ["`<button>`, `<a href>`", "Real controls. They work with the keyboard without extra code"],
        ["`aria-label=\"Close\"`", "Names a button that shows only a symbol"],
        ["`title` on `<iframe>`", "Describes an embedded page"],
      ],
    },

    { heading: "Browser features" },
    {
      table: [
        ["Code", "What it does"],
        ["`localStorage.setItem(\"key\", \"value\")`", "Saves text in the browser. It stays after the browser is closed"],
        ["`localStorage.getItem(\"key\")`", "Reads it. Gives `null` if the key is not there"],
        ["`sessionStorage`", "The same tools, but the data is gone when the tab is closed"],
        ["`draggable=\"true\"`", "Lets the visitor pick the element up and drag it"],
        ["`<dialog>` with `showModal()`", "A box on top of the page. The page behind is blocked"],
        ["`popover` with `popovertarget`", "A small box that a button opens, with no JavaScript"],
        ["`<template>`", "HTML that is kept but not shown, until JavaScript copies it"],
      ],
    },
    { note: "You do not need to learn this page by heart. Build small pages often, and look things up here until your fingers remember them." },
  ],
  code: `<!-- Try: add a third row to the table, then a field with type="number". -->
<header>
  <h1>Lahore Book Club</h1>
  <nav><a href="#books">Books</a> | <a href="#join">Join</a></nav>
</header>

<main>
  <h2 id="books">This month</h2>
  <table>
    <caption>Books we are reading</caption>
    <tr><th scope="col">Title</th><th scope="col">Pages</th></tr>
    <tr><td>A guide to birds</td><td>120</td></tr>
    <tr><td>Growing tomatoes</td><td>86</td></tr>
  </table>

  <h2 id="join">Join us</h2>
  <form onsubmit="event.preventDefault(); alert('Thanks for joining')">
    <label for="email">Email</label>
    <input id="email" type="email" required>
    <button>Send</button>
  </form>
</main>

<footer><small>&copy; 2026 Sara Khan</small></footer>`,
  quiz: [
    ask("Which line fits a page to the screen of a phone?", ["`<meta charset=\"utf-8\">`", "`<link rel=\"icon\" href=\"icon.png\">`", "`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`"], 2, "The viewport tag tells the phone to use its real screen width."),
    ask("Which path means a file one folder up?", ["`../photo.jpg`", "`/photo.jpg`", "`images/photo.jpg`"], 0, "`../` goes up one folder."),
    ask("Which attribute says a field cannot be empty?", ["`pattern`", "`required`", "`novalidate`"], 1, "`required` stops the form from being sent while the field is empty."),
  ],
};

export default lesson;
