import { userFor } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";
import { pushKey, subscribe, unsubscribe, validEndpoint, validZone } from "@/modules/reminder/server/push";

// The key a browser needs to turn the daily reminder on (null: reminders are off on this site).
export async function GET() {
  return reply({ key: pushKey() });
}

// Turn it on for this device: { endpoint, zone } (the browser's push address and time zone).
export async function POST(request) {
  const user = userFor(request);
  if (!user) return fail("login", 401);
  const body = await readJson(request);
  if (!pushKey() || !body || !validEndpoint(body.endpoint) || !validZone(body.zone)) return fail("invalid");
  if (!subscribe(user.id, body.endpoint, body.zone)) return fail("tooMany", 429);
  return reply({ ok: true }, 201);
}

// Turn it off: { endpoint }. The address is long and random and only that
// browser knows it, so knowing it is enough (logging out uses this too).
export async function DELETE(request) {
  const body = await readJson(request);
  if (!body || !validEndpoint(body.endpoint)) return fail("invalid");
  unsubscribe(body.endpoint);
  return reply({ ok: true });
}
