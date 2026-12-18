// The daily reminder: a notification in the evening for learners who asked for
// it and have not studied that day.
//
// It uses Web Push. Each browser gives the site an address ("endpoint") at its
// own push service (Google, Mozilla, Apple, Microsoft); a signed, empty message
// sent there wakes the service worker (public/sw.js), which shows the text.
// The signing keys are VAPID_PUBLIC_KEY and VAPID_PRIVATE_KEY (make a pair with
// `node scripts/vapid.mjs`); without them reminders are switched off.
//
// Nothing sends by itself: something must open /api/cron/reminders once an hour
// (see that file).
import "server-only";
import { createPrivateKey, sign } from "node:crypto";
import { getDb } from "@/modules/account/server/db";
import { siteUrl } from "@/shared/lib/site";

// The only places a message is ever sent to. An "endpoint" comes from the
// browser, so without this list it could point the server at any address.
const SERVICES = [/^fcm\.googleapis\.com$/, /\.push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/, /\.push\.apple\.com$/];
const MAX_DEVICES = 10;
const FROM_HOUR = 17; // reminders go out between 5 pm and 10 pm, the learner's own time
const TO_HOUR = 22;
const AT_ONCE = 10;

// The public key (the browser needs it to subscribe), or null when reminders are off.
export const pushKey = () => (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY ? process.env.VAPID_PUBLIC_KEY : null);

export function validEndpoint(endpoint) {
  if (typeof endpoint !== "string" || endpoint.length > 1000) return false;
  try {
    const url = new URL(endpoint);
    return url.protocol === "https:" && !url.port && SERVICES.some((service) => service.test(url.hostname));
  } catch {
    return false;
  }
}

// A time zone name such as "Asia/Karachi".
export function validZone(zone) {
  if (typeof zone !== "string" || zone.length > 64) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

// Returns false when the account already has too many devices.
export function subscribe(userId, endpoint, zone) {
  const db = getDb();
  const mine = db.prepare("SELECT COUNT(*) AS n FROM push WHERE user_id = ? AND endpoint <> ?").get(userId, endpoint).n;
  if (mine >= MAX_DEVICES) return false;
  db.prepare(
    "INSERT INTO push (endpoint, user_id, zone) VALUES (?, ?, ?) ON CONFLICT(endpoint) DO UPDATE SET user_id = excluded.user_id, zone = excluded.zone",
  ).run(endpoint, userId, zone);
  return true;
}

export function unsubscribe(endpoint) {
  getDb().prepare("DELETE FROM push WHERE endpoint = ?").run(endpoint);
}

// The date and hour it is in `zone`: { day: "2026-12-18", hour: 19 }.
export function localTime(now, zone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" })
      .formatToParts(now)
      .map((part) => [part.type, part.value]),
  );
  return { day: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

// The "Authorization" a push service asks for: a short signed note saying who is sending.
export function vapidHeader(endpoint, now = Date.now()) {
  const publicKey = Buffer.from(process.env.VAPID_PUBLIC_KEY, "base64url"); // 0x04, then x and y (32 bytes each)
  const key = createPrivateKey({
    format: "jwk",
    key: {
      kty: "EC",
      crv: "P-256",
      x: publicKey.subarray(1, 33).toString("base64url"),
      y: publicKey.subarray(33, 65).toString("base64url"),
      d: process.env.VAPID_PRIVATE_KEY,
    },
  });
  const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const site = siteUrl();
  const sub = contact ? `mailto:${contact}` : site.startsWith("https:") ? site : "mailto:reminders@learninghub.invalid";
  const part = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const text = `${part({ typ: "JWT", alg: "ES256" })}.${part({ aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 12 * 60 * 60, sub })}`;
  const signature = sign("sha256", Buffer.from(text), { key, dsaEncoding: "ieee-p1363" }).toString("base64url");
  return `vapid t=${text}.${signature}, k=${process.env.VAPID_PUBLIC_KEY}`;
}

// Is this device due a reminder now? Evening there, not reminded today, and
// nothing studied today (`days` are the dates the learner studied on).
export function isDue({ zone, reminded, days }, now) {
  const { day, hour } = localTime(now, zone);
  return hour >= FROM_HOUR && hour < TO_HOUR && reminded !== day && !days.includes(day);
}

// Sends every reminder that is due. Safe to call as often as you like.
export async function sendReminders({ now = new Date(), send = fetch } = {}) {
  const result = { sent: 0, removed: 0, failed: 0 };
  if (!pushKey()) return result;

  const db = getDb();
  const due = db
    .prepare("SELECT push.endpoint, push.zone, push.reminded, progress.data FROM push LEFT JOIN progress ON progress.user_id = push.user_id")
    .all()
    .filter((row) => {
      let days = [];
      try {
        days = JSON.parse(row.data ?? "null")?.days ?? [];
      } catch {}
      return validEndpoint(row.endpoint) && validZone(row.zone) && isDue({ ...row, days: Array.isArray(days) ? days : [] }, now);
    });

  async function remind({ endpoint, zone }) {
    try {
      const response = await send(endpoint, {
        method: "POST",
        // No text travels with it (the service worker fetches the words). If the
        // device is off for four hours, the reminder is dropped: by then it is stale.
        headers: { authorization: vapidHeader(endpoint, now.getTime()), ttl: "14400", urgency: "normal" },
        redirect: "error",
        signal: AbortSignal.timeout(10_000),
      });
      if (response.status === 404 || response.status === 410) {
        unsubscribe(endpoint); // the browser has dropped this address
        result.removed += 1;
      } else if (response.ok) {
        db.prepare("UPDATE push SET reminded = ? WHERE endpoint = ?").run(localTime(now, zone).day, endpoint);
        result.sent += 1;
      } else {
        result.failed += 1;
      }
    } catch {
      result.failed += 1;
    }
  }

  for (let i = 0; i < due.length; i += AT_ONCE) await Promise.all(due.slice(i, i + AT_ONCE).map(remind));
  return result;
}
