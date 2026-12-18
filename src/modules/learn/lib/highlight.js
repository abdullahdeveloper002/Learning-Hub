// Colours for the code in lessons. Small on purpose: it knows just enough of
// HTML, CSS, JavaScript/JSX, Python and SQL for the short examples we show.
// `highlight` returns [{ text, type }] pieces that join back to the exact code.

// Each rule is [type, pattern]. Where two could start at the same place, the
// first one listed wins.
const rules = (list) => ({
  types: list.map(([type]) => type),
  pattern: new RegExp(list.map(([, source]) => `(${source.source})`).join("|"), "gm"), // m: ^ and $ are the ends of a line
});

const STRING = /"(?:\\.|[^"\\\n])*"|(?<![A-Za-z])'(?:\\.|[^'\\\n])*'/;

const SCRIPT_RULES = [
  ["comment", /(?<!:)\/\/.*|\/\*[\s\S]*?\*\//],
  ["string", new RegExp(`${STRING.source}|\`(?:\\\\.|[^\`\\\\])*\``)],
  [
    "keyword",
    /\b(?:async|await|break|case|catch|class|const|continue|default|delete|do|else|export|extends|false|finally|for|from|function|if|import|in|instanceof|let|new|null|of|return|static|super|switch|this|throw|true|try|typeof|undefined|var|void|while|yield)\b/,
  ],
  ["number", /\b\d+(?:\.\d+)?\b/],
  ["function", /[A-Za-z_$][\w$]*(?=\()/],
];

// TypeScript: JavaScript, plus the words that only describe types.
const TYPE_WORDS =
  /\b(?:abstract|any|as|bigint|boolean|declare|enum|implements|infer|interface|is|keyof|namespace|never|number|object|private|protected|public|readonly|satisfies|string|symbol|type|unknown)\b/;

const LANGUAGES = {
  js: rules(SCRIPT_RULES),
  ts: rules([...SCRIPT_RULES.slice(0, 2), ["keyword", TYPE_WORDS], ...SCRIPT_RULES.slice(2)]),
  jsx: rules([
    ...SCRIPT_RULES.slice(0, 2),
    ["tag", /<\/?[A-Za-z][\w.]*(?=[\s/>])|<\/?>|\/>/],
    ["attr", /\b[A-Za-z][\w-]*(?==["{])/],
    ...SCRIPT_RULES.slice(2),
  ]),
  css: rules([
    ["comment", /\/\*[\s\S]*?\*\//],
    ["string", STRING],
    ["keyword", /@[\w-]+/],
    ["tag", /[^\s{};/][^{};\n/]*?(?=\s*\{)/],
    ["attr", /[\w-]+(?=\s*:)/],
    ["number", /#[0-9a-fA-F]{3,8}\b|-?(?<![\w-])\d*\.?\d+(?:%|[a-z]+)?/],
    ["function", /[\w-]+(?=\()/],
  ]),
  // Commands typed in a terminal (the Git course): a # comment, a string, a flag
  // such as -m or --oneline, and the program name at the start of a line.
  terminal: rules([
    ["comment", /(?:^|(?<=\s))#.*/],
    ["string", STRING],
    ["attr", /(?<=\s)--?[A-Za-z][\w-]*/],
    ["keyword", /^[ 	]*(?:git|sudo|brew|winget|mkdir|cd|ls|echo|touch|apt|xcode-select|npm|npx|pip|node|python|curl|tsc|cat|rm)(?=\s|$)/],
  ]),
  // A .gitignore file: comments, and ! for an exception.
  ignore: rules([
    ["comment", /^#.*/],
    ["keyword", /^!/],
  ]),
  python: rules([
    ["comment", /#.*/],
    ["string", new RegExp(`(?:\\b[rfbRFB]{1,2})?(?:"""[\\s\\S]*?"""|'''[\\s\\S]*?'''|${STRING.source})`)],
    [
      "keyword",
      /\b(?:and|as|assert|async|await|break|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield)\b/,
    ],
    ["attr", /@[\w.]+/],
    ["number", /\b\d+(?:\.\d+)?\b/],
    ["function", /[A-Za-z_]\w*(?=\()/],
  ]),
  // Keywords are written in capitals in our lessons.
  sql: rules([
    ["comment", /--.*|\/\*[\s\S]*?\*\//],
    ["string", /'(?:''|[^'])*'/],
    [
      "keyword",
      /\b(?:ADD|ALL|ALTER|AND|AS|ASC|BEGIN|BETWEEN|BY|CASE|CHECK|COLUMN|COMMIT|CREATE|CROSS|DEFAULT|DELETE|DESC|DISTINCT|DROP|ELSE|END|EXCEPT|EXISTS|FOREIGN|FROM|GROUP|HAVING|IF|IN|INDEX|INNER|INSERT|INTEGER|INTERSECT|INTO|IS|JOIN|KEY|LEFT|LIKE|LIMIT|NOT|NULL|OFFSET|ON|OR|ORDER|PLAN|PRIMARY|QUERY|REAL|REFERENCES|RENAME|ROLLBACK|SELECT|SET|TABLE|TEXT|THEN|TO|UNION|UNIQUE|UPDATE|VALUES|VIEW|WHEN|WHERE|WITH|EXPLAIN)\b/,
    ],
    ["number", /\b\d+(?:\.\d+)?\b/],
    ["function", /[A-Za-z_]\w*(?=\()/],
  ]),
};

function scan(code, { types, pattern }, add) {
  let end = 0;
  for (const match of code.matchAll(pattern)) {
    add(code.slice(end, match.index));
    // Group n (counting from 1) belongs to rule n.
    const group = match.findIndex((value, n) => n > 0 && value !== undefined);
    add(match[0], types[group - 1]);
    end = match.index + match[0].length;
  }
  add(code.slice(end));
}

// A comment, <!DOCTYPE>, or a tag split into its name, attributes and ">".
const MARKUP = /(<!--[\s\S]*?-->)|(<![^>]*>)|(<\/?[A-Za-z][\w-]*)((?:"[^"]*"|'[^']*'|[^<>"'])*?)(\/?>)/g;
const ATTRIBUTE = rules([
  ["string", /"[^"]*"|'[^']*'/],
  ["attr", /[^\s="'/]+/],
]);

function markup(code, add) {
  const tags = new RegExp(MARKUP);
  let end = 0;
  let match;
  while ((match = tags.exec(code))) {
    const [all, comment, doctype, name, attributes, close] = match;
    add(code.slice(end, match.index));
    end = match.index + all.length;
    if (comment) add(comment, "comment");
    else if (doctype) add(doctype, "keyword");
    else {
      add(name, "tag");
      scan(attributes, ATTRIBUTE, add);
      add(close, "tag");
      // What's inside <style> and <script> is another language.
      const inner = { "<style": "css", "<script": "js" }[name.toLowerCase()];
      if (!inner) continue;
      const stop = code.indexOf(`</${name.slice(1)}`, end);
      const until = stop === -1 ? code.length : stop;
      scan(code.slice(end, until), LANGUAGES[inner], add);
      end = tags.lastIndex = until;
    }
  }
  add(code.slice(end));
}

export function highlight(code, language) {
  const pieces = [];
  const add = (text, type) => text && pieces.push({ text, type });
  if (language === "html") markup(code, add);
  else if (LANGUAGES[language]) scan(code, LANGUAGES[language], add);
  else add(code);
  return pieces;
}

// The language of each kind of code the editor runs.
export const KIND_LANGUAGE = { web: "html", css: "css", js: "js", ts: "ts", py: "python", sql: "sql", react: "jsx", tailwind: "html" };

// Which language a lesson example is written in, from its course and its text.
// A block can name its own with `language` ("text" is plain, "ignore" a .gitignore file).
export function codeLanguage(courseId, code, language) {
  if (language) return language;
  if (courseId === "git") return "terminal";
  if (/^(?:npm|npx|pip|node|python|cd) /.test(code)) return "terminal";
  if (courseId === "python") return "python";
  if (courseId === "sql") return "sql";
  if (courseId === "react") return "jsx";
  if (courseId === "typescript") return "ts";
  if (/^\s*</.test(code)) return "html";
  if (courseId === "css" || courseId === "tailwind") return "css";
  if (courseId === "html") {
    if (/\b(?:const|let|function)\b|\bdocument\./.test(code)) return "js";
    return /\{[^}]*:[^}]*\}/.test(code) ? "css" : "html";
  }
  return "js";
}
