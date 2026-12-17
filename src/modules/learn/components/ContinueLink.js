"use client";

import { Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCatalog } from "@/modules/learn/components/CatalogProvider";
import { continueTarget, useProgress } from "@/modules/learn/lib/progress";
import { ButtonLink } from "@/shared/components/ui/button";

// Where to carry on, and what to call it: the sidebar's main button, and the
// same one on pages that need a way onward.
export function useContinue() {
  const nav = useTranslations("nav");
  const common = useTranslations("common");
  const { courses } = useCatalog();
  const { next, href, started } = continueTarget(useProgress(), courses);
  return { href, label: !next ? common("openPlayground") : started ? nav("continueLearning") : common("startLearning") };
}

export default function ContinueLink(props) {
  const { href, label } = useContinue();
  return (
    <ButtonLink href={href} {...props}>
      <Play />
      {label}
    </ButtonLink>
  );
}
