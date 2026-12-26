import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import { initialOrders } from "@/data/mockData";

export async function GET() {
  const admin = await requireAdminUser();
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ source: "fallback", orders: initialOrders });
  }

  const orders = await prisma.order.findMany({
    include: { items: true, payments: true, shipment: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ source: "mysql", orders });
}

export async function PATCH(request: Request) {
  const admin = await requireAdminUser(["super_admin", "store_manager", "order_manager"]);
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const orderNumber = String(body.orderNumber || "").trim();
    const orderStatus = body.orderStatus;
    const courierName = body.courierName ? String(body.courierName).trim() : undefined;
    const awb = body.awb ? String(body.awb).trim() : undefined;

    if (!orderNumber || !orderStatus) {
      return NextResponse.json(
        { error: "orderNumber and orderStatus are required" },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json({ success: true, mode: "local_preview" });
    }

    const order = await prisma.order.findUnique({ where: { orderNumber } });
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const existingTimeline = JSON.parse(order.statusTimelineJson || "[]");
    const updatedTimeline = [
      {
        status: orderStatus,
        timestamp: new Date().toISOString(),
        title: `Status updated to ${String(orderStatus).replace("_", " ").toUpperCase()}`,
        description: `Updated by ${admin.email}`,
        updatedBy: admin.email,
      },
      ...existingTimeline,
    ];

    const updated = await prisma.order.update({
      where: { id: order.id },
      data: {
        orderStatus,
        statusTimelineJson: JSON.stringify(updatedTimeline),
        ...(courierName || awb
          ? {
              shipment: {
                upsert: {
                  update: {
                    ...(courierName ? { courierName } : {}),
                    ...(awb ? { awb } : {}),
                  },
                  create: {
                    provider: "Shiprocket",
                    courierName: courierName || "Delhivery Surface",
                    awb: awb || null,
                    status: "Updated by Admin",
                  },
                },
              },
            }
          : {}),
      },
      include: { shipment: true },
    });

    return NextResponse.json({ success: true, order: updated });
  } catch (error: unknown) {
    console.error("Admin order update error:", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}
