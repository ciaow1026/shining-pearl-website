import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const ext = file.name.split(".").pop() || "jpg";
    const filename = Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;

    // Try primary path first, then fallback
    const primaryDir = path.join(process.cwd(), "public", "uploads");
    const fallbackDir = path.join(process.cwd(), "uploads");

    let savedPath = "";
    try {
      if (!fs.existsSync(primaryDir)) fs.mkdirSync(primaryDir, { recursive: true });
      fs.writeFileSync(path.join(primaryDir, filename), buffer);
      savedPath = "/uploads/" + filename;
    } catch {
      // Fallback to project root uploads
      if (!fs.existsSync(fallbackDir)) fs.mkdirSync(fallbackDir, { recursive: true });
      fs.writeFileSync(path.join(fallbackDir, filename), buffer);
      savedPath = "/api/uploads/" + filename;
    }

    return NextResponse.json({ url: savedPath });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed: " + String(error) }, { status: 500 });
  }
}