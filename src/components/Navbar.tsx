"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { track } from "@/lib/analytics";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("/api/public/resume/download");
  const [downloadName, setDownloadName] = useState("Saksham_Galyan_Resume.pdf");

  useEffect(() => {
    fetch("/api/public/resume")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          if (data.downloadUrl) setDownloadUrl(data.downloadUrl);
          if (data.downloadName) setDownloadName(data.downloadName);
        }
      })
      .catch(() => {});
  }, []);

  const handleResumeClick = () => {
    try {
      track("resume_download");
    } catch {}
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand Logo */}
        <Link
          href="/"
          className="neu-sm px-4 py-2.5 rounded-2xl text-sm font-bold text-gradient hover:-translate-y-0.5 active:neu-pressed transition-all flex items-center gap-2"
        >
          <span>SAKSHAM</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 neu-sm px-3 py-1.5 rounded-2xl text-xs font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-xl transition-all ${
                  isActive
                    ? "neu-pressed text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:-translate-y-0.5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls (Resume + Theme + Mobile Menu) */}
        <div className="flex items-center gap-2">
          {/* Resume CTA Button */}
          <a
            href={downloadUrl}
            download={downloadName}
            onClick={handleResumeClick}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-medium neu-sm hover:-translate-y-0.5 active:neu-pressed transition-all text-foreground"
          >
            <Download className="w-3.5 h-3.5 text-primary" />
            <span>Resume</span>
          </a>

          {/* Theme Toggle */}
          <button
            onClick={() => {
              const next = theme === "dark" ? "light" : "dark";
              toggle();
              try {
                track("theme_toggle", { to: next });
              } catch {}
            }}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="w-9 h-9 rounded-2xl neu-sm hover:-translate-y-0.5 active:neu-pressed transition-all flex items-center justify-center text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-9 h-9 rounded-2xl neu-sm hover:-translate-y-0.5 active:neu-pressed transition-all flex items-center justify-center text-foreground"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden max-w-sm mx-auto mt-2 neu-lg p-5 rounded-3xl bg-background/95 backdrop-blur-xl pointer-events-auto border border-border/40"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "neu-pressed text-primary font-bold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-2 mt-2 border-t border-border/30 flex gap-2">
                <a
                  href={downloadUrl}
                  download={downloadName}
                  onClick={() => {
                    handleResumeClick();
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold neu-sm text-center flex items-center justify-center gap-1.5 text-foreground"
                >
                  <Download className="w-3.5 h-3.5 text-primary" /> Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
