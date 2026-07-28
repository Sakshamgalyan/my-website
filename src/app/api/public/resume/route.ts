import { NextResponse } from "next/server";
import { getActiveResume } from "@/lib/resumeStore";

export async function GET() {
  const active = getActiveResume();
  const url = active ? `/resumes/${active.filename}` : "/SAKSHAM_YOP_2025.pdf";
  const downloadName = active?.versionTag ? `${active.versionTag}.pdf` : "SAKSHAM_YOP_2025.pdf";

  return NextResponse.json({
    ok: true,
    url,
    staticUrl: "/SAKSHAM_YOP_2025.pdf",
    downloadName,
    activeVersion: active,
  });
}
