import fs from "fs";
import path from "path";

export interface ResumeVersion {
  id: string;
  versionTag: string;
  filename: string;
  originalName: string;
  sizeBytes: number;
  uploadedAt: string;
  isActive: boolean;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_RESUMES_DIR = path.join(DATA_DIR, "resumes");
const RESUMES_META_FILE = path.join(DATA_DIR, "resumes.json");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const PUBLIC_RESUMES_DIR = path.join(PUBLIC_DIR, "resumes");

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_RESUMES_DIR)) {
    fs.mkdirSync(DATA_RESUMES_DIR, { recursive: true });
  }
  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }
  if (!fs.existsSync(PUBLIC_RESUMES_DIR)) {
    fs.mkdirSync(PUBLIC_RESUMES_DIR, { recursive: true });
  }
}

export function getResumeVersions(): ResumeVersion[] {
  try {
    ensureDirectories();
    if (!fs.existsSync(RESUMES_META_FILE)) {
      return [];
    }
    const content = fs.readFileSync(RESUMES_META_FILE, "utf-8");
    return JSON.parse(content) as ResumeVersion[];
  } catch (error) {
    console.error("Error reading resume versions metadata:", error);
    return [];
  }
}

export function getActiveResume(): ResumeVersion | null {
  const versions = getResumeVersions();
  const active = versions.find((v) => v.isActive);
  if (active) return active;
  return versions[0] || null;
}

function saveVersions(versions: ResumeVersion[]) {
  ensureDirectories();
  fs.writeFileSync(RESUMES_META_FILE, JSON.stringify(versions, null, 2), "utf-8");
}

export function addResumeVersion(buffer: Buffer, originalName: string, customVersionTag?: string): ResumeVersion {
  ensureDirectories();
  const versions = getResumeVersions();

  const timestamp = Date.now();
  const nextVerNum = versions.length + 1;
  const versionTag = customVersionTag?.trim() || `SAKSHAM_YOP_2025_v${nextVerNum}`;
  
  // Clean versionTag for filename safety
  const safeTag = versionTag.replace(/[^a-zA-Z0-9_-]/g, "_");
  const filename = `${safeTag}_${timestamp}.pdf`;

  // Write to both data/resumes and public/resumes for dual persistence
  const dataFilePath = path.join(DATA_RESUMES_DIR, filename);
  const publicFilePath = path.join(PUBLIC_RESUMES_DIR, filename);
  
  fs.writeFileSync(dataFilePath, buffer);
  try {
    fs.writeFileSync(publicFilePath, buffer);
  } catch (e) {
    console.warn("Could not write to public/resumes directory:", e);
  }

  // Also copy to main static path public/SAKSHAM_YOP_2025.pdf for direct URL access
  const mainResumePath = path.join(PUBLIC_DIR, "SAKSHAM_YOP_2025.pdf");
  const fallbackPath = path.join(PUBLIC_DIR, "resume.pdf");
  try {
    fs.writeFileSync(mainResumePath, buffer);
    fs.writeFileSync(fallbackPath, buffer);
  } catch (e) {
    console.warn("Could not write to public root pdfs:", e);
  }

  // Unmark previous active versions
  versions.forEach((v) => (v.isActive = false));

  const newVersion: ResumeVersion = {
    id: `ver_${timestamp}_${Math.random().toString(36).substring(2, 6)}`,
    versionTag,
    filename,
    originalName,
    sizeBytes: buffer.length,
    uploadedAt: new Date().toISOString(),
    isActive: true,
  };

  versions.unshift(newVersion);
  saveVersions(versions);
  return newVersion;
}

export function setActiveResume(id: string): ResumeVersion | null {
  ensureDirectories();
  const versions = getResumeVersions();
  const target = versions.find((v) => v.id === id);
  if (!target) return null;

  const dataFilePath = path.join(DATA_RESUMES_DIR, target.filename);
  const publicFilePath = path.join(PUBLIC_RESUMES_DIR, target.filename);

  let buffer: Buffer | null = null;
  if (fs.existsSync(dataFilePath)) {
    buffer = fs.readFileSync(dataFilePath);
  } else if (fs.existsSync(publicFilePath)) {
    buffer = fs.readFileSync(publicFilePath);
  }

  if (buffer) {
    try {
      const mainResumePath = path.join(PUBLIC_DIR, "SAKSHAM_YOP_2025.pdf");
      const fallbackPath = path.join(PUBLIC_DIR, "resume.pdf");
      fs.writeFileSync(mainResumePath, buffer);
      fs.writeFileSync(fallbackPath, buffer);
    } catch (e) {
      console.warn("Could not write active resume copies:", e);
    }
  }

  versions.forEach((v) => (v.isActive = v.id === id));
  saveVersions(versions);
  return target;
}

export function getResumeBuffer(idOrFilename?: string): { buffer: Buffer; filename: string; versionTag: string } | null {
  ensureDirectories();
  const versions = getResumeVersions();
  let target: ResumeVersion | null = null;

  if (idOrFilename) {
    target = versions.find((v) => v.id === idOrFilename || v.filename === idOrFilename || v.versionTag === idOrFilename) || null;
  }

  if (!target) {
    target = getActiveResume();
  }

  // Attempt to read from identified target
  if (target) {
    const dataPath = path.join(DATA_RESUMES_DIR, target.filename);
    if (fs.existsSync(dataPath)) {
      return {
        buffer: fs.readFileSync(dataPath),
        filename: target.filename,
        versionTag: target.versionTag,
      };
    }

    const publicPath = path.join(PUBLIC_RESUMES_DIR, target.filename);
    if (fs.existsSync(publicPath)) {
      return {
        buffer: fs.readFileSync(publicPath),
        filename: target.filename,
        versionTag: target.versionTag,
      };
    }
  }

  // Fallback to static SAKSHAM_YOP_2025.pdf in public directory
  const mainStaticPath = path.join(PUBLIC_DIR, "SAKSHAM_YOP_2025.pdf");
  if (fs.existsSync(mainStaticPath)) {
    return {
      buffer: fs.readFileSync(mainStaticPath),
      filename: "SAKSHAM_YOP_2025.pdf",
      versionTag: "SAKSHAM_YOP_2025",
    };
  }

  const fallbackResumePath = path.join(PUBLIC_DIR, "resume.pdf");
  if (fs.existsSync(fallbackResumePath)) {
    return {
      buffer: fs.readFileSync(fallbackResumePath),
      filename: "resume.pdf",
      versionTag: "SAKSHAM_RESUME",
    };
  }

  return null;
}

export function deleteResumeVersion(id: string): boolean {
  ensureDirectories();
  const versions = getResumeVersions();
  const index = versions.findIndex((v) => v.id === id);
  if (index === -1) return false;

  const target = versions[index];
  // Do not allow deleting active resume if other versions exist
  if (target.isActive && versions.length > 1) {
    throw new Error("Cannot delete active resume version. Set another version active first.");
  }

  const dataPath = path.join(DATA_RESUMES_DIR, target.filename);
  const publicPath = path.join(PUBLIC_RESUMES_DIR, target.filename);
  
  if (fs.existsSync(dataPath)) {
    try { fs.unlinkSync(dataPath); } catch {}
  }
  if (fs.existsSync(publicPath)) {
    try { fs.unlinkSync(publicPath); } catch {}
  }

  versions.splice(index, 1);
  if (versions.length > 0 && !versions.some((v) => v.isActive)) {
    versions[0].isActive = true;
    setActiveResume(versions[0].id);
  }
  saveVersions(versions);
  return true;
}
