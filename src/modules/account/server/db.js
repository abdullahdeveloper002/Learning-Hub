// The accounts database: one SQLite file on this computer (data/learning.db).
// It uses the SQLite that comes with Node.js, so nothing extra is installed.
//
// This is for trying accounts locally. A website on Vercel has no disk that
// lasts, so going online needs a hosted database instead (only this file and
// auth.js would change).
import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";

// Loaded by name at run time, so the bundler leaves it alone.
const { DatabaseSync } = process.getBuiltinModule("node:sqlite");

let db;

export function getDb() {
  if (db) return db;

  const file = process.env.ACCOUNTS_DB ?? path.join(process.cwd(), "data", "learning.db");
  mkdirSync(path.dirname(file), { recursive: true });

  db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    -- One row per try (a log in, a sign up...), so the limits survive a restart.
    CREATE TABLE IF NOT EXISTS limits (
      key TEXT NOT NULL,
      at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS limits_key ON limits (key, at);
    CREATE TABLE IF NOT EXISTS progress (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      data TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
    -- Leaderboard: each learner's points for one week ("week" is its Monday).
    CREATE TABLE IF NOT EXISTS scores (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      week TEXT NOT NULL,
      points INTEGER NOT NULL,
      PRIMARY KEY (user_id, week)
    );
    CREATE INDEX IF NOT EXISTS scores_week ON scores (week, points);
    -- How often each lesson was opened on each day. A number only, never who.
    CREATE TABLE IF NOT EXISTS views (
      lesson TEXT NOT NULL,
      day TEXT NOT NULL,
      n INTEGER NOT NULL,
      PRIMARY KEY (lesson, day)
    );
    -- "Report a mistake" messages from lesson pages, for the admin page.
    CREATE TABLE IF NOT EXISTS reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lesson TEXT NOT NULL,
      text TEXT NOT NULL,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      at INTEGER NOT NULL
    );
    -- Messages sent from the contact page, for the admin page. The email is only
    -- there if the writer gave one, to be answered.
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT,
      text TEXT NOT NULL,
      at INTEGER NOT NULL
    );
    -- Devices that asked for the daily reminder. "reminded" is the learner's own
    -- date of the last one, so nobody gets two in a day.
    CREATE TABLE IF NOT EXISTS push (
      endpoint TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      zone TEXT NOT NULL,
      reminded TEXT
    );
  `);

  // Databases made before "Log in with Google" have no column for it.
  const columns = db.prepare("PRAGMA table_info(users)").all().map((column) => column.name);
  if (!columns.includes("google_id")) db.exec("ALTER TABLE users ADD COLUMN google_id TEXT");
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS users_google ON users (google_id) WHERE google_id IS NOT NULL");
  return db;
}
