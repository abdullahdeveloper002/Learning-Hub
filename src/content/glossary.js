// Hard words and what they mean, in plain English. In lessons, the first time one
// of these words shows up in a piece of text it can be tapped to see its meaning
// (modules/learn/components/Term.js). To add one, add a line here.
//
// Keep the meaning short: one or two simple sentences.
export const GLOSSARY = {
  accessibility: "Making a site usable by everyone, including people who use screen readers or only a keyboard.",
  algorithm: "A list of clear steps that solves a problem.",
  api: "A set of rules that lets one program ask another program to do something or share data.",
  asynchronous: "Not waiting. The program starts a job and carries on, then deals with the result later.",
  attribute: "Extra information inside an HTML tag, like `href` in a link.",
  BEM: "A way to name CSS classes: block, element and modifier, such as `card__title` and `card--featured`.",
  boolean: "A value that is only true or false.",
  breakpoint: "A screen width where the page layout changes, for example from phone to desktop.",
  cascade: "The rule for which CSS wins when more than one rule styles the same thing.",
  callback: "A function you give to another function, to be called later when something is done.",
  closure: "A function that remembers the variables around it, even after that outer code has finished.",
  compile: "To turn code into something the computer can run.",
  complexity: "How the work of an algorithm grows when the amount of data grows.",
  component: "A small, reusable piece of a page with its own code and look.",
  dom: "The page as a tree of objects that JavaScript can read and change.",
  doctype: "The first line of an HTML page. It tells the browser which kind of HTML to expect.",
  flexbox: "A CSS way to line up items in a row or a column and share the space between them.",
  framework: "Ready-made code that gives your app its structure, so you do not start from nothing.",
  hoisting: "JavaScript moves declarations to the top of their scope before running the code.",
  commit: "A saved point in a Git project. Each commit is a snapshot you can go back to.",
  immutable: "Cannot be changed after it is made.",
  indentation: "The spaces at the start of a line. In Python they decide which lines belong together.",
  inheritance: "When one thing gets the properties of another. A class can inherit from a parent class, and CSS text styles pass down to child elements.",
  interpreter: "A program that reads your code and runs it line by line.",
  iterator: "Something that gives you the items of a collection one at a time.",
  json: "A text format for data, made of keys and values. It looks like a JavaScript object.",
  metadata: "Information about the page, such as its title and description, rather than its content.",
  modal: "A box that appears on top of the page and blocks the rest until the visitor deals with it.",
  mutate: "To change something in place instead of making a new copy.",
  pointer: "A value that tells where another value is kept.",
  microtask: "A small job from a promise. It runs right after the current code, before any timer or click.",
  symbol: "A value that is always unique. It is often used as a hidden property name.",
  proxy: "An object that stands in front of another object and can step in when you read or change it.",
  bundler: "A tool that joins many files into a few small ones for the browser.",
  dependency: "A package that your project needs in order to work.",
  npm: "The tool that downloads and manages packages of code written by other people.",
  promise: "An object that stands for a result that will arrive later, or fail.",
  prototype: "The object that other JavaScript objects borrow properties and methods from.",
  bisect: "A Git search that finds the commit that introduced a bug, by testing the middle of the history again and again.",
  "cherry-pick": "A Git command that copies one chosen commit onto the branch you are on.",
  reflog: "Git's private diary of where HEAD has been, used to find commits that look lost.",
  submodule: "A Git repository placed inside another one, fixed at one chosen commit.",
  worktree: "A second folder that has another branch of the same repository open at the same time.",
  rebase: "A Git way to move your commits on top of another branch, so the history stays in a straight line.",
  recursion: "When a function calls itself to solve a smaller piece of the same problem.",
  repository: "A project folder that Git tracks, with all its history. Often called a repo.",
  responsive: "A page that adjusts to any screen size.",
  scope: "The part of the code where a variable can be used.",
  "shadow dom": "A private area inside an HTML element, where its own HTML and CSS are kept apart from the rest of the page.",
  selector: "The part of a CSS rule that says which elements to style.",
  semantic: "Using tags that say what the content is, such as `nav` or `article`, not just how it looks.",
  specificity: "How strongly a CSS selector counts. The more specific rule wins.",
  stash: "In Git, a safe place to park unfinished changes so you can switch to other work.",
  subgrid: "A CSS Grid feature where a child grid uses the rows or columns of its parent grid.",
  syntax: "The spelling and punctuation rules of a language.",
  synchronous: "One thing after the other. Each job waits for the one before it.",
  decorator: "A function that takes another function and returns a changed version of it. In Python you attach it with @ on the line above.",
  thread: "A line of work inside a program. A program can have several threads that run side by side.",
  "type hint": "A note in Python code that says what kind of value something should be, such as `age: int`.",
  terminal: "A text window where you type commands to the computer.",
  traversal: "Visiting every item of a structure, such as a tree or a graph, one by one.",
  trie: "A tree that stores words one letter per step, so words with the same start share the same path.",
  tuple: "A Python list that cannot be changed.",
  typescript: "JavaScript with types added. Your editor warns you when a value is used the wrong way.",
  upstream: "The remote branch that your local branch is linked to, so `git push` and `git pull` know where to go.",
  "version control": "A system that records every change to your files, so you can go back to an earlier version.",
  viewport: "The visible part of the web page in the browser window.",
};

const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Finds the listed words in a piece of text (also with a plural "s"). `g` and
// the one capture group make `text.split()` keep the matches.
export const GLOSSARY_PATTERN = new RegExp(
  `\\b((?:${Object.keys(GLOSSARY).sort((a, b) => b.length - a.length).map(escape).join("|")})(?:e?s)?)\\b`,
  "gi",
);

// "Callbacks" -> "callback". undefined when it is not a listed word.
export function termFor(match) {
  const word = match.toLowerCase();
  if (GLOSSARY[word]) return word;
  const base = word.replace(/e?s$/, "");
  return GLOSSARY[base] ? base : GLOSSARY[word.replace(/s$/, "")] ? word.replace(/s$/, "") : undefined;
}
