import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getMessages, deleteMessage } from "@/lib/messagesStore";

export async function GET() {
  try {
    const authed = await isAuthenticated();
    if (!authed) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const messages = getMessages();
    return NextResponse.json({ ok: true, messages });
  } catch (error) {
    console.error("Fetch messages error:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const authed = await isAuthenticated();
    if (!authed) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ ok: false, error: "Message ID is required" }, { status: 400 });
    }

    const deleted = deleteMessage(id);
    if (deleted) {
      return NextResponse.json({ ok: true, message: "Message deleted" });
    }

    return NextResponse.json({ ok: false, error: "Message not found" }, { status: 404 });
  } catch (error) {
    console.error("Delete message error:", error);
    return NextResponse.json({ ok: false, error: "Failed to delete message" }, { status: 500 });
  }
}
