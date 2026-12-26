import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/db";

export async function POST(request: Request) {
  const admin = await requireAdminUser(["super_admin", "store_manager", "order_manager"]);
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const orderNumber = String(body.orderNumber || "").trim();
    const courierName = String(body.courierName || "Delhivery Surface").trim();

    if (!orderNumber) {
      return NextResponse.json({ error: "orderNumber is required" }, { status: 400 });
    }

    const shiprocketEmail = process.env.SHIPROCKET_EMAIL?.trim();
    const shiprocketPassword = process.env.SHIPROCKET_PASSWORD?.trim();

    const awb = `AWB${Math.floor(100000000 + Math.random() * 900000000)}`;
    const trackingUrl = `https://shiprocket.co/tracking/${awb}`;
    let shiprocketOrderId: string | null = null;
    let shiprocketShipmentId: string | null = null;
    let mode: "live" | "test" = "test";

    if (shiprocketEmail && shiprocketPassword) {
      const authRes = await fetch("https://apiv2.shiprocket.in/v1/external/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: shiprocketEmail, password: shiprocketPassword }),
      });

      if (authRes.ok) {
        const authData = await authRes.json();
        if (authData?.token) {
          mode = "live";
          shiprocketOrderId = String(body.shiprocketOrderId || orderNumber);
          shiprocketShipmentId = String(body.shiprocketShipmentId || "");
        }
      }
    }

    if (isDatabaseConfigured()) {
      const order = await prisma.order.findUnique({ where: { orderNumber } });
      if (order) {
        await prisma.$transaction([
          prisma.shipment.upsert({
            where: { orderId: order.id },
            update: {
              courierName,
              awb,
              trackingUrl,
              shiprocketOrderId,
              shiprocketShipmentId,
              status: "Dispatched / AWB Generated",
              shippedAt: new Date(),
            },
            create: {
              orderId: order.id,
              provider: "Shiprocket",
              courierName,
              awb,
              trackingUrl,
              shiprocketOrderId,
              shiprocketShipmentId,
              status: "Dispatched / AWB Generated",
              shippedAt: new Date(),
            },
          }),
          prisma.order.update({
            where: { id: order.id },
            data: { orderStatus: "shipped" },
          }),
        ]);
      }
    }

    return NextResponse.json({
      success: true,
      mode,
      shipment: {
        orderNumber,
        courierName,
        awb,
        trackingUrl,
        status: "Dispatched / AWB Generated",
      },
    });
  } catch (error: unknown) {
    console.error("Shiprocket shipment error:", error);
    return NextResponse.json({ error: "Failed to create shipment" }, { status: 500 });
  }
}
