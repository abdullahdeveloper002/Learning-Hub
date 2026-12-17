import { useEffect } from "react";

// While `open`, a click outside `ref` or the Escape key closes it.
// Escape also puts the keyboard back on the button that opened it (the first one in `ref`).
export function useDismiss(ref, open, setOpen) {
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event) {
      if (!ref.current?.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (ref.current?.contains(document.activeElement)) ref.current.querySelector("button")?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [ref, open, setOpen]);
}
