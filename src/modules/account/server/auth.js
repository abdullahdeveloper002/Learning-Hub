// Sign up, log in and who is asking. Passwords are never stored: only a salted
// scrypt hash. The browser holds a random session token in an HttpOnly cookie,
// and only a hash of that token is stored here.
import "server-only";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { getDb } from "@/modules/account/server/db";

const scryptAsync = promisify(scrypt);

export const SESSION_COOKIE = "lh_session";
const SESSION_DAYS = 30;
const SESSION_SECONDS = SESSION_DAYS * 24 * 60 * 60;

// "salt:hash", both in hex.
async function hashPassword(password) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 64);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

async function checkPassword(password, stored) {
  const [salt, hash] = stored.split(":");
  const expected = Buffer.from(hash, "hex");
  const actual = await scryptAsync(password, Buffer.from(salt, "hex"), expected.length);
  return timingSafeEqual(actual, expected);
}

// Checked against when the email is unknown, so a wrong email takes as long as a wrong password.
const DUMMY = hashPassword("not-a-real-password");

const sha = (value) => createHash("sha256").update(value).digest("hex");
const now = () => Math.floor(Date.now() / 1000);

// The site owner's addresses, from ADMIN_EMAILS ("a@x.com, b@y.com"). They see the Admin page.
export function isAdmin(email) {
  const list = (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((item) => item.trim());
  return Boolean(email) && list.includes(String(email).toLowerCase());
}

// What the browser may know. `hasPassword` is false for an account made with
// "Continue with Google": it has no password to ask for.
const publicUser = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  hasPassword: Boolean(row.password_hash),
  admin: isAdmin(row.email),
});

// Passwords every guessing list starts with. (Not a full list: the rule is "not
// the obvious ones", and length 8 is the other half.)
const COMMON = new Set(
  ("12345678 123456789 1234567890 11111111 00000000 87654321 password password1 password12 password123 passw0rd p@ssword p@ssw0rd " +
    "qwertyui qwerty123 qwertyuiop 1q2w3e4r 1qaz2wsx iloveyou letmein1 welcome1 admin123 abc12345 abcd1234 asdfghjk zxcvbnm1 " +
    "football baseball superman trustno1 whatever monkey123 dragon12 sunshine1 princess1 changeme").split(" "),
);

export function validate({ name, email, password }, { needName, checkStrength = false } = {}) {
  if (needName && (typeof name !== "string" || !name.trim() || name.trim().length > 60)) return "name";
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "email";
  if (typeof password !== "string" || password.length < 8 || password.length > 200) return "password";
  if (checkStrength) {
    const plain = password.toLowerCase();
    if (COMMON.has(plain) || /^(.)\1+$/.test(plain) || plain === email.trim().toLowerCase()) return "common";
  }
  return null;
}

function startSession(userId) {
  const token = randomBytes(32).toString("base64url");
  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(now());
  db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").run(sha(token), userId, now() + SESSION_SECONDS);
  return token;
}

export async function signUp({ name, email, password }) {
  const db = getDb();
  const address = email.trim().toLowerCase();
  if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(address)) return { error: "taken" };

  const { lastInsertRowid } = db
    .prepare("INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, ?)")
    .run(name.trim(), address, await hashPassword(password), now());
  const id = Number(lastInsertRowid);
  return { user: publicUser({ id, name: name.trim(), email: address, password_hash: "set" }), token: startSession(id) };
}

export async function logIn({ email, password }) {
  const row = getDb().prepare("SELECT * FROM users WHERE email = ?").get(email.trim().toLowerCase());
  // An account made with Google has no password: nothing typed here opens it.
  const ok = await checkPassword(password, row?.password_hash || (await DUMMY));
  if (!row || !row.password_hash || !ok) return { error: "wrong" };
  return { user: publicUser(row), token: startSession(row.id) };
}

// "Continue with Google": `profile` is { id, email, name }, already checked with
// Google (google.js). The first time it makes the account. An email that already
// has a password account is NOT joined to it: anyone can sign up with an address
// they don't own, so joining would hand them the real owner's account.
export function enterWithGoogle({ id, email, name }) {
  const db = getDb();
  const address = email.trim().toLowerCase();
  let row = db.prepare("SELECT * FROM users WHERE google_id = ?").get(id);
  if (!row) {
    if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(address)) return { error: "googleExists" };
    if (signupsFull()) return { error: "tooMany" };
    const shown = String(name ?? "").trim().slice(0, 60) || address.split("@")[0].slice(0, 60);
    db.prepare("INSERT INTO users (name, email, password_hash, created_at, google_id) VALUES (?, ?, '', ?, ?)").run(shown, address, now(), id);
    row = db.prepare("SELECT * FROM users WHERE google_id = ?").get(id);
  }
  return { user: publicUser(row), token: startSession(row.id) };
}

// Remove the account for good: the user, its sessions and its saved progress
// (the tables are linked with ON DELETE CASCADE). The password is asked again.
export async function deleteAccount(userId, password) {
  const row = getDb().prepare("SELECT * FROM users WHERE id = ?").get(userId);
  if (!row || !row.password_hash || !(await checkPassword(password, row.password_hash))) return { error: "wrong" };
  getDb().prepare("DELETE FROM users WHERE id = ?").run(userId);
  return { ok: true };
}

// The same for an account made with Google, which has no password: the learner
// types their email address instead.
export function deleteGoogleAccount(userId, email) {
  const row = getDb().prepare("SELECT * FROM users WHERE id = ?").get(userId);
  if (!row || row.password_hash || String(email).trim().toLowerCase() !== row.email) return { error: "confirm" };
  getDb().prepare("DELETE FROM users WHERE id = ?").run(userId);
  return { ok: true };
}

export function logOut(token) {
  if (token) getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha(token));
}

// The user for the session cookie of `request`, or null.
export const userFor = (request) => userForToken(readCookie(request, SESSION_COOKIE));

// The same, for a page that has read the cookie itself.
export function userForToken(token) {
  if (!token) return null;
  const row = getDb()
    .prepare("SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token_hash = ? AND sessions.expires_at > ?")
    .get(sha(token), now());
  return row ? publicUser(row) : null;
}

export function readCookie(request, name) {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return null;
}

// Set-Cookie text. `Secure` only over https (localhost over http would drop it).
export function sessionCookie(request, token) {
  const secure = new URL(request.url).protocol === "https:" || request.headers.get("x-forwarded-proto") === "https";
  const flags = `Path=/; HttpOnly; SameSite=Lax; Max-Age=${token ? SESSION_SECONDS : 0}${secure ? "; Secure" : ""}`;
  return `${SESSION_COOKIE}=${token ?? ""}; ${flags}`;
}

// Limits. Every try is a row in the database (table "limits"), so they hold
// after a restart and for every copy of the server that shares the database.
const LONGEST_MS = 60 * 60 * 1000; // rows older than this are never needed

// Note one more try under `key` and say how many there were in the last `windowMs`.
function hit(key, windowMs) {
  const db = getDb();
  const stamp = Date.now();
  db.prepare("DELETE FROM limits WHERE at < ?").run(stamp - LONGEST_MS);
  db.prepare("INSERT INTO limits (key, at) VALUES (?, ?)").run(key, stamp);
  return countHits(key, windowMs);
}

function countHits(key, windowMs) {
  return getDb().prepare("SELECT COUNT(*) AS n FROM limits WHERE key = ? AND at > ?").get(key, Date.now() - windowMs).n;
}

// Who is asking. The LAST address in X-Forwarded-For is the one our own proxy
// added; the ones before it were typed by the caller and can be made up.
function visitor(request) {
  const list = (request.headers.get("x-forwarded-for") ?? "").split(",");
  return list[list.length - 1].trim() || "local";
}

// Too many tries from one place: wait.
export function tooMany(request) {
  return hit(`ip:${visitor(request)}`, 10 * 60 * 1000) > 12;
}

// The same idea for other things one place can send (`what`: "report", "view"...):
// more than `max` in ten minutes is refused.
export function tooManyOf(request, what, max) {
  return hit(`${what}:${visitor(request)}`, 10 * 60 * 1000) > max;
}

// Wrong passwords for one ACCOUNT, whatever address they come from. Guessing one
// password per address (a made-up X-Forwarded-For each time) doesn't get round it.
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_WRONG = 10;
const wrongKey = (email) => `wrong:${String(email).trim().toLowerCase()}`;

export function loginLocked(email) {
  return countHits(wrongKey(email), LOGIN_WINDOW_MS) >= MAX_WRONG;
}

export function noteLogin(email, success) {
  if (success) getDb().prepare("DELETE FROM limits WHERE key = ?").run(wrongKey(email));
  else hit(wrongKey(email), LOGIN_WINDOW_MS);
}

// New accounts across the whole site, so one person can't fill the database by
// changing address each time.
export function signupsFull() {
  return hit("signup:all", LONGEST_MS) > 60;
}

// Progress saved to the account.
export function readProgress(userId) {
  const row = getDb().prepare("SELECT data, updated_at FROM progress WHERE user_id = ?").get(userId);
  return row ? { data: JSON.parse(row.data), updatedAt: row.updated_at } : { data: null, updatedAt: 0 };
}

export function saveProgress(userId, data) {
  const updatedAt = Date.now();
  getDb()
    .prepare(
      "INSERT INTO progress (user_id, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at",
    )
    .run(userId, JSON.stringify(data), updatedAt);
  return updatedAt;
}
