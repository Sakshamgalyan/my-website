"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  FileText,
  Upload,
  Mail,
  LogOut,
  Trash2,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Download,
  Lock,
  User,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  FileCheck,
  AlertTriangle,
  History,
  Check,
  Tag,
} from "lucide-react";
import { toast } from "sonner";
import type { ContactMessage } from "@/lib/messagesStore";
import type { ResumeVersion } from "@/lib/resumeStore";

export default function UploadResumePage() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<"resume" | "messages">("resume");

  // Auth state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Resume state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [versionTag, setVersionTag] = useState("");
  const [uploading, setUploading] = useState(false);
  const [versions, setVersions] = useState<ResumeVersion[]>([]);
  const [versionsLoading, setVersionsLoading] = useState(false);

  // Messages state
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  async function checkAuthStatus() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/check-auth");
      if (res.ok) {
        setAuthenticated(true);
        fetchResumeVersions();
        fetchMessages();
      } else {
        setAuthenticated(false);
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        toast.success("Welcome back, Saksham!");
        setAuthenticated(true);
        fetchResumeVersions();
        fetchMessages();
      } else {
        toast.error(data.error || "Invalid credentials");
      }
    } catch {
      toast.error("Network error during login");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setAuthenticated(false);
      toast.info("Logged out successfully");
    } catch {
      toast.error("Failed to log out");
    }
  }

  function handleFileChange(file: File | null) {
    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      toast.error("Only PDF files (.pdf) are allowed!");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    if (!versionTag) {
      const defaultTag = `SAKSHAM_YOP_2025_v${versions.length + 1}`;
      setVersionTag(defaultTag);
    }
    toast.success(`Selected PDF: ${file.name}`);
  }

  async function handleResumeUpload(e: FormEvent) {
    e.preventDefault();
    if (!selectedFile) {
      toast.error("Please select a valid PDF file first");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", selectedFile);
    if (versionTag.trim()) {
      formData.append("versionTag", versionTag.trim());
    }

    try {
      const res = await fetch("/api/admin/resume", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        toast.success(`Resume uploaded and set active as '${data.version.versionTag}'!`);
        setSelectedFile(null);
        setVersionTag("");
        if (data.versions) {
          setVersions(data.versions);
        } else {
          fetchResumeVersions();
        }
      } else {
        toast.error(data.error || "Upload failed");
      }
    } catch {
      toast.error("Error uploading resume file");
    } finally {
      setUploading(false);
    }
  }

  async function fetchResumeVersions() {
    setVersionsLoading(true);
    try {
      const res = await fetch("/api/admin/resume");
      const data = await res.json();
      if (res.ok && data.ok) {
        setVersions(data.versions || []);
      }
    } catch {
      toast.error("Failed to fetch resume history");
    } finally {
      setVersionsLoading(false);
    }
  }

  async function handleSetActiveVersion(id: string, tag: string) {
    try {
      const res = await fetch("/api/admin/resume", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "set_active", id }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        toast.success(`Version '${tag}' is now active on main website!`);
        if (data.versions) setVersions(data.versions);
      } else {
        toast.error(data.error || "Failed to set active version");
      }
    } catch {
      toast.error("Error updating active resume version");
    }
  }

  async function handleDeleteVersion(id: string, tag: string) {
    if (!confirm(`Are you sure you want to delete version '${tag}'?`)) return;

    try {
      const res = await fetch(`/api/admin/resume?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        toast.success(`Version '${tag}' deleted`);
        if (data.versions) setVersions(data.versions);
      } else {
        toast.error(data.error || "Failed to delete resume version");
      }
    } catch {
      toast.error("Network error deleting version");
    }
  }

  async function fetchMessages() {
    setMessagesLoading(true);
    try {
      const res = await fetch("/api/admin/messages");
      const data = await res.json();
      if (res.ok && data.ok) {
        setMessages(data.messages || []);
      }
    } catch {
      toast.error("Failed to load messages");
    } finally {
      setMessagesLoading(false);
    }
  }

  async function handleDeleteMessage(id: string) {
    if (!confirm("Are you sure you want to delete this message?")) return;

    try {
      const res = await fetch(`/api/admin/messages?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        toast.success("Message deleted");
        setMessages((prev) => prev.filter((m) => m.id !== id));
      } else {
        toast.error(data.error || "Failed to delete message");
      }
    } catch {
      toast.error("Network error deleting message");
    }
  }

  const activeVersion = versions.find((v) => v.isActive) || versions[0];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0d12] text-[#e1e7ec] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-9 h-9 animate-spin text-blue-500" />
          <span className="text-xs font-mono text-gray-400">Loading portal…</span>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0b0d12] text-[#e1e7ec] flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background glow ambient circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-md bg-[#13161f]/90 backdrop-blur-xl border border-[#242938] rounded-3xl p-8 md:p-10 shadow-2xl relative z-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 text-blue-400 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/10">
              <Lock className="w-8 h-8" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-mono text-blue-400 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" /> Saksham Admin Portal
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Authorized Access Only</h1>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">
              Enter your credentials to manage your resume versioning and view client messages.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Email Address
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-[#0b0d12] border border-[#272d3e] rounded-xl text-sm focus:outline-none focus:border-blue-500 text-white placeholder-gray-600 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-[#0b0d12] border border-[#272d3e] rounded-xl text-sm focus:outline-none focus:border-blue-500 text-white placeholder-gray-600 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium rounded-xl text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-50 active:scale-[0.99]"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Authenticating…
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" /> Sign In to Portal
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0d12] text-[#e1e7ec] p-4 md:p-10 relative">
      {/* Background glow ambient circles */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-[#13161f]/90 border border-[#242938] p-6 rounded-3xl shadow-xl backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30 shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">Saksham Admin Dashboard</h1>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  Online
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Logged in as <span className="text-blue-400 font-mono">saksham4503@gmail.com</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 bg-[#1c212e] hover:bg-[#252c3d] border border-[#2d3549] text-gray-200 rounded-xl text-xs font-medium transition-all flex items-center gap-2 shadow-sm active:scale-95"
            >
              <ExternalLink className="w-3.5 h-3.5 text-blue-400" /> View Portfolio
            </a>
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-xl text-xs font-medium transition-all flex items-center gap-2 shadow-sm active:scale-95"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#242938] gap-6">
          <button
            onClick={() => setActiveTab("resume")}
            className={`pb-4 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "resume"
                ? "border-blue-500 text-blue-400"
                : "border-transparent text-gray-400 hover:text-gray-200"
            }`}
          >
            <Upload className="w-4 h-4" /> Resume Versioning & Upload
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`pb-4 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "messages"
                ? "border-blue-500 text-blue-400"
                : "border-transparent text-gray-400 hover:text-gray-200"
            }`}
          >
            <MessageSquare className="w-4 h-4" /> Messages Inbox
            {messages.length > 0 && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-mono">
                {messages.length}
              </span>
            )}
          </button>
        </div>

        {/* Tab 1: Resume Upload & Versioning */}
        {activeTab === "resume" && (
          <div className="space-y-8">
            {/* Upload Box */}
            <div className="bg-[#13161f]/90 border border-[#242938] p-6 md:p-8 rounded-3xl shadow-xl backdrop-blur-xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-400" /> Upload New Resume Version
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Upload a new PDF version. All versions are saved into history; the latest uploaded version automatically becomes active.
                  </p>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> PDF Only
                </span>
              </div>

              <form onSubmit={handleResumeUpload} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Version Name / Tag (Optional)
                    </label>
                    <div className="relative">
                      <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        value={versionTag}
                        onChange={(e) => setVersionTag(e.target.value)}
                        placeholder={`e.g. SAKSHAM_YOP_2025_v${versions.length + 1}`}
                        className="w-full pl-10 pr-4 py-3 bg-[#0b0d12] border border-[#272d3e] rounded-xl text-sm focus:outline-none focus:border-blue-500 text-white placeholder-gray-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Active Status
                    </label>
                    <div className="py-3 px-4 bg-[#0b0d12] border border-[#272d3e] rounded-xl text-xs text-emerald-400 flex items-center gap-2 font-mono">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Will be automatically set as Active on Home Page
                    </div>
                  </div>
                </div>

                <div className="border-2 border-dashed border-[#2d3549] hover:border-blue-500/60 transition-all rounded-2xl p-8 text-center bg-[#0b0d12]/60 group cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    id="resume-file-input"
                    onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <label htmlFor="resume-file-input" className="cursor-pointer space-y-3 block">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/20 flex items-center justify-center mx-auto transition-all shadow-md">
                      {selectedFile ? <FileCheck className="w-7 h-7 text-emerald-400" /> : <Upload className="w-7 h-7" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {selectedFile ? selectedFile.name : "Click to select a PDF resume file"}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {selectedFile
                          ? `Ready to upload (${(selectedFile.size / 1024).toFixed(1)} KB)`
                          : "Strictly accepts .pdf format (max 10MB)"}
                      </p>
                    </div>
                  </label>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="submit"
                    disabled={!selectedFile || uploading}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-50 active:scale-95"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Uploading Version…
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" /> Save & Activate Resume Version
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Version History Table */}
            <div className="bg-[#13161f]/90 border border-[#242938] p-6 md:p-8 rounded-3xl shadow-xl backdrop-blur-xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <History className="w-5 h-5 text-indigo-400" /> Resume Version History
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    All saved resume versions. You can switch which version is active or download any historical version.
                  </p>
                </div>
                <button
                  onClick={fetchResumeVersions}
                  disabled={versionsLoading}
                  className="px-3.5 py-2 bg-[#1c212e] hover:bg-[#252c3d] border border-[#2d3549] text-gray-200 rounded-xl text-xs font-medium transition-all flex items-center gap-2"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-blue-400 ${versionsLoading ? "animate-spin" : ""}`} /> Refresh
                </button>
              </div>

              {versions.length === 0 ? (
                <div className="bg-[#0b0d12] p-8 rounded-2xl text-center border border-[#1f2433]">
                  <FileText className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                  <p className="text-xs text-gray-400">No custom versions saved yet. Default <code className="text-blue-300 font-mono">SAKSHAM_YOP_2025.pdf</code> is active.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {versions.map((ver) => (
                    <div
                      key={ver.id}
                      className={`p-5 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                        ver.isActive
                          ? "bg-blue-500/10 border-blue-500/40 shadow-lg shadow-blue-500/5"
                          : "bg-[#0b0d12] border-[#222736] hover:border-[#333b52]"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-white text-sm font-mono">{ver.versionTag}</span>
                          {ver.isActive ? (
                            <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center gap-1 font-bold">
                              <Check className="w-3 h-3" /> Active on Portfolio
                            </span>
                          ) : (
                            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">
                              Archived
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                          <span>File: <code className="text-gray-300 font-mono">{ver.filename}</code></span>
                          <span>Size: {(ver.sizeBytes / 1024).toFixed(1)} KB</span>
                          <span>Uploaded: {new Date(ver.uploadedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end md:self-auto">
                        {!ver.isActive && (
                          <button
                            onClick={() => handleSetActiveVersion(ver.id, ver.versionTag)}
                            className="px-3.5 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 active:scale-95"
                          >
                            <Check className="w-3.5 h-3.5" /> Make Active
                          </button>
                        )}
                        <a
                          href={`/api/public/resume/download?id=${ver.id}&view=true`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-2 bg-[#1c212e] hover:bg-[#252c3d] border border-[#2d3549] text-gray-200 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 active:scale-95"
                          title="Open PDF preview in new tab"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-cyan-400" /> Preview
                        </a>
                        <a
                          href={`/api/public/resume/download?id=${ver.id}`}
                          download={`${ver.versionTag}.pdf`}
                          className="px-3.5 py-2 bg-[#1c212e] hover:bg-[#252c3d] border border-[#2d3549] text-gray-200 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 active:scale-95"
                        >
                          <Download className="w-3.5 h-3.5 text-blue-400" /> Download
                        </a>
                        {!ver.isActive && versions.length > 1 && (
                          <button
                            onClick={() => handleDeleteVersion(ver.id, ver.versionTag)}
                            className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/20 transition-all text-xs active:scale-95"
                            title="Delete this version"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Messages */}
        {activeTab === "messages" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-tight">Client & Recruiter Messages</h2>
                <p className="text-xs text-gray-400">
                  Real-time contact messages submitted through your portfolio contact form.
                </p>
              </div>
              <button
                onClick={fetchMessages}
                disabled={messagesLoading}
                className="px-4 py-2 bg-[#1c212e] hover:bg-[#252c3d] border border-[#2d3549] text-gray-200 rounded-xl text-xs font-medium transition-all flex items-center gap-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-blue-400 ${messagesLoading ? "animate-spin" : ""}`} /> Refresh Inbox
              </button>
            </div>

            {messages.length === 0 ? (
              <div className="bg-[#13161f]/90 border border-[#242938] p-12 rounded-3xl text-center backdrop-blur-xl">
                <Mail className="w-10 h-10 text-gray-500 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-gray-300">No messages in inbox</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Messages submitted on your home page contact form will instantly show up here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-[#13161f]/90 border border-[#242938] p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-start justify-between gap-4 backdrop-blur-xl hover:border-blue-500/30 transition-colors"
                  >
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-white text-base">{msg.name}</span>
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-mono"
                        >
                          <Mail className="w-3.5 h-3.5" /> {msg.email}
                        </a>
                      </div>
                      <p className="text-[11px] font-mono text-gray-500">
                        {new Date(msg.createdAt).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                      <div className="bg-[#0b0d12] p-4 rounded-xl border border-[#1f2433] text-sm text-gray-200 whitespace-pre-wrap mt-2 leading-relaxed">
                        {msg.message}
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteMessage(msg.id)}
                      className="self-start md:self-auto p-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/20 transition-all text-xs flex items-center gap-1.5 shrink-0 active:scale-95"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
