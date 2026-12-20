import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "em_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is not set.");
  }
  return secret;
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) {
    // Compare against dummy buffer to avoid timing leak on length
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const expectedEmail = process.env.ADMIN_EMAIL;
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedEmail || !expectedPassword) {
    return false;
  }

  const normalizedInputEmail = email.trim().toLowerCase();
  const normalizedExpectedEmail = expectedEmail.trim().toLowerCase();

  const emailMatch = safeEqual(normalizedInputEmail, normalizedExpectedEmail);
  const passwordMatch = safeEqual(password, expectedPassword);

  return emailMatch && passwordMatch;
}

function signPayload(payloadBase64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadBase64)
    .digest("base64url");
}

export function createSessionToken(email: string): string {
  const payload = {
    email,
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  };
  const payloadBase64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(payloadBase64);
  return `${payloadBase64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): { valid: boolean; email?: string } {
  if (!token) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };

  const [payloadBase64, signature] = parts;
  if (!payloadBase64 || !signature) return { valid: false };

  let expectedSignature: string;
  try {
    expectedSignature = signPayload(payloadBase64);
  } catch {
    return { valid: false };
  }

  if (!safeEqual(signature, expectedSignature)) {
    return { valid: false };
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadBase64, "base64url").toString("utf8")) as {
      email?: string;
      exp?: number;
    };
    if (!decoded.email || !decoded.exp || Date.now() > decoded.exp) {
      return { valid: false };
    }
    return { valid: true, email: decoded.email };
  } catch {
    return { valid: false };
  }
}

export async function getAdminSession(): Promise<{ authenticated: boolean; email?: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const result = verifySessionToken(token);
  if (!result.valid) {
    return { authenticated: false };
  }
  return { authenticated: true, email: result.email };
}

export function getSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}
