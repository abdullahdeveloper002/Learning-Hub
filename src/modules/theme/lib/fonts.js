import { useSyncExternalStore } from "react";
import { CODE_FONT_IDS, CODE_FONT_KEY, TEXT_FONT_IDS, TEXT_FONT_KEY } from "@/modules/theme/lib/theme-script";
import { readStored, writeStored } from "@/shared/lib/storage";

// The fonts a visitor can pick in Settings: one for text and headings, one for
// code. The first of each list is the app's own. Every font is a file in
// app/fonts, loaded by app/layout.js under the name --font-<value>; the browser
// only downloads the ones in use.
//
// The pick is one CSS variable on <html> (--text-font or --code-font, see
// globals.css). The script in <head> sets it before the page paints.
const NAMES = {
  poppins: "Poppins",
  "dm-sans": "DM Sans",
  inter: "Inter",
  "open-sans": "Open Sans",
  nunito: "Nunito",
  "dm-mono": "DM Mono",
  "jetbrains-mono": "JetBrains Mono",
  "fira-code": "Fira Code",
  "source-code-pro": "Source Code Pro",
  "droid-sans-mono": "Droid Sans Mono",
};

// Each name is shown in its own font.
const options = (ids) => ids.map((value) => ({ value, label: NAMES[value], style: { fontFamily: `var(--font-${value})` } }));

export const TEXT_FONTS = options(TEXT_FONT_IDS);
export const CODE_FONTS = options(CODE_FONT_IDS);

function fontChoice(key, property, ids) {
  const listeners = new Set();
  const read = () => {
    const saved = readStored(key);
    return ids.includes(saved) ? saved : ids[0];
  };
  const subscribe = (listener) => {
    listeners.add(listener);
    window.addEventListener("storage", listener); // changed in another tab
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  };
  return {
    set(id) {
      const own = id === ids[0];
      writeStored(key, own ? null : id);
      if (own) document.documentElement.style.removeProperty(property);
      else document.documentElement.style.setProperty(property, `var(--font-${id})`);
      listeners.forEach((listener) => listener());
    },
    use: () => useSyncExternalStore(subscribe, read, () => ids[0]),
  };
}

const text = fontChoice(TEXT_FONT_KEY, "--text-font", TEXT_FONT_IDS);
const code = fontChoice(CODE_FONT_KEY, "--code-font", CODE_FONT_IDS);

export const setTextFont = text.set;
export const useTextFont = text.use;
export const setCodeFont = code.set;
export const useCodeFont = code.use;
