import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DEFAULT_UPLOADS_DIR = path.join(process.cwd(), "public", "images", "uploads");

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

function getUploadsDir(): string {
  const configured = process.env.UPLOAD_DIR?.trim();
  return configured ? path.resolve(configured) : DEFAULT_UPLOADS_DIR;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;
    const safeName = path.basename(filename);
    const ext = path.extname(safeName).toLowerCase();
    const contentType = MIME_TYPES[ext];

    if (!safeName || !contentType || safeName !== filename) {
      return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
    }

    const uploadsDir = getUploadsDir();
    const targetPath = path.join(uploadsDir, safeName);

    const fileBuffer = await fs.readFile(targetPath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }
}
