"use client";

import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/shared/components/ui/button";

const MAX = 2000;
const FIELD =
  "w-full rounded-(--radius-control) border border-border bg-surface px-3 text-base font-normal text-foreground placeholder:text-fg-faint hover:border-border-strong focus:border-brand focus:outline-none sm:text-sm";

const PROBLEMS = {
  email: "That email address does not look right. Fix it, or leave the box empty.",
  tooMany: "You have sent several messages. Please wait ten minutes and try again.",
};

// The form on the contact page. The message goes to the site owner's admin page
// (see /api/contact). In English only, like the page around it.
export default function ContactForm() {
  const [state, setState] = useState("idle"); // idle | sending | sent
  const [problem, setProblem] = useState(null);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState("sending");
    setProblem(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: form.get("email").trim(), text: form.get("text").trim() }),
      });
      if (response.ok) return setState("sent");
      const code = (await response.json().catch(() => null))?.error?.code;
      setProblem(PROBLEMS[code] ?? "Could not send the message. Please try again.");
    } catch {
      setProblem("Could not send the message. Check your internet and try again.");
    }
    setState("idle");
  }

  if (state === "sent") {
    return (
      <div role="status" className="flex gap-3 rounded-lg border border-brand/20 bg-brand-soft px-4 py-3.5 text-sm text-foreground">
        <CircleCheck className="mt-0.5 size-4 shrink-0 text-brand-fg" />
        <p>
          <span className="block font-semibold">Thank you. Your message has arrived.</span>
          If you left an email address, we will answer there.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        Your message
        <textarea name="text" required rows={6} maxLength={MAX} dir="auto" className={`${FIELD} py-2`} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
        <span>
          Your email <span className="font-normal text-fg-subtle">(only if you want an answer)</span>
        </span>
        <input name="email" type="email" autoComplete="email" maxLength={200} placeholder="you@example.com" className={`${FIELD} h-(--h-md)`} />
      </label>
      {problem && (
        <p role="alert" className="text-sm text-danger">
          {problem}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button type="submit" variant="primary" size="lg" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"}
        </Button>
        <p className="text-xs text-fg-subtle">
          Kept only until we have answered.{" "}
          <Link href="/privacy" className="font-medium text-fg-muted transition-colors hover:text-foreground">
            Privacy policy
          </Link>
        </p>
      </div>
    </form>
  );
}
