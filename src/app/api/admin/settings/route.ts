import { NextRequest, NextResponse } from "next/server";
import { getConfig, updateConfig } from "@/lib/storage";

export async function GET() {
  const config = getConfig();
  return NextResponse.json(config);
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const config = updateConfig(body);
    return NextResponse.json(config);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
