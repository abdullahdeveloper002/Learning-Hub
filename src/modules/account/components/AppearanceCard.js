"use client";

import { Check, Pipette } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import ColorDialog from "@/modules/account/components/ColorDialog";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { TextSizeStepper } from "@/modules/theme/components/TextSizeMenu";
import { ACCENTS, contrast, setAccent, useAccent } from "@/modules/theme/lib/accent";
import { CODE_FONTS, TEXT_FONTS, setCodeFont, setTextFont, useCodeFont, useTextFont } from "@/modules/theme/lib/fonts";
import { setTheme, useTheme } from "@/modules/theme/lib/theme";
import Dropdown from "@/shared/components/ui/dropdown";
import SegmentedControl from "@/shared/components/ui/segmented";

// Words only: no icons or preview pictures.
const THEMES = ["light", "dark"];

const ROW = "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border px-6 py-4 text-sm font-medium text-foreground";
// Font names are long ("Source Code Pro"), and wider still in a code font.
const FONT_WIDTH = "w-56";
const SWATCH = "flex aspect-square w-full items-center justify-center rounded-full ring-offset-2 ring-offset-surface";
const FOCUS = "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring";

// A tick that shows on both pale and strong colors.
const tick = (color) => (contrast(color, "#ffffff") >= 3 ? "#ffffff" : "#000000");

// Light or Dark (the header has it too), the text size, the font for text and
// the one for code, and the app's color.
export default function AppearanceCard() {
  const t = useTranslations("settings.appearance");
  const common = useTranslations("settings");
  const words = useTranslations("common");
  const options = THEMES.map((value) => ({ value, label: t(value) }));
  const theme = useTheme();
  const accent = useAccent();
  const textFont = useTextFont();
  const codeFont = useCodeFont();
  const own = !ACCENTS.some((item) => item.value === accent);
  // The color from before the popup opened, so Cancel can put it back.
  // null while the popup is closed.
  const [before, setBefore] = useState(null);
  const ownRef = useRef(null); // the popup opens beside this button

  function cancel() {
    if (before === null) return;
    setAccent(before);
    setBefore(null);
  }

  return (
    // A box of its own: the card and its popup stay one grid cell.
    <div className="min-w-0">
      <SettingsSection
        id="appearance"
        title={t("title")}
        description={common("savedInBrowser")}
        // The font menus open past the card's edge.
        className="overflow-visible!"
        action={<SegmentedControl label={t("theme")} options={options} value={theme} onChange={setTheme} />}
      >
        <div className={ROW}>
          {words("textSize")}
          <TextSizeStepper />
        </div>
        <div className={ROW}>
          {t("textFont")}
          <Dropdown label={t("textFont")} options={TEXT_FONTS} value={textFont} onChange={setTextFont} width={FONT_WIDTH} />
        </div>
        <div className={ROW}>
          {t("codeFont")}
          <Dropdown label={t("codeFont")} options={CODE_FONTS} value={codeFont} onChange={setCodeFont} width={FONT_WIDTH} />
        </div>
        <fieldset className="px-6 py-5">
          <legend className="float-start mb-3 w-full text-sm font-medium text-foreground">{t("color")}</legend>
          <div className="clear-both grid max-w-sm grid-cols-8 gap-1.5 sm:gap-2">
            {ACCENTS.map((item) => (
              <label key={item.value} data-tip={t(item.label.toLowerCase())} className="cursor-pointer">
                <input
                  type="radio"
                  name="accent"
                  value={item.value}
                  checked={accent === item.value}
                  onChange={() => setAccent(item.value)}
                  aria-label={t(item.label.toLowerCase())}
                  className="peer sr-only"
                />
                <span
                  className={`${SWATCH} ${FOCUS} ${accent === item.value ? "ring-2 ring-foreground" : ""}`}
                  style={{ background: item.value }}
                >
                  {accent === item.value && <Check style={{ color: tick(item.value) }} />}
                </span>
              </label>
            ))}

            {/* Any color at all: opens the popup. */}
            <button
              ref={ownRef}
              type="button"
              data-tip={t("own")}
              aria-label={t("own")}
              aria-haspopup="dialog"
              onClick={() => setBefore(accent)}
              className="rounded-full"
            >
              <span
                className={`${SWATCH} ${own ? "ring-2 ring-foreground" : "border border-dashed border-border-strong text-fg-muted"}`}
                style={own ? { background: accent } : undefined}
              >
                <Pipette style={own ? { color: tick(accent) } : undefined} />
              </span>
            </button>
          </div>
          <p className="mt-3 text-sm text-fg-muted">{t("ownHint")}</p>
        </fieldset>
      </SettingsSection>
      <ColorDialog
        open={before !== null}
        anchorRef={ownRef}
        value={accent}
        onChange={setAccent}
        onDone={() => setBefore(null)}
        onCancel={cancel}
      />
    </div>
  );
}
