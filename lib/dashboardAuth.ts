// Lightweight auth gate for the sender dashboard. The cookie stores a hash of
// the configured password (not the password itself), so it can't be forged
// without knowing the password, and the plaintext never sits in the browser.
import crypto from "node:crypto";
import { cookies } from "next/headers";

export const DASHBOARD_COOKIE = "dashboard_auth";

function configuredPassword(): string {
  return process.env.DASHBOARD_PASSWORD ?? "";
}

/** Token value stored in the cookie when authenticated. */
export function expectedToken(): string {
  const secret = configuredPassword();
  // Salted so the token isn't a plain sha256 of the password.
  return crypto
    .createHash("sha256")
    .update(`rila-phishing::${secret}`)
    .digest("hex");
}

/** Constant-time check that a submitted password is correct. */
export function passwordMatches(submitted: string): boolean {
  const expected = configuredPassword();
  if (!expected) return false;
  const a = Buffer.from(submitted);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Whether the current request carries a valid dashboard cookie. */
export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(DASHBOARD_COOKIE)?.value;
  if (!token) return false;
  const expected = expectedToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
