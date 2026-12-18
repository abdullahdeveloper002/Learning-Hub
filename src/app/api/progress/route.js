import { readProgress, saveProgress, userFor } from "@/modules/account/server/auth";
import { fail, readJson, reply } from "@/modules/account/server/handlers";
import { saveScore } from "@/modules/community/server/points";

const MAX_BYTES = 500_000;

// The progress saved to the account: { data, updatedAt } (data is null if none yet).
export async function GET(request) {
  const user = userFor(request);
  if (!user) return fail("login", 401);
  return reply(readProgress(user.id));
}

// Replaces it with { data: { done, days, last, scores, saved, notes, challenges } } (null clears it).
export async function PUT(request) {
  const user = userFor(request);
  if (!user) return fail("login", 401);
  const body = await readJson(request);
  if (!body || !("data" in body)) return fail("invalid");

  const data = body.data;
  if (data !== null) {
    const isObject = (v) => v === undefined || (v && typeof v === "object" && !Array.isArray(v));
    const valid =
      typeof data === "object" &&
      data.done &&
      typeof data.done === "object" &&
      Array.isArray(data.days) &&
      isObject(data.scores) &&
      isObject(data.notes) &&
      isObject(data.challenges) &&
      (data.saved === undefined || Array.isArray(data.saved));
    if (!valid || JSON.stringify(data).length > MAX_BYTES) return fail("invalid");
  }
  const updatedAt = saveProgress(user.id, data);
  saveScore(user.id, data); // the weekly leaderboard
  return reply({ updatedAt });
}
