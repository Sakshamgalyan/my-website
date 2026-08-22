import Link from "next/link";
import { Github, Linkedin, Mail, Phone, Heart, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/lib/portfolioData";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border/40 bg-background/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gradient">{personalInfo.name}</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full neu-inset text-emerald-500 font-medium">
                Available for Hire
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              {personalInfo.role}. Specializing in robust backend systems, real-time microservices, and high-performance React/Next.js interfaces.
            </p>
            <p className="text-xs text-muted-foreground font-mono">
              Based in {personalInfo.location} • Open for Remote & On-site
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-primary font-semibold">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-foreground transition-colors">Projects & Case Studies</Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-foreground transition-colors">Career Experience</Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-foreground transition-colors">Skills & Tech Stack</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">About & Bio</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">Contact & Hire</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-primary font-semibold">Connect</h4>
            <div className="space-y-2 text-sm">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-4 h-4 text-primary" /> GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4 text-primary" /> LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4 text-primary" /> {personalInfo.email}
              </a>
              <a
                href={`tel:${personalInfo.phoneDisplay}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" /> {personalInfo.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/api/public/resume/download" className="hover:underline text-primary">
              Download Latest Resume (PDF)
            </Link>
            <span>•</span>
            <Link href="/uploadresume" className="hover:text-foreground transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
