"use client";

import { ALargeSmall } from "lucide-react";
import { useTranslations } from "next-intl";
import { TEXT_SIZES, setTextSize, useTextSize } from "@/modules/theme/lib/text-size";
import Popover from "@/shared/components/ui/popover";
import SizeStepper from "@/shared/components/ui/size-stepper";

export function TextSizeStepper() {
  const t = useTranslations("common");
  return <SizeStepper label={t("textSize")} sizes={TEXT_SIZES} value={useTextSize()} onChange={setTextSize} />;
}

// In the header: makes everything in the app smaller or larger. Phones have no
// room for it there and find the same control in Settings.
export default function TextSizeMenu() {
  const t = useTranslations("common");
  return (
    <Popover label={t("textSize")} icon={<ALargeSmall className="size-5" />} className="max-sm:hidden">
      <div className="flex items-center gap-4">
        {t("textSize")}
        <TextSizeStepper />
      </div>
    </Popover>
  );
}
