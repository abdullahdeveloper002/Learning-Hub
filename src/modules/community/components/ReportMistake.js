"use client";

import { Flag } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { reportMistake } from "@/modules/community/lib/feedback";
import { Button } from "@/shared/components/ui/button";

const MAX = 1000;

// A quiet link under a lesson. It opens a small box to say what is wrong; the
// message goes to the site owner's admin page.
export default function ReportMistake({ lessonKey }) {
  const t = useTranslations("lesson");
  const common = useTranslations("common");
  const [state, setState] = useState("closed"); // closed | open | sending | failed | sent

  async function submit(event) {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("text").trim();
    if (!text) return;
    setState("sending");
    setState((await reportMistake(lessonKey, text)) ? "sent" : "failed");
  }

  if (state === "sent") {
    return (
      <p role="status" className="text-sm text-fg-muted">
        {t("reportThanks")}
      </p>
    );
  }

  if (state === "closed") {
    return (
      <button
        type="button"
        onClick={() => setState("open")}
        className="inline-flex items-center gap-1.5 self-start rounded-md py-1 text-sm text-fg-subtle transition-colors hover:text-foreground"
      >
        <Flag className="size-3.5" />
        {t("report")}
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="flex max-w-xl flex-col gap-3">
      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        {t("reportLabel")}
        <textarea
          name="text"
          required
          autoFocus
          rows={3}
          maxLength={MAX}
          dir="auto"
          className="w-full rounded-(--radius-control) border border-border bg-surface px-3 py-2 text-base font-normal text-foreground hover:border-border-strong focus:border-brand focus:outline-none sm:text-sm"
        />
      </label>
      {state === "failed" && (
        <p role="alert" className="text-sm text-danger">
          {t("reportFailed")}
        </p>
      )}
      <div className="flex gap-2">
        <Button type="submit" variant="primary" size="sm" disabled={state === "sending"}>
          {t("reportSend")}
        </Button>
        <Button size="sm" onClick={() => setState("closed")}>
          {common("cancel")}
        </Button>
      </div>
    </form>
  );
}
