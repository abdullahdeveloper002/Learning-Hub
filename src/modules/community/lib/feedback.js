"use client";

const send = (path, body) =>
  fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), keepalive: true });

// Tells the site a lesson was opened (a number only: see /api/views). Once per
// opening, and never an error: offline it is simply not counted.
let counted = null;
export function noteView(lesson) {
  if (counted === lesson) return;
  counted = lesson;
  send("/api/views", { lesson }).catch(() => {});
}

// Sends a "Report a mistake" message. Resolves to true when it arrived.
export async function reportMistake(lesson, text) {
  try {
    return (await send("/api/reports", { lesson, text })).ok;
  } catch {
    return false;
  }
}
