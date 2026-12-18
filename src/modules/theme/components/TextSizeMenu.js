"use client";

import { useTranslations } from "next-intl";
import { TEXT_SIZES, setTextSize, useTextSize } from "@/modules/theme/lib/text-size";
import SizeStepper from "@/shared/components/ui/size-stepper";

// Makes everything in the app smaller or larger. It is in Settings > Appearance.
export function TextSizeStepper() {
  const t = useTranslations("common");
  return <SizeStepper label={t("textSize")} sizes={TEXT_SIZES} value={useTextSize()} onChange={setTextSize} />;
}
