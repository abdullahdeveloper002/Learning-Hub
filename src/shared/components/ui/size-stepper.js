"use client";

import { Minus, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { IconButton } from "@/shared/components/ui/button";

// Smaller and larger, with the size between them. `sizes` are the percentages it
// steps through.
export default function SizeStepper({ label, sizes, value, onChange }) {
  const t = useTranslations("common");
  const index = sizes.indexOf(value);

  return (
    <div role="group" aria-label={label} className="inline-flex shrink-0 items-center rounded-(--radius-control) border border-border bg-surface">
      <IconButton label={t("smaller")} disabled={index === 0} onClick={() => onChange(sizes[index - 1])}>
        <Minus />
      </IconButton>
      <span aria-live="polite" className="w-12 text-center text-sm tabular-nums text-foreground">
        {value}%
      </span>
      <IconButton label={t("larger")} disabled={index === sizes.length - 1} onClick={() => onChange(sizes[index + 1])}>
        <Plus />
      </IconButton>
    </div>
  );
}
