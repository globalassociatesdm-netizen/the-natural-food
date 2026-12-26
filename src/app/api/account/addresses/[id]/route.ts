import { NextResponse } from "next/server";
import { requireSessionUser } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/db";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ success: true });
  }

  // Strictly scope deletion to the authenticated user's own address
  const deleted = await prisma.address.deleteMany({
    where: { id, userId: user.id },
  });

  if (deleted.count === 0) {
    return NextResponse.json({ error: "Address not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
