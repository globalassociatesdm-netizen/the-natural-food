import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_ROLES = new Set([
  "super_admin",
  "store_manager",
  "order_manager",
  "inventory_manager",
  "finance_manager",
]);

function base64UrlToUint8Array(base64url: string): Uint8Array {
  const base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function verifySessionInProxy(
  cookieValue: string
): Promise<{ role?: string; exp?: number } | null> {
  const dotIdx = cookieValue.indexOf(".");
  if (dotIdx <= 0) return null;

  const encoded = cookieValue.slice(0, dotIdx);
  const signature = cookieValue.slice(dotIdx + 1);
  if (!encoded || !signature) return null;

  const authSecret = process.env.AUTH_SECRET?.trim();
  if (authSecret && authSecret.length >= 16) {
    try {
      const key = await crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(authSecret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["verify"]
      );
      const sigBytes = base64UrlToUint8Array(signature);
      const dataBytes = new TextEncoder().encode(encoded);
      const valid = await crypto.subtle.verify(
        "HMAC",
        key,
        sigBytes.buffer as ArrayBuffer,
        dataBytes.buffer as ArrayBuffer
      );
      if (!valid) return null;
    } catch {
      return null;
    }
  } else if (process.env.NODE_ENV === "production") {
    return null;
  }

  try {
    const payloadJson = new TextDecoder().decode(base64UrlToUint8Array(encoded));
    return JSON.parse(payloadJson) as { role?: string; exp?: number };
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const cookieName = process.env.SESSION_COOKIE_NAME || "tnf_session";
  const rawCookie = request.cookies.get(cookieName)?.value;
  const payload = rawCookie ? await verifySessionInProxy(rawCookie) : null;

  const isValidAdmin = Boolean(
    payload &&
      payload.exp &&
      payload.exp > Date.now() &&
      payload.role &&
      ADMIN_ROLES.has(payload.role)
  );

  if (!isValidAdmin) {
    if (pathname.startsWith("/api/admin/")) {
      return NextResponse.json(
        { error: "Admin authentication required" },
        { status: 401 }
      );
    }
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
