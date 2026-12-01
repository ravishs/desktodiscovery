const COOKIE_NAME = "atlas-access";
const PASSWORD = "d2d";
const SECRET = process.env.ACCESS_GATE_SECRET || "desktodiscovery-access-gate-d2d";

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export async function createAccessToken() {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode("desktodiscovery-access"),
  );
  return toBase64Url(new Uint8Array(signature));
}

export async function hasValidAccessToken(token?: string) {
  return Boolean(token && token === (await createAccessToken()));
}

export function isValidPassword(value: unknown) {
  return value === PASSWORD;
}

export { COOKIE_NAME };
