import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Admin access for /admin: a username + password (ADMIN_USERNAME / ADMIN_PASSWORD env vars) and a signed,
 * httpOnly session cookie. The signing key is derived from both credentials and the Supabase secret key,
 * so changing the username or password logs everyone out.
 */

export const ADMIN_COOKIE = "rahba_admin";
const SESSION_DAYS = 14;

const adminUsername = () => (process.env.ADMIN_USERNAME ?? "").trim().toLowerCase();
const adminPassword = () => process.env.ADMIN_PASSWORD ?? "";
export const isAdminConfigured = () => adminUsername().length >= 3 && adminPassword().length >= 8;

const signingKey = () =>
  createHmac("sha256", "rahba-admin-session")
    .update(`${adminUsername()}|${adminPassword()}|${process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""}`)
    .digest();

const sign = (payload: string) => createHmac("sha256", signingKey()).update(payload).digest("base64url");

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function checkCredentials(username: string, password: string) {
  if (!isAdminConfigured()) return false;
  // Compare HMACs (constant time whatever the input length) and always check both, so timing reveals nothing.
  const userOk = safeEqual(sign(`user:${username.trim().toLowerCase()}`), sign(`user:${adminUsername()}`));
  const passOk = safeEqual(sign(`pw:${password}`), sign(`pw:${adminPassword()}`));
  return userOk && passOk;
}

export function createSessionValue() {
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  return { value: `${expires}.${sign(`session:${expires}`)}`, maxAge: SESSION_DAYS * 24 * 60 * 60 };
}

/** The signed-in admin's username, or null. Reads cookies: call it behind a <Suspense>. */
export async function getAdmin(): Promise<string | null> {
  if (!isAdminConfigured()) return null;
  const raw = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!raw) return null;
  const [expires, signature] = raw.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return null;
  return safeEqual(signature, sign(`session:${expires}`)) ? adminUsername() : null;
}

export const isAdmin = async () => (await getAdmin()) !== null;
