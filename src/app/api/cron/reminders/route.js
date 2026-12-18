import { timingSafeEqual } from "node:crypto";
import { fail, reply } from "@/modules/account/server/handlers";
import { sendReminders } from "@/modules/reminder/server/push";

// Sends the daily reminders that are due. Something has to open this address
// once an hour, with the secret from the setting CRON_SECRET:
//
//   Authorization: Bearer <CRON_SECRET>
//
// (Vercel Cron sends exactly that by itself; any other scheduler can too.)
// Without the setting, or with the wrong secret, it answers "not found".
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  if (!secret || given.length !== wanted.length || !timingSafeEqual(given, wanted)) return fail("notFound", 404);
  return reply(await sendReminders());
}
