"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDismiss } from "@/shared/hooks/useDismiss";

const ITEM =
  "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-start text-sm text-fg-muted transition-colors " +
  "hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none " +
  "aria-checked:font-medium aria-checked:text-foreground";

// A button showing what is picked; clicking it lists the choices.
// `options`: [{ value, label, icon, style }]. `label` says what is being chosen.
// `style` is for the option's own words (a font's name in that font).
// `width` is for long choices: the picked one always stays on one line.
export default function Dropdown({ label, options, value, onChange, width = "w-[9.75rem] sm:w-44" }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const buttonRef = useRef(null);
  const current = options.find((option) => option.value === value);

  // Opening puts the keyboard on the picked choice.
  useEffect(() => {
    if (open) boxRef.current.querySelector("[aria-checked=true]")?.focus({ preventScroll: true });
  }, [open]);
  useDismiss(boxRef, open, setOpen);

  function close() {
    setOpen(false);
    buttonRef.current.focus();
  }

  function onKeyDown(event) {
    if (!open) return;
    if (event.key === "Escape") return close();
    if (event.key === "Tab") return setOpen(false);
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = [...boxRef.current.querySelectorAll("[role=menuitemradio]")];
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(items.indexOf(document.activeElement) + step + items.length) % items.length].focus();
  }

  return (
    <div ref={boxRef} onKeyDown={onKeyDown} className="relative min-w-0">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        // Its own style, not the Button one: nothing here moves or shrinks on click.
        className={`flex h-(--h-md) max-w-full items-center gap-2 rounded-(--radius-control) border border-border bg-surface px-3 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted sm:px-4 ${width}`}
      >
        <span className="me-auto flex min-w-0 items-center gap-2 [&_svg]:shrink-0 [&_svg]:text-brand-fg">
          {current.icon}
          <span className="truncate" style={current.style}>
            {current.label}
          </span>
        </span>
        <ChevronDown className={`shrink-0 text-fg-subtle transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={label}
          className="absolute start-0 top-full z-30 mt-2 w-full rounded-lg border border-border bg-surface p-1.5 shadow-lg shadow-black/10 dark:shadow-black/50"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={option.value === value}
              onClick={() => {
                onChange(option.value);
                close();
              }}
              className={ITEM}
            >
              {option.icon}
              <span className="min-w-0 truncate" style={option.style}>
                {option.label}
              </span>
              {option.value === value && <Check className="ms-auto shrink-0 text-brand-fg" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
