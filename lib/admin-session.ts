const SESSION_DURATION_SECONDS = 8 * 60 * 60;
const MAX_CLOCK_SKEW_SECONDS = 60;
const SESSION_PURPOSE = "theekshana-motors:admin-session:v1";
const textEncoder = new TextEncoder();

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET;
}

async function signTimestamp(timestamp: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(`${SESSION_PURPOSE}:${timestamp}`)
  );
  return Array.from(new Uint8Array(signature), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

export async function createAdminSessionToken(now = Date.now()) {
  const secret = getSessionSecret();
  if (!secret) return null;

  const timestamp = Math.floor(now / 1000).toString();
  return `${timestamp}.${await signTimestamp(timestamp, secret)}`;
}

export async function isValidAdminSessionToken(
  token: string | undefined,
  now = Date.now()
) {
  const secret = getSessionSecret();
  if (!secret || !token) return false;

  const [timestamp, signature, ...extra] = token.split(".");
  if (!timestamp || !signature || extra.length > 0 || !/^\d+$/.test(timestamp)) {
    return false;
  }

  const issuedAt = Number(timestamp);
  const nowInSeconds = Math.floor(now / 1000);
  if (
    !Number.isSafeInteger(issuedAt) ||
    issuedAt > nowInSeconds + MAX_CLOCK_SKEW_SECONDS ||
    nowInSeconds - issuedAt > SESSION_DURATION_SECONDS
  ) {
    return false;
  }

  const expected = await signTimestamp(timestamp, secret);
  if (expected.length !== signature.length) return false;

  let difference = 0;
  for (let index = 0; index < expected.length; index += 1) {
    difference |= expected.charCodeAt(index) ^ signature.charCodeAt(index);
  }
  return difference === 0;
}

export { SESSION_DURATION_SECONDS };
