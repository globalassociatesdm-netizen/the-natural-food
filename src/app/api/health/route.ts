import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/site";
import { isDatabaseConfigured, prisma } from "@/lib/db";

export async function GET() {
  const dbConfigured = isDatabaseConfigured();
  let dbStatus: "connected" | "not_configured" | "error" = dbConfigured
    ? "connected"
    : "not_configured";

  if (dbConfigured) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      dbStatus = "connected";
    } catch {
      dbStatus = "error";
    }
  }

  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    nodeVersion: process.version,
    port: process.env.PORT || "3000",
    siteUrl: getSiteUrl(),
    database: {
      provider: "mysql",
      configured: dbConfigured,
      status: dbStatus,
    },
    integrations: {
      razorpayConfigured: Boolean(
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
      ),
      razorpayWebhookConfigured: Boolean(process.env.RAZORPAY_WEBHOOK_SECRET),
      shiprocketConfigured: Boolean(
        process.env.SHIPROCKET_EMAIL && process.env.SHIPROCKET_PASSWORD
      ),
      resendConfigured: Boolean(process.env.RESEND_API_KEY),
    },
  });
}
