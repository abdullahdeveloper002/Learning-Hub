import assert from "node:assert/strict";
import { test } from "node:test";
import { linkedDocument } from "@/modules/learn/lib/runner";

const page = (link) => `<!DOCTYPE html><html><head>${link}</head><body><h1>Hi</h1></body></html>`;
const CSS = "h1 { color: red; } /* $& stays as typed */";

test("style.css is used only where index.html links to it", () => {
  for (const link of ['<link rel="stylesheet" href="style.css">', "<LINK href='./style.css' rel='stylesheet' />", "<link rel=stylesheet href=style.css>"]) {
    const doc = linkedDocument(page(link), CSS);
    assert.ok(doc.includes(`<style>${CSS}</style>`), link);
    assert.ok(!/style\.css/.test(doc), link);
  }
  for (const link of ["", '<link rel="stylesheet" href="other.css">', '<link rel="icon" href="style.css">', '<link rel="stylesheet" href="my-style.css">']) {
    assert.ok(!linkedDocument(page(link), CSS).includes(CSS), link);
  }
});
