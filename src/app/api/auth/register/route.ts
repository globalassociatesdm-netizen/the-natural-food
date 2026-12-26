import { NextResponse } from "next/server";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import {
  attachSessionCookie,
  createUserSession,
  hashPassword,
  SessionUser,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid full name and email address are required." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long." },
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

      const previewUser: SessionUser = {
        id: `usr-${Date.now()}`,
        name,
        email,
        phone: phone || null,
        role: "customer",
      };
      const cookieVal = await createUserSession(previewUser);
      const res = NextResponse.json({ user: previewUser, mode: "local_preview" }, { status: 201 });
      attachSessionCookie(res, cookieVal);
      return res;
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const created = await prisma.user.create({
      data: {
        name,
        email,
        phone: phone || null,
        passwordHash: hashPassword(password),
        role: "customer",
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
      },
    });

    const cookieVal = await createUserSession(created, {
      userAgent: request.headers.get("user-agent") || undefined,
    });

    const res = NextResponse.json({ user: created }, { status: 201 });
    attachSessionCookie(res, cookieVal);
    return res;
  } catch (error: unknown) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Failed to create customer account." },
      { status: 500 }
    );
  }
}
