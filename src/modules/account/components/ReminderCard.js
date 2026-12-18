"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import SettingsSection from "@/modules/account/components/SettingsSection";
import { useAccount } from "@/modules/account/lib/account";
import { reminderKey, reminderState, startReminders, stopReminders } from "@/modules/reminder/lib/reminder";
import { Button } from "@/shared/components/ui/button";

// Settings: a notification in the evening on days without study. It needs an
// account (the site must know whether you studied), so guests don't see the
// card, and neither does anyone when the site has reminders switched off.
export default function ReminderCard() {
  const t = useTranslations("settings.reminder");
  const { status } = useAccount();
  const [key, setKey] = useState(null);
  const [state, setState] = useState(null); // null until the browser has been asked
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (status !== "in") return;
    let current = true;
    Promise.all([reminderKey(), reminderState()]).then(([foundKey, found]) => {
      if (!current) return;
      setKey(foundKey);
      setState(found);
    });
    return () => {
      current = false;
    };
  }, [status]);

  if (status !== "in" || !key || !state) return null;

  async function toggle() {
    setBusy(true);
    if (state === "on") {
      await stopReminders();
      setState("off");
    } else {
      setState(await startReminders(key));
    }
    setBusy(false);
  }

  const text = { on: t("on"), blocked: t("blocked"), unsupported: t("unsupported"), failed: t("failed") }[state] ?? t("off");

  return (
    <SettingsSection
      id="reminder"
      title={t("title")}
      description={text}
      action={
        state !== "unsupported" &&
        state !== "blocked" && (
          <Button variant={state === "on" ? "secondary" : "primary"} disabled={busy} onClick={toggle}>
            {state === "on" ? t("turnOff") : t("turnOn")}
          </Button>
        )
      }
    />
  );
}
