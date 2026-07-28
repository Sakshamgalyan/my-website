import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  getResumeVersions,
  getActiveResume,
  addResumeVersion,
  setActiveResume,
  deleteResumeVersion,
} from "@/lib/resumeStore";

export async function GET() {
  try {
    const authed = await isAuthenticated();
    if (!authed) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const versions = getResumeVersions();
    const active = getActiveResume();
    return NextResponse.json({ ok: true, versions, activeVersion: active });
  } catch (error) {
    console.error("Get resumes error:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch resume versions" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authed = await isAuthenticated();
    if (!authed) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const versionTag = (formData.get("versionTag") as string | null) || undefined;

    if (!file) {
      return NextResponse.json({ ok: false, error: "No file provided" }, { status: 400 });
    }

    // Check file extension
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      return NextResponse.json({ ok: false, error: "Only PDF files (.pdf) are allowed" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const newVersion = addResumeVersion(buffer, file.name, versionTag);

    return NextResponse.json({
      ok: true,
      message: `Resume version '${newVersion.versionTag}' uploaded and set active!`,
      version: newVersion,
      versions: getResumeVersions(),
    });
  } catch (error) {
    console.error("Resume upload error:", error);
    return NextResponse.json({ ok: false, error: "Failed to upload resume" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const authed = await isAuthenticated();
    if (!authed) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const { action, id } = await request.json();

    if (action === "set_active" && id) {
      const active = setActiveResume(id);
      if (active) {
        return NextResponse.json({
          ok: true,
          message: `Version '${active.versionTag}' is now active.`,
          versions: getResumeVersions(),
        });
      }
      return NextResponse.json({ ok: false, error: "Resume version not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: false, error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Resume update error:", error);
    return NextResponse.json({ ok: false, error: "Failed to update resume" }, { status: 500 });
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
      return NextResponse.json({ ok: false, error: "Resume version ID is required" }, { status: 400 });
    }

    deleteResumeVersion(id);
    return NextResponse.json({
      ok: true,
      message: "Resume version deleted",
      versions: getResumeVersions(),
    });
  } catch (error: any) {
    console.error("Resume delete error:", error);
    return NextResponse.json(
      { ok: false, error: error?.message || "Failed to delete resume version" },
      { status: 400 }
    );
  }
}
