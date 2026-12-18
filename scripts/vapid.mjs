// Makes the pair of keys the daily reminder needs. Run it once:
//
//   node scripts/vapid.mjs
//
// and copy the two lines it prints into .env.local (on this computer) or into
// the settings of the website's host. Keep the private key secret. Making a new
// pair later switches off the reminders people already turned on.
import { generateKeyPairSync } from "node:crypto";

const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
const jwk = privateKey.export({ format: "jwk" });
const open = publicKey.export({ format: "jwk" });
const point = Buffer.concat([Buffer.from([4]), Buffer.from(open.x, "base64url"), Buffer.from(open.y, "base64url")]);

console.log(`VAPID_PUBLIC_KEY=${point.toString("base64url")}`);
console.log(`VAPID_PRIVATE_KEY=${jwk.d}`);
