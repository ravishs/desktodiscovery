const COOKIE_NAME = "atlas-access";
const COOKIE_MAX_AGE = 60 * 60 * 12;
const TOKEN_CONTEXT = "desktodiscovery-site-access";

function getSitePassword() {
  return process.env.SITE_PASSWORD;
}

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function sign(value: string, password: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${TOKEN_CONTEXT}:${value}`),
  );
  return toBase64Url(new Uint8Array(signature));
}

export function isAccessConfigured() {
  return Boolean(getSitePassword());
}

export function isValidPassword(value: unknown) {
  const password = getSitePassword();
  return Boolean(password && typeof value === "string" && value === password);
}

export async function createAccessToken() {
  const password = getSitePassword();
  if (!password) throw new Error("SITE_PASSWORD is not configured");

  const expiresAt = String(Math.floor(Date.now() / 1000) + COOKIE_MAX_AGE);
  return `${expiresAt}.${await sign(expiresAt, password)}`;
}

export async function hasValidAccessToken(token?: string) {
  const password = getSitePassword();
  if (!password || !token) return false;

  const [expiresAt, signature, extra] = token.split(".");
  if (!expiresAt || !signature || extra || !/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;

  const expected = await sign(expiresAt, password);
  if (signature.length !== expected.length) return false;
  let mismatch = 0;
  for (let i = 0; i < signature.length; i += 1) {
    mismatch |= signature.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return mismatch === 0;
}

export { COOKIE_NAME, COOKIE_MAX_AGE };
