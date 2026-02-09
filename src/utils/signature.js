import crypto from "crypto";

export function generateSignature(payload, privateKey) {
  const sortedKeys = Object.keys(payload).sort();

  const signString = sortedKeys
    .map((key) => `${key}=${payload[key]}`)
    .join("&");

  return crypto
    .createHmac("sha256", privateKey)
    .update(signString)
    .digest("hex");
}
