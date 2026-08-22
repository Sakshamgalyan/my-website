import { NextResponse } from "next/server";
import { getActiveResume } from "@/lib/resumeStore";

export async function GET() {
  const active = getActiveResume();
  const downloadUrl = "/api/public/resume/download";
  const viewUrl = "/api/public/resume/download?view=true";
  const downloadName = active?.versionTag ? `${active.versionTag}.pdf` : "Saksham_Galyan_Resume.pdf";

  return NextResponse.json({
    ok: true,
    url: downloadUrl,
    downloadUrl,
    viewUrl,
    staticUrl: "/SAKSHAM_YOP_2025.pdf",
    downloadName,
    activeVersion: active,
  });
}
