import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { isDatabaseConfigured, prisma } from "./db";
import type { UserRole } from "@prisma/client";

export type AppRole = UserRole;

export const ADMIN_ROLES: AppRole[] = [
  "super_admin",
  "store_manager",
  "order_manager",
  "inventory_manager",
  "finance_manager",
];

const SESSION_COOKIE_NAME = process.env.SESSION_COOKIE_NAME?.trim() || "tnf_session";
const SESSION_TTL_DAYS = Math.max(1, Number(process.env.SESSION_TTL_DAYS) || 7);
const SESSION_TTL_MS = SESSION_TTL_DAYS * 24 * 60 * 60 * 1000;

let devEphemeralSecret: string | null = null;

function getAuthSecret(): string {
  const envSecret = process.env.AUTH_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET environment variable (min 16 chars) is required in production.");
  }
  if (!devEphemeralSecret) {
    devEphemeralSecret = crypto.randomBytes(32).toString("hex");
  }
  return devEphemeralSecret;
}

/**
 * Hashes a password with Node's native scrypt and a random 16-byte salt.
 * Format: scrypt$<saltHex>$<derivedKeyHex>
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derivedKey}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  try {
    const derivedKey = crypto.scryptSync(password, salt, 64);
    const storedKey = Buffer.from(keyHex, "hex");
    if (derivedKey.length !== storedKey.length) return false;
    return crypto.timingSafeEqual(derivedKey, storedKey);
  } catch {
    return false;
  }
}

export function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export interface SignedCookiePayload {
  sid: string;
  uid: string;
  role: AppRole;
  email: string;
  name: string;
  exp: number;
}

function signPayload(payload: SignedCookiePayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
}

export function verifySignedSessionCookie(cookieValue: string): SignedCookiePayload | null {
  const dotIdx = cookieValue.indexOf(".");
  if (dotIdx <= 0) return null;

  const encoded = cookieValue.slice(0, dotIdx);
  const signature = cookieValue.slice(dotIdx + 1);
  if (!encoded || !signature) return null;

  try {
    const expectedSig = crypto
      .createHmac("sha256", getAuthSecret())
      .update(encoded)
      .digest("base64url");

    const sigBuf = Buffer.from(signature, "utf8");
    const expectedBuf = Buffer.from(expectedSig, "utf8");
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SignedCookiePayload;
    if (!decoded?.uid || !decoded?.exp || decoded.exp < Date.now()) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: AppRole;
}

/**
 * Creates a persisted DB session (when MySQL is configured) and returns the signed cookie value.
 */
export async function createUserSession(
  user: SessionUser,
  meta?: { userAgent?: string; ipAddress?: string }
): Promise<string> {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  if (isDatabaseConfigured()) {
    await prisma.session.create({
      data: {
        tokenHash: hashToken(rawToken),
        userId: user.id,
        userAgent: meta?.userAgent?.slice(0, 500),
        ipAddress: meta?.ipAddress?.slice(0, 64),
        expiresAt,
      },
    });
  }

  return signPayload({
    sid: rawToken,
    uid: user.id,
    role: user.role,
    email: user.email,
    name: user.name,
    exp: expiresAt.getTime(),
  });
}

export function attachSessionCookie(response: NextResponse, cookieValue: string): void {
  response.cookies.set(SESSION_COOKIE_NAME, cookieValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function destroyCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawCookie) return;

  const payload = verifySignedSessionCookie(rawCookie);
  if (payload && isDatabaseConfigured()) {
    await prisma.session
      .deleteMany({
        where: { tokenHash: hashToken(payload.sid) },
      })
      .catch(() => {});
  }
}

/**
 * Reads and verifies the current user from the HTTP-only session cookie
 * and validates against MySQL Session/User tables when DATABASE_URL is configured.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const rawCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawCookie) return null;

  const payload = verifySignedSessionCookie(rawCookie);
  if (!payload) return null;

  if (!isDatabaseConfigured()) {
    return {
      id: payload.uid,
      name: payload.name,
      email: payload.email,
      phone: null,
      role: payload.role,
    };
  }

  try {
    const session = await prisma.session.findUnique({
      where: { tokenHash: hashToken(payload.sid) },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            role: true,
            isActive: true,
          },
        },
      },
    });

    if (!session || session.expiresAt.getTime() < Date.now() || !session.user.isActive) {
      return null;
    }

    return {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      phone: session.user.phone,
      role: session.user.role,
    };
  } catch {
    return null;
  }
}

export function isAdminRole(role?: AppRole | null): boolean {
  return Boolean(role && ADMIN_ROLES.includes(role));
}

export async function requireSessionUser(): Promise<SessionUser | null> {
  return getSessionUser();
}

export async function requireAdminUser(
  allowedRoles?: AppRole[]
): Promise<SessionUser | null> {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) return null;
  if (allowedRoles && !allowedRoles.includes(user.role)) return null;
  return user;
}
