"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

// The moving pictures load their code only when a lesson has one. three.js is large,
// so lessons without a 3D scene never download it.

function Loading() {
  const t = useTranslations("visual");
  return (
    <div aria-busy className="grid min-h-56 place-items-center text-sm text-fg-subtle">
      {t("loading")}
    </div>
  );
}

export const Steps = dynamic(() => import("@/modules/learn/components/StepViewer"), { loading: Loading });
export const Scene = dynamic(() => import("@/modules/learn/components/Scene3D"), { ssr: false, loading: Loading });
