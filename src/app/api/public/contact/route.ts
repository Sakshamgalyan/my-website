import { NextResponse } from "next/server";
import { addMessage } from "@/lib/messagesStore";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function POST(request: Request) {
  try {
    const text = await request.text();
    if (text.length > 4096) {
      return NextResponse.json({ ok: false, error: "Payload too large" }, { status: 413, headers: CORS_HEADERS });
    }
    const body = JSON.parse(text) as { name?: string; email?: string; message?: string };
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email.includes("@") || message.length < 5) {
      return NextResponse.json(
        { ok: false, error: "Please fill in valid name, email, and a message (min 5 chars)." },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const savedMsg = addMessage({ name, email, message });
    console.log("[contact form submission saved]", savedMsg);

    return NextResponse.json({ ok: true, id: savedMsg.id }, { status: 200, headers: CORS_HEADERS });
  } catch (error) {
    console.error("Error handling contact submission:", error);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500, headers: CORS_HEADERS });
  }
}
