import { NextResponse } from "next/server";
import { getResumeBuffer } from "@/lib/resumeStore";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id") || undefined;
    const filename = searchParams.get("filename") || undefined;
    const isView = searchParams.get("view") === "true" || searchParams.get("action") === "view";

    const targetParam = id || filename;
    const result = getResumeBuffer(targetParam);

    if (!result || !result.buffer) {
      return NextResponse.json(
        { ok: false, error: "Resume file not found" },
        { status: 404 }
      );
    }

    const safeFilename = result.versionTag
      ? `${result.versionTag.replace(/[^a-zA-Z0-9_-]/g, "_")}.pdf`
      : result.filename || "Saksham_Galyan_Resume.pdf";

    const dispositionType = isView ? "inline" : "attachment";
    const uint8Array = new Uint8Array(result.buffer);

    return new NextResponse(uint8Array, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${dispositionType}; filename="${safeFilename}"`,
        "Content-Length": result.buffer.length.toString(),
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Resume download error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to download resume" },
      { status: 500 }
    );
  }
}
