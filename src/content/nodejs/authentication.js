import { ask } from "@/content/ask";

const lesson = {
  id: "authentication",
  title: "Passwords and log in",
  minutes: 10,
  body: [
    { definition: "Authentication means checking who a user is, most often with an email and a password. A safe server can check a password without ever storing it." },
    "Databases get stolen, even from large companies. If the passwords are in the database, the thief has all of them, and many people use the same password on other sites. So the rule is: never store a password. Store a hash of it.",
    "A hash function turns a text into a string of fixed length. It works in one direction only: nobody can turn the hash back into the password. A salt is a random value that is mixed in before hashing, a new one for every user. With a salt, two users with the same password get different hashes. `scrypt`, from the built-in `node:crypto` module, is a hash function made for passwords. It is slow on purpose. One log in costs a small part of a second. An attacker who has to try billions of guesses pays that price for every one. The npm packages `bcrypt` and `argon2` do the same job, and you will meet them in many projects.",
    {
      flow: [["Password", "from the form"], ["Add a salt", "random, per user"], ["scrypt", "slow on purpose"], ["Save", "salt and hash"]],
      caption: "Signing up. The password itself is never saved.",
    },

    { heading: "Hashing a password" },
    "Save this as `passwords.js`. It exports one function for signing up and one for logging in.",
    {
      code: `import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await scryptAsync(password, salt, 64);
  return \`\${salt}:\${key.toString("hex")}\`;
}

export async function checkPassword(password, stored) {
  const [salt, savedKey] = stored.split(":");
  const key = await scryptAsync(password, salt, 64);
  return timingSafeEqual(key, Buffer.from(savedKey, "hex"));
}`,
    },
    {
      table: [
        ["Part", "What it does"],
        ["`randomBytes(16)`", "Makes 16 random bytes for the salt"],
        ["`promisify(scrypt)`", "Turns the callback function `scrypt` into one you can `await`"],
        ["`scryptAsync(password, salt, 64)`", "Makes a hash of 64 bytes, as a buffer"],
        ["`salt:hash`", "What you save in the database. The salt is not a secret"],
        ["`timingSafeEqual(a, b)`", "Compares two buffers of the same length"],
      ],
    },
    {
      code: `import { hashPassword } from "./passwords.js";

const first = await hashPassword("mango-river-42");
const second = await hashPassword("mango-river-42");

console.log(first);
console.log(second);
console.log(first === second);`,
      output: `424c1dbf1c5d696453771578f45cfc4a:3a4258a74e0593e31b028aa272173ad65b33824a05a355ad97470c76a3ac149a37c08e945f3313c98be2ebb513d201235e67aced23f15ecd1a2717f0df59051b
f12b3b95064979c1492cec98b30e906c:4b8fe5f8702c43ac43e45d13cee07e5244a2a7c76e0136b21d2973d537b4932aa657f8ec37cd885edcab475451e08ecb39d9a6bb02a8edbe349af19c3e677416
false`,
    },
    "Your output will be different, because the salt is random. The same password gave two different results. A thief cannot see which users share a password.",

    { heading: "Checking a password" },
    "At log in, take the salt from the saved value, hash the typed password with it and compare the two hashes. Do not compare with `===`. It stops at the first character that differs, so the time it takes tells an attacker a little about the hash. `timingSafeEqual` takes the same time whatever the values are.",
    {
      code: `import { hashPassword, checkPassword } from "./passwords.js";

const stored = await hashPassword("mango-river-42");

console.log(await checkPassword("mango-river-42", stored));
console.log(await checkPassword("mango-river-43", stored));`,
      output: `true
false`,
    },

    { heading: "A log in route" },
    "The route answers with the same message when the email is unknown and when the password is wrong. A different message for each would tell a stranger which emails have an account. Status `401` means the client has not proved who it is.",
    {
      code: `app.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "email and password are required" });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !(await checkPassword(password, user.password_hash))) {
    return res.status(401).json({ error: "Wrong email or password" });
  }

  res.json({ message: "Logged in" });
});`,
    },

    { heading: "Remembering who is logged in" },
    "Each HTTP request stands alone. The server does not know that the next request comes from the person who logged in a second ago. So after a correct password, the server hands the client something to show with every later request. There are two common ways.",
    {
      compare: [
        { title: "Session with a cookie", lines: ["The server makes a long random id and saves which user it belongs to", "The id goes to the browser in a cookie", "The browser sends the cookie back with every request", "Log out: the server deletes the id"] },
        { title: "Token", lines: ["The server signs a small text that holds the user id. JWT is a common format", "The client keeps the token and sends it in the `Authorization` header", "The server checks the signature and saves nothing", "Hard to cancel before it expires"] },
      ],
      caption: "Sessions are the simpler choice for a website. Tokens are common for phone apps and for APIs used by other programs.",
    },
    "A session id must be impossible to guess. Make it with `randomBytes(32).toString(\"hex\")`, never with `Math.random`. In Express, `res.cookie(\"session\", id, { httpOnly: true, secure: true, sameSite: \"lax\" })` sends the id as a cookie. `httpOnly` hides the cookie from JavaScript in the page. `secure` sends it only over HTTPS. `sameSite` keeps the cookie out of most requests that other websites make in the user's name.",

    { heading: "What this lesson leaves out" },
    "This is the core idea, not a complete system. A real log in also needs the things below. For a product with real users, use a well tested library or a log in service, and do not write it all yourself.",
    {
      list: [
        "HTTPS everywhere, so passwords and cookies cannot be read on the way.",
        "A limit on log in attempts, so nobody can try thousands of passwords.",
        "Sessions that expire, saved in a database and not in a `Map` that is emptied on every restart.",
        "Email confirmation and a safe way to reset a forgotten password.",
        "Protection against forged requests from other sites, known as CSRF.",
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Storing the password as it is, or hiding it with something that can be turned back. Only a hash is safe.",
        "Using a fast hash such as MD5 or SHA-256 for passwords. They are built for speed, so an attacker can test billions of guesses in a second.",
        "Using one salt for every user. Each user needs a new random salt.",
        "Printing passwords with `console.log`, or sending them in a query string. Both end up in log files.",
      ],
    },
  ],
  quiz: [
    ask("What does a server save for a user's password?", ["The password itself", "A salt and a hash of the password", "The password, written backwards"], 1, "A hash cannot be turned back into the password."),
    ask("Why does every user get a different salt?", ["So equal passwords do not give equal hashes", "So hashing is faster", "So the password can be recovered"], 0, "The salt makes each hash different, even for the same password."),
    ask("Why compare hashes with `timingSafeEqual` and not `===`?", ["`===` does not work on strings", "It is shorter to write", "Its running time does not reveal anything about the values"], 2, "`===` stops at the first difference, and that time can be measured."),
    ask("In a session with a cookie, what does the browser hold?", ["The password", "A random id that the server can look up", "The whole user record"], 1, "The id means nothing by itself. The server knows which user it belongs to."),
  ],
};

export default lesson;
