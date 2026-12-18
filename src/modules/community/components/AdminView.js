"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Container, PageHeader } from "@/shared/components/ui/layout";

const ROW = "flex flex-wrap items-center gap-x-4 gap-y-1 px-6 py-3 text-sm max-sm:px-4";
const EMPTY = "px-6 py-5 text-sm text-fg-muted max-sm:px-4";

const when = (time) => new Date(time).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

// The site owner's page: accounts, the lessons opened most, the mistake reports
// learners sent, and the messages from the contact page. `stats` comes from community/server/feedback.js.
// In English only: it has one reader.
export default function AdminView({ stats }) {
  const router = useRouter();
  const [busy, setBusy] = useState(null);
  const [failed, setFailed] = useState(false);

  // `path`: /api/reports for a mistake report, /api/contact for a message.
  async function done(path, id) {
    setBusy(`${path}:${id}`);
    setFailed(false);
    try {
      const response = await fetch(path, {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!response.ok) throw new Error();
      router.refresh();
    } catch {
      setFailed(true);
    }
    setBusy(null);
  }

  const numbers = [
    ["Accounts", stats.users.total],
    ["New this week", stats.users.fresh],
    ["Active this week", stats.users.active],
    ["Lessons opened this week", stats.opens],
  ];

  return (
    <div dir="ltr">
      <PageHeader title="Admin" />
      <Container className="flex flex-col gap-6 py-6">
        {failed && (
          <p role="alert" className="text-sm text-danger">
            Could not remove it. Try again.
          </p>
        )}
        {/* The gaps between the cells show the darker box behind: hairlines. */}
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
          {numbers.map(([label, value]) => (
            <div key={label} className="flex flex-col gap-2 bg-surface p-4 md:p-5">
              <dt className="text-xs font-medium text-fg-muted md:text-sm">{label}</dt>
              <dd className="text-2xl font-semibold leading-none tracking-tight text-foreground tabular-nums md:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid items-start gap-6 xl:grid-cols-2">
          <Card aria-labelledby="top-lessons">
            <CardHeader id="top-lessons" title="Most opened lessons" description="The last 30 days." />
            {stats.lessons.length === 0 ? (
              <p className={EMPTY}>No lesson has been opened yet.</p>
            ) : (
              <ol className="divide-y divide-border">
                {stats.lessons.map((lesson, index) => (
                  <li key={lesson.href} className={ROW}>
                    <span className="w-5 shrink-0 text-center tabular-nums text-fg-subtle">{index + 1}</span>
                    <Link href={lesson.href} className="min-w-0 truncate font-medium text-foreground hover:text-brand-fg">
                      {lesson.title}
                    </Link>
                    <span className="text-fg-subtle">{lesson.course}</span>
                    <span className="ms-auto shrink-0 tabular-nums text-fg-muted">{lesson.opens}</span>
                  </li>
                ))}
              </ol>
            )}
          </Card>

          <Card aria-labelledby="reports">
            <CardHeader id="reports" title="Mistake reports" description="Sent with “Report a mistake” on a lesson. Press Done when one is dealt with." />

            {stats.reports.length === 0 ? (
              <p className={EMPTY}>No reports.</p>
            ) : (
              <ul className="divide-y divide-border">
                {stats.reports.map((report) => (
                  <li key={report.id} className="flex items-start gap-4 px-6 py-4 text-sm max-sm:px-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-fg-subtle">
                        {report.href ? (
                          <Link href={report.href} className="font-medium text-brand-fg">
                            {report.course}: {report.title}
                          </Link>
                        ) : (
                          report.title
                        )}{" "}
                        · {report.from ?? "Guest"} · {when(report.at)}
                      </p>
                      <p dir="auto" className="mt-1 whitespace-pre-wrap break-words text-foreground">
                        {report.text}
                      </p>
                    </div>
                    <Button size="sm" disabled={busy === `/api/reports:${report.id}`} onClick={() => done("/api/reports", report.id)}>
                      Done
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <Card aria-labelledby="messages">
          <CardHeader id="messages" title="Messages" description="Sent from the contact page. Answer by email if an address was left, then press Done." />
          {stats.messages.length === 0 ? (
            <p className={EMPTY}>No messages.</p>
          ) : (
            <ul className="divide-y divide-border">
              {stats.messages.map((message) => (
                <li key={message.id} className="flex items-start gap-4 px-6 py-4 text-sm max-sm:px-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-fg-subtle">
                      {message.email ? (
                        <a href={`mailto:${message.email}`} className="font-medium text-brand-fg">
                          {message.email}
                        </a>
                      ) : (
                        "No email left"
                      )}{" "}
                      · {when(message.at)}
                    </p>
                    <p dir="auto" className="mt-1 whitespace-pre-wrap break-words text-foreground">
                      {message.text}
                    </p>
                  </div>
                  <Button size="sm" disabled={busy === `/api/contact:${message.id}`} onClick={() => done("/api/contact", message.id)}>
                    Done
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </Container>
    </div>
  );
}
