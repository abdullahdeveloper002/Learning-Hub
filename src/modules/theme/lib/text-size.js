import { useSyncExternalStore } from "react";
import { TEXT_SIZE_KEY as KEY } from "@/modules/theme/lib/theme-script";
import { readStored, writeStored } from "@/shared/lib/storage";

// How big the whole app is, in percent. Every size is in rem, so one number on
// <html> (--text-size, see globals.css) makes everything grow together. The
// script in <head> sets it before the page paints.
export const TEXT_SIZES = [90, 100, 110, 120, 130];

const listeners = new Set();

function readSize() {
  const size = Number(readStored(KEY));
  return TEXT_SIZES.includes(size) ? size : 100;
}

export function setTextSize(size) {
  writeStored(KEY, size === 100 ? null : String(size));
  document.documentElement.style.setProperty("--text-size", size / 100);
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

export function useTextSize() {
  return useSyncExternalStore(subscribe, readSize, () => 100);
}
