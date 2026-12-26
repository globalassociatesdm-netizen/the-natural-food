import { NextResponse } from "next/server";
import { requireSessionUser } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/db";

export async function GET() {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ addresses: [] });
  }

  const addresses = await prisma.address.findMany({
    where: { userId: user.id },
    orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
  });

  return NextResponse.json({ addresses });
}

export async function POST(request: Request) {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const fullName = String(body.fullName || user.name).trim();
    const phone = String(body.phone || user.phone || "").trim();
    const streetAddress = String(body.streetAddress || "").trim();
    const landmark = body.landmark ? String(body.landmark).trim() : null;
    const city = String(body.city || "").trim();
    const state = String(body.state || "").trim();
    const pincode = String(body.pincode || "").trim();
    const isDefault = Boolean(body.isDefault);

    if (!streetAddress || !city || !state || !/^\d{6}$/.test(pincode)) {
      return NextResponse.json(
        { error: "Valid street address, city, state, and 6-digit PIN code are required." },
        { status: 400 }
      );
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json({
        address: {
          id: `addr-${Date.now()}`,
          userId: user.id,
          fullName,
          phone,
          email: user.email,
          streetAddress,
          landmark,
          city,
          state,
          pincode,
          isDefault,
        },
      });
    }

    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId: user.id },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.create({
      data: {
        userId: user.id,
        fullName,
        phone,
        email: user.email,
        streetAddress,
        landmark,
        city,
        state,
        pincode,
        isDefault,
      },
    });

    return NextResponse.json({ address }, { status: 201 });
  } catch (error: unknown) {
    console.error("Save address error:", error);
    return NextResponse.json(
      { error: "Failed to save address." },
      { status: 500 }
    );
  }
}
