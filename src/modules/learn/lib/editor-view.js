import { useMemo, useSyncExternalStore } from "react";
import { readStored, writeStored } from "@/shared/lib/storage";

// How the code editors look: the size of the code in percent, and whether long
// lines wrap. One choice for every editor, kept in this browser.
export const CODE_SIZES = [80, 90, 100, 110, 125, 150, 175, 200];

const KEY = "editor-view";
const listeners = new Set();

function parse(saved) {
  let view;
  try {
    view = JSON.parse(saved);
  } catch {}
  return { size: CODE_SIZES.includes(view?.size) ? view.size : 100, wrap: view?.wrap === true };
}

export function setEditorView(change) {
  writeStored(KEY, JSON.stringify({ ...parse(readStored(KEY)), ...change }));
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // changed in another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useEditorView() {
  const saved = useSyncExternalStore(subscribe, () => readStored(KEY), () => null);
  return useMemo(() => parse(saved), [saved]);
}
