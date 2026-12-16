const fs = require("node:fs");
const path = require("node:path");

for (const envFilename of [".env.local", ".env"]) {
  const envFile = path.resolve(__dirname, "..", envFilename);
  if (fs.existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }
}

const rawPhoneNumber = process.env.WHATSAPP_NUMBER || "917307245373";
const whatsappNumber = rawPhoneNumber.replace(/\D/g, "");
if (rawPhoneNumber && !/^\d{8,15}$/.test(whatsappNumber)) {
  throw new Error("Set WHATSAPP_NUMBER to 8-15 digits, including the country code.");
}

const configPath = path.resolve(
  __dirname,
  "..",
  "inviteeq.com",
  "invite",
  "gkdk",
  "invitation-2",
  "runtime-config.js",
);
const config = { whatsappNumber };
fs.writeFileSync(
  configPath,
  `window.WEDDING_INVITATION_CONFIG = ${JSON.stringify(config)};\n`,
  "utf8",
);
