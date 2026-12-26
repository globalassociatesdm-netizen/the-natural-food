import { NextResponse } from "next/server";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import {
  ADMIN_ROLES,
  AppRole,
  attachSessionCookie,
  createUserSession,
  isAdminRole,
  SessionUser,
  verifyPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const portal = body.portal === "admin" ? "admin" : "customer";
    const requestedRole = body.role as AppRole | undefined;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json(
          { error: "Database connection is not configured on the server." },
          { status: 503 }
        );
      }

      if (portal === "admin") {
        const validDevAdminPasswords = new Set([
          "admin123",
          process.env.SEED_ADMIN_PASSWORD || "TnfAdmin@2026",
        ]);
        if (!validDevAdminPasswords.has(password)) {
          return NextResponse.json(
            { error: "Invalid administrator credentials." },
            { status: 401 }
          );
        }
        const safeRole: AppRole =
          requestedRole && ADMIN_ROLES.includes(requestedRole)
            ? requestedRole
            : "super_admin";

        const adminSession: SessionUser = {
          id: "adm-tnf-01",
          name: "Master Administrator",
          email,
          phone: "+91 93800 48373",
          role: safeRole,
        };
        const cookieVal = await createUserSession(adminSession);
        const res = NextResponse.json({ user: adminSession, mode: "local_preview" });
        attachSessionCookie(res, cookieVal);
        return res;
      }

      if (password.length < 4) {
        return NextResponse.json(
          { error: "Invalid customer credentials." },
          { status: 401 }
        );
      }

      const customerSession: SessionUser = {
        id: `usr-${email.replace(/[^a-z0-9]/g, "").slice(0, 10) || "demo"}`,
        name: String(body.name || "").trim() || email.split("@")[0] || "Valued Customer",
        email,
        phone: "+91 93800 48373",
        role: "customer",
      };
      const cookieVal = await createUserSession(customerSession);
      const res = NextResponse.json({ user: customerSession, mode: "local_preview" });
      attachSessionCookie(res, cookieVal);
      return res;
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (portal === "admin" && !isAdminRole(user.role)) {
      return NextResponse.json(
        { error: "You do not have administrator permissions." },
        { status: 403 }
      );
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const sessionUser: SessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };

    const cookieVal = await createUserSession(sessionUser, {
      userAgent: request.headers.get("user-agent") || undefined,
    });

    const res = NextResponse.json({ user: sessionUser });
    attachSessionCookie(res, cookieVal);
    return res;
  } catch (error: unknown) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
