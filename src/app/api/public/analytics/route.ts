import { NextResponse } from "next/server";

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
    if (text.length > 2048) {
      return NextResponse.json({ ok: false }, { status: 413, headers: CORS_HEADERS });
    }
    const body = JSON.parse(text) as Record<string, unknown>;
    const event = String(body.event ?? "").slice(0, 64);
    if (!event) {
      return NextResponse.json({ ok: false }, { status: 400, headers: CORS_HEADERS });
    }
    console.log("[analytics]", {
      event,
      count: body.count,
      path: body.path,
      at: body.at,
      ...body,
    });
    return NextResponse.json({ ok: true }, { status: 200, headers: CORS_HEADERS });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400, headers: CORS_HEADERS });
  }
}
