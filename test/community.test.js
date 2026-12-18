// The leaderboard, lesson reports, admin numbers, Google log in and reminders.
import assert from "node:assert/strict";
import { createPublicKey, generateKeyPairSync, verify } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

// A throwaway database, set before the code opens it.
process.env.ACCOUNTS_DB = path.join(mkdtempSync(path.join(tmpdir(), "community-")), "test.db");
process.env.ADMIN_EMAILS = "Owner@Example.com, second@example.com";
process.env.GOOGLE_CLIENT_ID = "client-1";
process.env.GOOGLE_CLIENT_SECRET = "secret-1";

const auth = await import("@/modules/account/server/auth");
const points = await import("@/modules/community/server/points");
const feedback = await import("@/modules/community/server/feedback");
const google = await import("@/modules/account/server/google");
const push = await import("@/modules/reminder/server/push");
const { getDb } = await import("@/modules/account/server/db");

// A Wednesday; its week starts on Monday the 14th.
const NOW = new Date("2026-12-16T12:00:00Z");
const join = async (name, email) => (await auth.signUp({ name, email, password: "plum-train-47" })).user;

test("a week starts on Monday", () => {
  assert.equal(points.weekStart(NOW), "2026-12-14");
  assert.equal(points.weekStart(new Date("2026-12-14T00:00:00Z")), "2026-12-14");
  assert.equal(points.weekStart(new Date("2026-12-20T23:59:59Z")), "2026-12-14"); // Sunday
  assert.equal(points.weekStart(NOW, 1), "2026-12-07");
});

test("only this week's real lessons and challenges give points", () => {
  const data = {
    done: {
      "html/lists": "2026-12-14", // this week
      "html/forms": "2026-12-13", // last week
      "css/selectors": "2026-12-17", // tomorrow for a learner ahead of UTC
      "css/flexbox": "2026-12-25", // a made-up date
      "html/not-a-lesson": "2026-12-15",
    },
    challenges: { "js-double": "2026-12-15", "no-such-challenge": "2026-12-15" },
  };
  assert.equal(points.weekPoints(data, NOW), 2 * points.LESSON_POINTS + points.CHALLENGE_POINTS);
  assert.equal(points.weekPoints(null, NOW), 0);
  assert.equal(points.weekPoints({ done: [], challenges: "x" }, NOW), 0);
});

test("the leaderboard is in order, shortens names and knows your place", async () => {
  const ada = await join("Ada Lovelace", "ada@example.com");
  const bob = await join("bob", "bob@example.com");
  const cy = await join("Cy Young Person", "cy@example.com");
  points.saveScore(ada.id, { done: { "html/lists": "2026-12-15" } }, NOW);
  points.saveScore(bob.id, { done: { "html/lists": "2026-12-15", "html/forms": "2026-12-16" } }, NOW);
  points.saveScore(cy.id, { done: {} }, NOW);

  const board = points.leaderboard(ada.id, NOW);
  assert.deepEqual(board.top, [
    { place: 1, name: "bob", points: 20, you: false },
    { place: 2, name: "Ada L.", points: 10, you: true },
  ]);
  assert.deepEqual(board.you, { points: 10, place: 2 });
  assert.deepEqual(points.leaderboard(cy.id, NOW).you, { points: 0, place: null }); // no points: not on the list

  // Saving again replaces the score; a new week starts from zero.
  points.saveScore(ada.id, { done: { "html/lists": "2026-12-15" }, challenges: { "js-double": "2026-12-16" } }, NOW);
  assert.equal(points.leaderboard(ada.id, NOW).top[0].name, "Ada L.");
  assert.deepEqual(points.leaderboard(ada.id, new Date("2026-12-21T08:00:00Z")).top, []);
  assert.equal(JSON.stringify(board).includes("@"), false); // never an email address
});

test("lesson openings are counted and reports are kept for the admin", async () => {
  assert.equal(feedback.knownLesson("html/lists"), true);
  assert.equal(feedback.knownLesson("html/nope"), false);
  assert.equal(feedback.knownLesson(null), false);

  const at = NOW.getTime();
  feedback.countView("html/lists", at);
  feedback.countView("html/lists", at);
  feedback.countView("css/selectors", at - 40 * 24 * 60 * 60 * 1000); // too old for the list
  const user = await join("Reporter Person", "reporter@example.com");
  assert.equal(feedback.addReport("html/lists", "  The second example is missing a tag.  ", user.id, at), true);
  assert.equal(feedback.addReport("html/forms", "x".repeat(5000), null, at + 1), true);

  const stats = feedback.adminStats(at + 1000);
  assert.equal(stats.users.total, 4);
  assert.equal(stats.opens, 2);
  assert.equal(stats.lessons.length, 1);
  assert.equal(stats.lessons[0].opens, 2);
  assert.equal(stats.lessons[0].href, "/dashboard/courses/html/lists");
  assert.equal(stats.reports.length, 2);
  assert.equal(stats.reports[0].from, null); // newest first; a guest
  assert.equal(stats.reports[0].text.length, feedback.MAX_REPORT);
  assert.equal(stats.reports[1].from, "Reporter Person");
  assert.equal(stats.reports[1].text, "The second example is missing a tag.");

  assert.equal(feedback.removeReport(stats.reports[0].id), true);
  assert.equal(feedback.removeReport(stats.reports[0].id), false);
  assert.equal(feedback.adminStats(at).reports.length, 1);
});

test("contact messages reach the admin page, newest first, until they are dealt with", () => {
  assert.ok(feedback.addMessage("sara@example.com", "  Please add a Rust course.  ", 1000));
  assert.ok(feedback.addMessage("", "The quiz on lists is great.", 2000));

  const { messages } = feedback.adminStats(NOW.getTime());
  assert.deepEqual(messages.map((message) => [message.email, message.text]), [
    [null, "The quiz on lists is great."],
    ["sara@example.com", "Please add a Rust course."],
  ]);

  assert.ok(feedback.removeMessage(messages[0].id));
  assert.ok(!feedback.removeMessage(messages[0].id), "already gone");
  assert.equal(feedback.adminStats(NOW.getTime()).messages.length, 1);

  // A very long message is cut, not refused, by the store (the route refuses it first).
  feedback.addMessage("", "x".repeat(feedback.MAX_MESSAGE + 50), 3000);
  assert.equal(feedback.adminStats(NOW.getTime()).messages[0].text.length, feedback.MAX_MESSAGE);
});

test("the admin is named by ADMIN_EMAILS, whatever the capitals", async () => {
  assert.equal(auth.isAdmin("owner@example.com"), true);
  assert.equal(auth.isAdmin("SECOND@example.com"), true);
  assert.equal(auth.isAdmin("ada@example.com"), false);
  assert.equal(auth.isAdmin(""), false);
  const owner = await join("Owner", "owner@example.com");
  assert.equal(owner.admin, true);
  assert.equal((await auth.logIn({ email: "ada@example.com", password: "plum-train-47" })).user.admin, false);
});

// What Google's token address answers with: the claims sit in the middle part.
const tokenAnswer = (claims, ok = true) => async () => ({
  ok,
  json: async () => ({ id_token: `x.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.y` }),
});
const CLAIMS = {
  iss: "https://accounts.google.com",
  aud: "client-1",
  exp: Math.floor(Date.now() / 1000) + 600,
  sub: "g-123",
  email: "Grace@Example.com",
  email_verified: true,
  name: "Grace Hopper",
};

test("a Google answer is only believed when it is for this site and the email is verified", async () => {
  const profile = (claims, ok) => google.googleProfile("code", "http://localhost/cb", tokenAnswer(claims, ok));
  assert.deepEqual(await profile(CLAIMS), { id: "g-123", email: "Grace@Example.com", name: "Grace Hopper" });
  assert.equal(await profile({ ...CLAIMS, aud: "someone-else" }), null);
  assert.equal(await profile({ ...CLAIMS, iss: "https://evil.example" }), null);
  assert.equal(await profile({ ...CLAIMS, exp: 5 }), null);
  assert.equal(await profile({ ...CLAIMS, email_verified: false }), null);
  assert.equal(await profile({ ...CLAIMS, sub: "" }), null);
  assert.equal(await profile(CLAIMS, false), null);
  assert.equal(await google.googleProfile("code", "http://localhost/cb", async () => { throw new Error("offline"); }), null);

  const url = new URL(google.googleAuthUrl("state-1", "http://localhost/cb"));
  assert.equal(url.origin, "https://accounts.google.com");
  assert.equal(url.searchParams.get("state"), "state-1");
  assert.equal(url.searchParams.get("client_id"), "client-1");
  assert.equal(url.href.includes("secret-1"), false);
});

test("Google makes an account once, never joins a password account, and has no password to guess", async () => {
  const first = auth.enterWithGoogle({ id: "g-123", email: "Grace@Example.com", name: "Grace Hopper" });
  assert.equal(first.user.email, "grace@example.com");
  assert.equal(first.user.hasPassword, false);
  const again = auth.enterWithGoogle({ id: "g-123", email: "grace@example.com", name: "Changed" });
  assert.equal(again.user.id, first.user.id);
  assert.equal(again.user.name, "Grace Hopper");

  // Ada signed up with a password: a Google log in with her address is refused.
  assert.equal(auth.enterWithGoogle({ id: "g-999", email: "ada@example.com", name: "Ada" }).error, "googleExists");
  // No password opens a Google account, not even an empty one.
  assert.equal((await auth.logIn({ email: "grace@example.com", password: "" })).error, "wrong");
  assert.equal((await auth.logIn({ email: "grace@example.com", password: "plum-train-47" })).error, "wrong");

  // Deleting it asks for the email address instead.
  assert.equal((await auth.deleteAccount(first.user.id, "")).error, "wrong");
  assert.equal(auth.deleteGoogleAccount(first.user.id, "someone@example.com").error, "confirm");
  const ada = (await auth.logIn({ email: "ada@example.com", password: "plum-train-47" })).user;
  assert.equal(auth.deleteGoogleAccount(ada.id, "ada@example.com").error, "confirm"); // she has a password
  assert.deepEqual(auth.deleteGoogleAccount(first.user.id, " Grace@Example.com "), { ok: true });
});

test("reminders only go to real push services", () => {
  assert.equal(push.validEndpoint("https://fcm.googleapis.com/fcm/send/abc"), true);
  assert.equal(push.validEndpoint("https://updates.push.services.mozilla.com/wpush/v2/abc"), true);
  assert.equal(push.validEndpoint("https://web.push.apple.com/abc"), true);
  assert.equal(push.validEndpoint("http://fcm.googleapis.com/fcm/send/abc"), false);
  assert.equal(push.validEndpoint("https://fcm.googleapis.com.evil.example/x"), false);
  assert.equal(push.validEndpoint("https://localhost:3000/api/auth/me"), false);
  assert.equal(push.validEndpoint("https://169.254.169.254/latest"), false);
  assert.equal(push.validEndpoint(42), false);
  assert.equal(push.validZone("Asia/Karachi"), true);
  assert.equal(push.validZone("Mars/Base"), false);
});

test("a reminder is due in the evening, once, and only without study that day", () => {
  const evening = new Date("2026-12-16T14:30:00Z"); // 19:30 in Karachi
  assert.deepEqual(push.localTime(evening, "Asia/Karachi"), { day: "2026-12-16", hour: 19 });
  const device = { zone: "Asia/Karachi", reminded: null, days: ["2026-12-15"] };
  assert.equal(push.isDue(device, evening), true);
  assert.equal(push.isDue({ ...device, days: ["2026-12-16"] }, evening), false); // studied today
  assert.equal(push.isDue({ ...device, reminded: "2026-12-16" }, evening), false); // already reminded
  assert.equal(push.isDue(device, new Date("2026-12-16T05:00:00Z")), false); // 10 in the morning
  assert.equal(push.isDue({ ...device, zone: "America/New_York" }, evening), false); // 9:30 am there
});

test("due reminders are sent signed, noted, and dead addresses removed", async () => {
  const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  const open = publicKey.export({ format: "jwk" });
  process.env.VAPID_PUBLIC_KEY = Buffer.concat([Buffer.from([4]), Buffer.from(open.x, "base64url"), Buffer.from(open.y, "base64url")]).toString("base64url");
  process.env.VAPID_PRIVATE_KEY = privateKey.export({ format: "jwk" }).d;
  assert.equal(push.pushKey(), process.env.VAPID_PUBLIC_KEY);

  const lazy = await join("Lazy Learner", "lazy@example.com");
  const keen = await join("Keen Learner", "keen@example.com");
  auth.saveProgress(keen.id, { done: {}, days: ["2026-12-16"], last: null });
  const good = "https://fcm.googleapis.com/fcm/send/good";
  const dead = "https://fcm.googleapis.com/fcm/send/dead";
  assert.equal(push.subscribe(lazy.id, good, "Asia/Karachi"), true);
  assert.equal(push.subscribe(lazy.id, dead, "Asia/Karachi"), true);
  assert.equal(push.subscribe(keen.id, "https://fcm.googleapis.com/fcm/send/keen", "Asia/Karachi"), true);
  // An address that slipped into the database some other way is never called.
  getDb().prepare("INSERT INTO push (endpoint, user_id, zone) VALUES (?, ?, ?)").run("https://internal.example/steal", lazy.id, "Asia/Karachi");

  const calls = [];
  const send = async (url, options) => {
    calls.push({ url, options });
    return { ok: url === good, status: url === good ? 201 : 410 };
  };
  const evening = new Date("2026-12-16T14:30:00Z");
  assert.deepEqual(await push.sendReminders({ now: evening, send }), { sent: 1, removed: 1, failed: 0 });
  assert.deepEqual(calls.map((call) => call.url).sort(), [dead, good]);

  // The signature is real: it checks out against the public key.
  const [, token] = /^vapid t=([^,]+), k=/.exec(calls[0].options.headers.authorization);
  const [head, body, signature] = token.split(".");
  const key = createPublicKey({ format: "jwk", key: { kty: "EC", crv: "P-256", x: open.x, y: open.y } });
  assert.equal(verify("sha256", Buffer.from(`${head}.${body}`), { key, dsaEncoding: "ieee-p1363" }, Buffer.from(signature, "base64url")), true);
  assert.equal(JSON.parse(Buffer.from(body, "base64url")).aud, "https://fcm.googleapis.com");

  // Asked again the same evening: nobody is reminded twice.
  assert.deepEqual(await push.sendReminders({ now: evening, send }), { sent: 0, removed: 0, failed: 0 });
  // Deleting the account takes its devices with it.
  push.unsubscribe(good);
  assert.equal(getDb().prepare("SELECT COUNT(*) AS n FROM push WHERE user_id = ?").get(keen.id).n, 1);
  await auth.deleteAccount(keen.id, "plum-train-47");
  assert.equal(getDb().prepare("SELECT COUNT(*) AS n FROM push WHERE user_id = ?").get(keen.id).n, 0);
});

test("the whole Google log in: off to Google with a state, back with it, logged in on the page you came from", async () => {
  const start = await import("@/app/api/auth/google/route");
  const back = await import("@/app/api/auth/google/callback/route");

  const first = await start.GET(new Request("http://localhost/api/auth/google?from=/dashboard/leaderboard"));
  assert.equal(first.status, 302);
  const state = new URL(first.headers.get("location")).searchParams.get("state");
  const cookie = first.headers.get("set-cookie").split(";")[0];
  assert.match(first.headers.get("set-cookie"), /HttpOnly; SameSite=Lax/);

  const callback = (query, withCookie = true) =>
    back.GET(new Request(`http://localhost/api/auth/google/callback?${query}`, { headers: withCookie ? { cookie } : {} }));

  // Google is only asked when the state matches the cookie.
  const realFetch = globalThis.fetch;
  let asked = 0;
  globalThis.fetch = async (...args) => {
    asked += 1;
    return tokenAnswer({ ...CLAIMS, sub: "g-777", email: "linus@example.com", name: "Linus T" })(...args);
  };
  try {
    for (const bad of [await callback("code=abc&state=wrong"), await callback(`code=abc&state=${state}`, false), await callback(`state=${state}`)]) {
      assert.equal(bad.headers.get("location"), "/login?error=google");
    }
    assert.equal(asked, 0);

    const done = await callback(`code=abc&state=${state}`);
    assert.equal(asked, 1);
    assert.equal(done.status, 302);
    assert.equal(done.headers.get("location"), "/dashboard/leaderboard");
    const session = done.headers.getSetCookie().find((item) => item.startsWith(`${auth.SESSION_COOKIE}=`));
    const user = auth.userFor(new Request("http://localhost/x", { headers: { cookie: session.split(";")[0] } }));
    assert.equal(user.email, "linus@example.com");
    assert.equal(user.hasPassword, false);

    // An address outside the dashboard is never followed.
    const evil = await start.GET(new Request("http://localhost/api/auth/google?from=https://evil.example"));
    assert.match(evil.headers.get("set-cookie"), /\.%2Fdashboard;/);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("the contact form: anyone can write a little, only the admin can clear", async () => {
  const route = await import("@/app/api/contact/route");
  const send = (body, headers = {}) =>
    route.POST(new Request("http://localhost/api/contact", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) }));
  const clear = (id, cookie) =>
    route.DELETE(
      new Request("http://localhost/api/contact", { method: "DELETE", headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}) }, body: JSON.stringify({ id }) }),
    );
  const from = (ip) => ({ "x-forwarded-for": ip });
  const code = async (response) => (await response.json()).error?.code;

  // What is refused: no text, a broken email, too long, and a form post from another site.
  assert.equal(await code(await send({ text: "   " }, from("10.0.0.1"))), "invalid");
  assert.equal(await code(await send({ text: "Hi", email: "not-an-email" }, from("10.0.0.1"))), "email");
  assert.equal(await code(await send({ text: "x".repeat(feedback.MAX_MESSAGE + 1) }, from("10.0.0.1"))), "invalid");
  const form = await route.POST(new Request("http://localhost/api/contact", { method: "POST", headers: { "content-type": "text/plain" }, body: '{"text":"Hi"}' }));
  assert.equal(form.status, 400);

  // Three messages in ten minutes from one place, then a wait.
  for (let i = 0; i < 3; i += 1) assert.equal((await send({ text: `Hello ${i}`, email: i ? "" : "omar@example.com" }, from("10.0.0.2"))).status, 201);
  assert.equal((await send({ text: "One more" }, from("10.0.0.2"))).status, 429);

  const mine = feedback.adminStats().messages.filter((message) => message.text.startsWith("Hello"));
  assert.deepEqual(mine.map((message) => message.email).sort(), [null, null, "omar@example.com"].sort());

  // Clearing one: not a guest, not a learner, only the owner.
  const cookieOf = async (email) => `${auth.SESSION_COOKIE}=${(await auth.logIn({ email, password: "plum-train-47" })).token}`;
  await join("Contact Learner", "contact-learner@example.com");
  await join("Contact Owner", "second@example.com").catch(() => {});
  assert.equal((await clear(mine[0].id)).status, 401);
  assert.equal((await clear(mine[0].id, await cookieOf("contact-learner@example.com"))).status, 403);
  const done = await clear(mine[0].id, await cookieOf("second@example.com"));
  assert.deepEqual(await done.json(), { ok: true });
  assert.equal(feedback.adminStats().messages.filter((message) => message.text.startsWith("Hello")).length, 2);
});
