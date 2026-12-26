import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { requireAdminUser } from "@/lib/auth";

const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");
const DEFAULT_UPLOADS_DIR = path.join(PUBLIC_IMAGES_DIR, "uploads");
const ALLOWED_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

function getUploadsDir(): string {
  const configured = process.env.UPLOAD_DIR?.trim();
  return configured ? path.resolve(configured) : DEFAULT_UPLOADS_DIR;
}

async function listImagesInDir(dirPath: string, webPrefix: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && ALLOWED_EXTS.has(path.extname(e.name).toLowerCase()))
      .map((e) => `${webPrefix}/${e.name}`)
      .sort();
  } catch {
    return [];
  }
}

export async function GET() {
  const admin = await requireAdminUser();
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 401 });
  }

  try {
    const uploadsDir = getUploadsDir();
    const [uploads, products, categories] = await Promise.all([
      listImagesInDir(uploadsDir, "/api/uploads"),
      listImagesInDir(path.join(PUBLIC_IMAGES_DIR, "products"), "/images/products"),
      listImagesInDir(path.join(PUBLIC_IMAGES_DIR, "categories"), "/images/categories"),
    ]);

    return NextResponse.json({
      images: [...uploads, ...products, ...categories],
    });
  } catch (error) {
    console.error("Failed to list images:", error);
    return NextResponse.json({ error: "Failed to list images" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await requireAdminUser();
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "Image must be 5MB or smaller" }, { status: 400 });
    }

    const originalExt = path.extname(file.name).toLowerCase();
    const ext = ALLOWED_EXTS.has(originalExt) ? originalExt : ".jpg";
    const baseName = path
      .basename(file.name, path.extname(file.name))
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "product";

    const safeFileName = `${baseName}-${Date.now()}${ext}`;
    const uploadsDir = getUploadsDir();
    await fs.mkdir(uploadsDir, { recursive: true });

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    await fs.writeFile(path.join(uploadsDir, safeFileName), buffer);

    return NextResponse.json({
      url: `/api/uploads/${safeFileName}`,
      fileName: safeFileName,
    });
  } catch (error) {
    console.error("Image upload error:", error);
    return NextResponse.json({ error: "Failed to upload image" }, { status: 500 });
  }
}
