"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { challengeHref } from "@/modules/learn/data/paths";
import { useProgress } from "@/modules/learn/lib/progress";

// /dashboard/challenges opens the first challenge you have not solved.
export default function OpenNextChallenge({ ids }) {
  const router = useRouter();
  const { challenges: solved, ready } = useProgress();
  const next = ids.find((id) => !solved[id]) ?? ids[0];

  useEffect(() => {
    if (ready) router.replace(challengeHref(next));
  }, [ready, next, router]);

  return null;
}
