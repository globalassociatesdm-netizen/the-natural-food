import { NextResponse } from "next/server";
import { requireSessionUser } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/db";

export async function GET() {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ orders: [] });
  }

  const orders = await prisma.order.findMany({
    where: {
      OR: [{ userId: user.id }, { customerEmail: user.email }],
    },
    include: {
      items: true,
      shipment: true,
      payments: {
        select: {
          id: true,
          provider: true,
          providerPaymentId: true,
          status: true,
          amount: true,
          currency: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}
