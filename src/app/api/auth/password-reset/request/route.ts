import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import { hashToken } from "@/lib/auth";
import { getSiteUrl } from "@/lib/site";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const genericSuccess = {
      success: true,
      message:
        "If an account exists for that email, a password reset link has been issued.",
    };

    if (!isDatabaseConfigured()) {
      return NextResponse.json(genericSuccess);
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive) {
      return NextResponse.json(genericSuccess);
    }

    const rawResetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetTokenHash: hashToken(rawResetToken),
        resetTokenExpiresAt,
      },
    });

    const resetUrl = `${getSiteUrl()}/account?resetToken=${rawResetToken}`;
    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from:
            process.env.EMAIL_FROM ||
            "The Natural Food <support@thenaturalfood.in>",
          to: [user.email],
          subject: "Reset Your Password — The Natural Food",
          html: `<p>Hello ${user.name},</p><p>Click the link below to reset your password (valid for 1 hour):</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
        }),
      }).catch(() => {});
    } else {
      console.log(`[TNF Password Reset Link (Dev)] ${user.email}: ${resetUrl}`);
    }

    return NextResponse.json(genericSuccess);
  } catch (error: unknown) {
    console.error("Password reset request error:", error);
    return NextResponse.json(
      { error: "Unable to process password reset request." },
      { status: 500 }
    );
  }
}
