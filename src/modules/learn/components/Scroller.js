"use client";

import { ArrowLeftRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// A box that scrolls sideways when its picture is wider than the screen. When it does,
// a small arrow icon says "swipe" (no words, so it works in every language).
export default function Scroller({ children }) {
  const box = useRef(null);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const el = box.current;
    const check = () => setWide(el.scrollWidth > el.clientWidth + 2);
    check();
    // Watch the box and what is inside it: the picture can change size (an animation step).
    const watcher = new ResizeObserver(check);
    watcher.observe(el);
    for (const child of el.children) watcher.observe(child);
    // An overflowing row does not change its own size, so also look at changes inside it.
    const inside = new MutationObserver(check);
    inside.observe(el, { childList: true, subtree: true, characterData: true });
    return () => {
      watcher.disconnect();
      inside.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={box} className="overflow-x-auto">
        {children}
      </div>
      {wide && <ArrowLeftRight aria-hidden className="mx-auto mt-2 size-4 text-fg-subtle" />}
    </>
  );
}
