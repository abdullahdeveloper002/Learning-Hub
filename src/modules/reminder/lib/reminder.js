"use client";

// The daily reminder on this device (the server side is reminder/server/push.js).
// Turning it on asks the browser for permission, gets this browser's push
// address and hands it to the site with the learner's time zone.

export const canRemind = () =>
  typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

async function subscription() {
  const registration = await navigator.serviceWorker.getRegistration("/");
  return (await registration?.pushManager.getSubscription()) ?? null;
}

const tell = (method, body) =>
  fetch("/api/push", { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

const zone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

// The key the site signs reminders with, or null when the site has none.
export async function reminderKey() {
  try {
    return (await (await fetch("/api/push", { cache: "no-store" })).json()).key ?? null;
  } catch {
    return null;
  }
}

// "unsupported" | "blocked" | "on" | "off"
export async function reminderState() {
  if (!canRemind()) return "unsupported";
  if (Notification.permission === "denied") return "blocked";
  const current = await subscription();
  if (!current) return "off";
  // Say again whose device this is: another account may have logged in here.
  tell("POST", { endpoint: current.endpoint, zone: zone() }).catch(() => {});
  return "on";
}

// Returns the new state, or "failed".
export async function startReminders(key) {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return permission === "denied" ? "blocked" : "off";

    await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
    const registration = await navigator.serviceWorker.ready;
    const made = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toBytes(key) });
    const response = await tell("POST", { endpoint: made.endpoint, zone: zone() });
    if (!response.ok) {
      await made.unsubscribe();
      return "failed";
    }
    return "on";
  } catch {
    return "failed";
  }
}

// Also called when logging out, so the next person on this device isn't reminded.
export async function stopReminders() {
  if (!canRemind()) return;
  try {
    const current = await subscription();
    if (!current) return;
    await tell("DELETE", { endpoint: current.endpoint }).catch(() => {});
    await current.unsubscribe();
  } catch {}
}

// "BKx3..." (base64url) as the bytes the browser asks for.
function toBytes(key) {
  const text = atob(key.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(text, (char) => char.charCodeAt(0));
}
