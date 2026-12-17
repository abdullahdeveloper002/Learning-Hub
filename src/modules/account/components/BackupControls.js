"use client";

import { Download, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { cleanProgress, currentProgress, joinProgress, replaceProgress } from "@/modules/learn/lib/progress";
import { Button } from "@/shared/components/ui/button";

const MAX_FILE = 600_000;

// Save your progress to a file, or load one back in (it is added to what you
// have, so nothing is lost).
export default function BackupControls() {
  const t = useTranslations("settings.backup");
  const input = useRef(null);
  const [message, setMessage] = useState(null); // { text, bad }

  function download() {
    const file = JSON.stringify({ app: "learning-hub", version: 1, data: currentProgress() }, null, 2);
    const url = URL.createObjectURL(new Blob([file], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `learning-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function restore(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (file.size > MAX_FILE) throw new Error("big");
      const parsed = JSON.parse(await file.text());
      if (parsed?.app !== "learning-hub") throw new Error("not ours");
      const data = cleanProgress(parsed.data);
      if (!data) throw new Error("bad");
      replaceProgress(joinProgress(data, currentProgress()));
      setMessage({ text: t("done"), bad: false });
    } catch {
      setMessage({ text: t("invalid"), bad: true });
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-4">
      <div className="min-w-0">
        <p className="text-sm text-fg-muted">{t("hint")}</p>
        {message && (
          <p role="status" className={`mt-1 text-sm font-medium ${message.bad ? "text-danger" : "text-brand-fg"}`}>
            {message.text}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={download}>
          <Download />
          {t("download")}
        </Button>
        <Button size="sm" onClick={() => input.current?.click()}>
          <Upload />
          {t("restore")}
        </Button>
        <input ref={input} type="file" accept="application/json,.json" onChange={restore} className="hidden" />
      </div>
    </div>
  );
}
