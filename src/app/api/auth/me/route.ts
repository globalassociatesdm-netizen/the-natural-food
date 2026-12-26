import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/db";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ user: null, addresses: [] });
  }

  let addresses: Array<{
    id: string;
    fullName: string;
    phone: string;
    email: string;
    streetAddress: string;
    landmark: string | null;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }> = [];

  if (isDatabaseConfigured()) {
    addresses = await prisma.address.findMany({
      where: { userId: user.id },
      orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
      select: {
        id: true,
        fullName: true,
        phone: true,
        email: true,
        streetAddress: true,
        landmark: true,
        city: true,
        state: true,
        pincode: true,
        isDefault: true,
      },
    });
  }

  return NextResponse.json({ user, addresses });
}
