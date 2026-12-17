"use client";

import { useRef, useState } from "react";
import { IconButton } from "@/shared/components/ui/button";
import { useDismiss } from "@/shared/hooks/useDismiss";

// An icon button that opens a small box of settings under it. A click outside or
// Escape closes it.
export default function Popover({ label, icon, className = "", children }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  useDismiss(boxRef, open, setOpen);

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      <IconButton label={label} onClick={() => setOpen((value) => !value)} aria-haspopup="true" aria-expanded={open}>
        {icon}
      </IconButton>
      {open && (
        <div
          role="group"
          aria-label={label}
          className="absolute end-0 top-full z-30 mt-2 @max-lg:me-2 w-max max-w-[calc(100vw-2rem)] rounded-lg border border-border bg-surface p-3 text-sm text-foreground shadow-lg shadow-black/10 dark:shadow-black/50"
        >
          {children}
        </div>
      )}
    </div>
  );
}
