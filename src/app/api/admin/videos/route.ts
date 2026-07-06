import { NextRequest, NextResponse } from "next/server";
import { getVideos, addVideo, updateVideo, deleteVideo } from "@/lib/storage";

export async function GET() {
  const videos = getVideos().sort((a, b) => a.sortOrder - b.sortOrder);
  return NextResponse.json(videos);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const video = addVideo(body);
    return NextResponse.json(video, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to add video" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...data } = body;
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });
    const success = updateVideo(id, data);
    if (!success) return NextResponse.json({ error: "Video not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update video" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get("id") || "");
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });
    const success = deleteVideo(id);
    if (!success) return NextResponse.json({ error: "Video not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete video" }, { status: 500 });
  }
}
