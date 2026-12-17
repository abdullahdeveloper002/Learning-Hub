import assert from "node:assert/strict";
import test from "node:test";
import { linkedDocument, linksTo } from "@/modules/learn/lib/runner";

const page = (tag) => `<!DOCTYPE html><html><head>${tag}</head><body><h1>Hi</h1></body></html>`;
const css = "h1 { color: red; } /* $& stays as typed */";
const js = 'document.title = "</script> \'quoted\' $&";';

test("style.css is used only where index.html links to it", () => {
  for (const link of ['<link rel="stylesheet" href="style.css">', "<LINK href='./style.css' rel='stylesheet' />", "<link rel=stylesheet href=style.css>"]) {
    assert.ok(linkedDocument({ web: page(link), css, js }).includes(`<style>${css}</style>`), link);
    assert.ok(linksTo(page(link), "css"), link);
  }
  for (const link of ["", '<link rel="stylesheet" href="other.css">', '<link rel="icon" href="style.css">', '<link rel="stylesheet" href="my-style.css">']) {
    assert.ok(!linkedDocument({ web: page(link), css, js }).includes(css), link);
    assert.ok(!linksTo(page(link), "css"), link);
  }
});

test("script.js is used only where index.html links to it, and keeps its attributes", () => {
  for (const tag of ['<script src="script.js"></script>', "<script defer src='./script.js'></script>", "<script src=script.js></script>"]) {
    const doc = linkedDocument({ web: page(tag), css, js });
    const address = doc.match(/src="data:text\/javascript;charset=utf-8,([^"]*)"/);
    assert.ok(decodeURIComponent(address[1]).includes(js), tag);
    assert.equal(/<script defer src="data:/.test(doc), tag.includes("defer"), tag);
    assert.ok(linksTo(page(tag), "js"), tag);
  }
  for (const tag of ["", '<script src="other.js"></script>', "<script>const file = 'script.js';</script>", '<!-- <script src="script.js"></script> -->']) {
    assert.ok(!linksTo(page(tag), "js"), tag);
  }
});
