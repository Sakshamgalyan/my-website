"use client";

import { Suspense, useMemo, useState, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, Phone, ArrowUpRight, Code2, Server, Cloud, Brain, Database, Cpu,
  Download, Sun, Moon, X, ExternalLink, Loader2, CheckCircle2, Search,
} from "lucide-react";
import { toast } from "sonner";
import dynamic from "next/dynamic";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useTheme } from "@/components/ThemeProvider";
import { track } from "@/lib/analytics";

const Scene3D = dynamic(() => import("@/components/Scene3D"), { ssr: false });

const resumeAsset = { url: "/SAKSHAM_YOP_2025.pdf" };
const schoolImg = "/project-school.png";
const paysecureImg = "/project-paysecure.png";
const metalixiaImg = "/project-metalixia.png";
const kubotaImg = "/project-kubota.png";

const skills = [
  { icon: Code2, label: "Frontend", items: ["React.js", "Next.js", "TypeScript", "Redux/Context", "styled-components", "Docusaurus"] },
  { icon: Cpu, label: "Graphics / 3D", items: ["Three.js", "WebGL", "Interactive 3D Rendering"] },
  { icon: Server, label: "Backend", items: ["Node.js", "NestJS", "Express.js", "REST APIs", "WebSockets (Socket.io)", "JWT", "OAuth 2.0", "FFmpeg"] },
  { icon: Cloud, label: "Mobile", items: ["Flutter", "Dart", "Android Deployment", "FCM (Push Notifications)", "Firebase Auth"] },
  { icon: Database, label: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL", "Schema Design", "Indexing", "Query Optimization"] },
  { icon: Cloud, label: "DevOps / Cloud", items: ["AWS (EC2, S3, RDS)", "Docker", "CI/CD", "GitHub Actions", "Linux Management"] },
  { icon: Brain, label: "AI / ML", items: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "Computer Vision", "LLM Integration"] },
  { icon: Cpu, label: "Concepts & Languages", items: ["System Design (LLD/HLD)", "DSA (C++)", "Multithreading", "Distributed Systems", "JavaScript", "Python", "Dart", "C/C++"] },
];

const experience = [
  {
    company: "Paysecure",
    role: "SDE-1 (Full-Stack Engineer (Frontend-Leaning))",
    period: "Apr 2025 – Present",
    location: "Jaipur, Rajasthan",
    bullets: [
      "Built and published an internal React component library as a private NPM package with Storybook + Chromatic, standardising reusable UI components and improving design consistency across products.",
      "Migrated 5+ business modules from Thymeleaf-based server-rendered pages to React, modernising the dashboard by adopting TypeScript, reusable component architecture, and ESLint-enforced code quality.",
      "Architected and launched a developer documentation portal using Docusaurus, React, OpenAPI, and interactive API references, implementing SEO best practices to improve discoverability and reduce developer onboarding effort.",
      "Designed and delivered an end-to-end IBAN payment workflow, implementing secure REST APIs, transaction orchestration, validation, and real-time payment processing.",
    ],
  },
  {
    company: "Metalixia (dashboard.metalixia.com)",
    role: "Freelance Full-Stack Developer",
    period: "Remote",
    location: "Remote",
    bullets: [
      "Sole developer: architected and shipped internal employee management dashboard — owning backend, frontend, infra, and deployment with zero downtime since launch.",
      "Built NestJS REST API backend with RBAC for 6+ user roles, JWT auth, and PostgreSQL schema design with optimized queries.",
      "Developed cross-platform Flutter mobile app consuming the same backend APIs — delivering a native-feel experience on both iOS and Android for on-the-go employee management.",
    ],
  },
  {
    company: "ESCORTS KUBOTA LTD",
    role: "AI/ML Engineering Intern",
    period: "Jan 2025 – Apr 2025",
    location: "Faridabad, Haryana",
    bullets: [
      "Built real-time deep learning model for circlip defect detection on assembly lines — 91.1% mAP, replacing manual QC and contributing to 3L+(INR) in cost savings.",
      "Developed PyQt5 GUI integrated with Mitsubishi PLC via MC Protocol; MySQL-based analytics logging for production managers.",
      "Optimised inference pipeline for edge deployment, reducing detection latency to match real-time assembly line speeds.",
    ],
  },
];

const projects = [
  {
    id: "school",
    title: "School Admin Dashboard",
    categories: ["Full-Stack", "Real-time"],
    image: schoolImg,
    stack: "React · Node · Express · MongoDB · Next.js · JWT · FFmpeg",
    tech: ["React", "Node.js", "Express", "MongoDB", "Next.js", "JWT", "FFmpeg", "Socket.io"],
    description:
      "4-tier RBAC backend (Admin, Teacher, Student, Parent) with 20+ REST APIs for attendance, grading, and announcements. Real-time HLS streaming for live classes with Socket.io push notifications — zero third-party services.",
    highlights: [
      "Designed secure 4-tier RBAC (Admin, Teacher, Student, Parent) with 20+ REST APIs.",
      "Real-time FFmpeg HLS streaming pipeline for live classes and playback.",
      "Socket.io push notifications — zero third-party services.",
      "Attendance, grading, and announcements flows end-to-end.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/sakshamgalyan", icon: Github },
    ],
  },
  {
    id: "paysecure",
    title: "Paysecure — IBAN Payment Backend",
    categories: ["Backend", "AI/ML"],
    image: paysecureImg,
    stack: "Node.js · NestJS · PostgreSQL · ML · AWS",
    tech: ["Node.js", "NestJS", "PostgreSQL", "TypeScript", "ML Pipeline", "AWS"],
    description:
      "Production-grade IBAN-based payment backend with secure REST APIs, input validation, rate limiting, and an ML fraud detection pipeline integrated into real-time transaction flow.",
    highlights: [
      "94.3% precision on ML fraud detection, 38% fewer fraudulent transactions.",
      "~$12K/month saved in chargebacks.",
      "Docusaurus + React developer docs cut onboarding time by 30%.",
      "Migrated core dashboard to TypeScript with unit tests and ESLint.",
    ],
    links: [
      { label: "Live", href: "https://paysecure.example.com", icon: ExternalLink },
      { label: "GitHub", href: "https://github.com/sakshamgalyan", icon: Github },
    ],
  },
  {
    id: "metalixia",
    title: "Metalixia — Employee Dashboard",
    categories: ["Full-Stack", "Mobile"],
    image: metalixiaImg,
    stack: "NestJS · PostgreSQL · Flutter · JWT",
    tech: ["NestJS", "PostgreSQL", "Flutter", "JWT", "RBAC", "REST"],
    description:
      "Sole developer for an end-to-end employee management platform — backend, web, mobile, and infra. Zero downtime since launch.",
    highlights: [
      "NestJS REST API with RBAC for 6+ user roles.",
      "Optimized PostgreSQL schema for reporting workloads.",
      "Flutter app on iOS + Android sharing the same API.",
      "Owned deployment and infra end-to-end.",
    ],
    links: [
      { label: "Live", href: "https://dashboard.metalixia.com", icon: ExternalLink },
      { label: "GitHub", href: "https://github.com/sakshamgalyan", icon: Github },
    ],
  },
  {
    id: "kubota",
    title: "Circlip Defect Detector",
    categories: ["AI/ML", "Backend"],
    image: kubotaImg,
    stack: "PyTorch · OpenCV · PyQt5 · Mitsubishi PLC",
    tech: ["PyTorch", "OpenCV", "PyQt5", "MC Protocol", "MySQL"],
    description:
      "Real-time deep-learning defect detector on assembly lines at Escorts Kubota — 91.1% mAP, contributing to ₹3L+ in savings.",
    highlights: [
      "Real-time inference tuned to line speed.",
      "PyQt5 GUI wired to a Mitsubishi PLC via MC Protocol.",
      "MySQL analytics logging for production managers.",
      "Edge-deployed pipeline for shopfloor cameras.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/sakshamgalyan", icon: Github },
    ],
  },
];

const PROJECT_CATEGORIES = ["All", "Backend", "Full-Stack", "AI/ML", "Real-time", "Mobile"] as const;
type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

function NeuButton({ children, href, variant = "default" }: { children: React.ReactNode; href: string; variant?: "default" | "primary" }) {
  const [pressed, setPressed] = useState(false);
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-medium transition-all duration-200 ${
        pressed ? "neu-pressed" : "neu-sm hover:-translate-y-0.5"
      } ${variant === "primary" ? "text-gradient" : "text-foreground"}`}
    >
      {children}
    </a>
  );
}

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={() => {
        const next = theme === "dark" ? "light" : "dark";
        toggle();
        track("theme_toggle", { to: next });
      }}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-pressed={theme === "dark"}
      className="ml-2 w-9 h-9 rounded-full neu-sm hover:-translate-y-0.5 active:neu-pressed transition-all duration-200 flex items-center justify-center text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}

function trackResumeDownload() {
  try {
    track("resume_download");
    toast.success("Resume downloading…");
  } catch {
    /* ignore */
  }
}

function ResumeButton() {
  const [downloadUrl, setDownloadUrl] = useState("/SAKSHAM_YOP_2025.pdf");
  const [downloadName, setDownloadName] = useState("SAKSHAM_YOP_2025.pdf");

  useEffect(() => {
    fetch("/api/public/resume")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          if (data.url) setDownloadUrl(`${data.url}?v=${Date.now()}`);
          if (data.downloadName) setDownloadName(data.downloadName);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <a
      href={downloadUrl}
      download={downloadName}
      onClick={trackResumeDownload}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-medium neu-sm hover:-translate-y-0.5 active:neu-pressed transition-all duration-200 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Download className="w-4 h-4" /> Download Resume
    </a>
  );
}

type Project = (typeof projects)[number];

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [cachedProject, setCachedProject] = useState<Project | null>(project);

  useEffect(() => {
    if (project) {
      setCachedProject(project);
    }
  }, [project]);

  const active = project || cachedProject;

  return (
    <Dialog open={!!project} onOpenChange={(o: boolean) => { if (!o) { onClose(); track("project_modal_close"); } }}>
      <DialogContent
        className="max-w-2xl w-[92vw] md:w-full neu-lg border-0 p-0 overflow-hidden bg-background max-h-[85vh] flex flex-col rounded-3xl"
        aria-describedby="project-modal-desc"
      >
        {active && (
          <div className="overflow-y-auto max-h-[85vh] custom-scrollbar pr-0.5">
            <div className="relative h-52 sm:h-60 overflow-hidden shrink-0">
              <img src={active.image} alt={`${active.title} preview`} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 md:p-8">
              <DialogTitle className="text-2xl font-bold mb-1">{active.title}</DialogTitle>
              <DialogDescription id="project-modal-desc" className="text-primary text-sm font-medium mb-4">
                {active.stack}
              </DialogDescription>
              <p className="text-sm text-foreground/80 leading-relaxed mb-5">{active.description}</p>

              <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Case highlights</h4>
              <ul className="space-y-2 mb-6">
                {active.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3 text-sm text-foreground/85">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Tech stack</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {active.tech.map((t) => (
                  <span key={t} className="text-xs px-3 py-1.5 rounded-full neu-inset text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {active.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${active.title} ${l.label} link in a new tab`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium neu-sm hover:-translate-y-0.5 active:neu-pressed transition-all text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <l.icon className="w-4 h-4" /> {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };
    if (!payload.name || !payload.email.includes("@") || payload.message.length < 5) {
      setStatus("error");
      toast.error("Please fill in valid name, email, and a message (min 5 chars).");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Failed");
      setStatus("success");
      track("contact_submit_success", { messageLen: payload.message.length });
      toast.success("Message sent — I'll reply soon.");
      form.reset();
    } catch {
      setStatus("error");
      track("contact_submit_error");
      toast.error("Something went wrong. Please try again or email me directly.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="neu p-6 md:p-8 space-y-4" aria-label="Contact form">
      <div className="grid md:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Name</span>
          <input
            name="name"
            aria-label="Your name"
            required
            maxLength={100}
            className="mt-2 w-full px-4 py-3 rounded-xl neu-inset bg-transparent outline-none text-sm focus:ring-2 focus:ring-primary/40"
            placeholder="Your name"
          />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Email</span>
          <input
            name="email"
            type="email"
            aria-label="Your email address"
            required
            maxLength={255}
            className="mt-2 w-full px-4 py-3 rounded-xl neu-inset bg-transparent outline-none text-sm focus:ring-2 focus:ring-primary/40"
            placeholder="email@example.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Message</span>
        <textarea
          name="message"
          aria-label="Your message"
          required
          minLength={5}
          maxLength={2000}
          rows={5}
          className="mt-2 w-full px-4 py-3 rounded-xl neu-inset bg-transparent outline-none text-sm resize-none focus:ring-2 focus:ring-primary/40"
          placeholder="Tell me about your project or role…"
        />
      </label>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-medium neu-sm hover:-translate-y-0.5 active:neu-pressed transition-all disabled:opacity-60 disabled:cursor-not-allowed text-gradient focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              <Mail className="w-4 h-4" /> Send message
            </>
          )}
        </button>
        <span role="status" aria-live="polite" className="text-sm">
          {status === "success" && (
            <span className="text-emerald-500 inline-flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Sent
            </span>
          )}
          {status === "error" && (
            <span className="text-destructive">Please check inputs & retry.</span>
          )}
        </span>
      </div>
    </form>
  );
}

export default function PortfolioClient() {
  const { theme } = useTheme();
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCat = category === "All" || p.categories.includes(category);
      if (!inCat) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.description} ${p.stack} ${p.tech.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [category, query]);

  const openProject = (p: Project) => {
    setActiveProject(p);
    track("project_modal_open", { id: p.id });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:neu-sm focus:text-foreground"
      >
        Skip to main content
      </a>

      {/* Nav */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 neu-sm px-5 py-3 flex items-center gap-6 text-sm"
        aria-label="Primary"
      >
        <span className="font-semibold text-gradient">SAKSHAM</span>
        <ul className="hidden md:flex gap-5 text-muted-foreground list-none m-0 p-0">
          {[
            ["about", "About"],
            ["skills", "Skills"],
            ["experience", "Work"],
            ["projects", "Projects"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="hover:text-foreground transition-colors rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </motion.nav>

      {/* Hero */}
      <main id="main">
      <section className="relative min-h-screen flex items-center px-6 md:px-12 pt-24" aria-label="Introduction">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 neu-sm px-4 py-2 mb-6 text-xs text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for backend & full-stack roles
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
              Building <span className="text-gradient">scalable</span> systems, end-to-end.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
              SDE-1 full-stack engineer with production experience shipping APIs, real-time pipelines,
              and cloud infra as a sole developer. Backend, mobile, and infra — all mine.
            </p>
            <div className="flex flex-wrap gap-4">
              <NeuButton href="#projects" variant="primary">
                View Projects <ArrowUpRight className="w-4 h-4" />
              </NeuButton>
              <ResumeButton />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[420px] md:h-[520px]"
          >
            <div className="absolute inset-4 neu-lg pointer-events-none" aria-hidden="true" />
            <div className="absolute inset-6 rounded-3xl overflow-hidden">
              <Suspense fallback={<div className="w-full h-full" />}>
                <Scene3D theme={theme} />
              </Suspense>
            </div>
          </motion.div>
        </div>

        {/* Ambient blobs */}
        <div className="pointer-events-none absolute top-20 -left-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-10 right-10 w-96 h-96 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      </section>

      {/* About */}
      <Section id="about" title="About" kicker="Profile">
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="neu p-8 md:p-10 text-lg leading-relaxed text-foreground/85"
        >
          Full-stack engineer with a frontend-heavy skill set — React, Next.js, TypeScript, and component-driven UI architecture — backed by production backend experience in NestJS/Node.js and Java Spring Boot. I've independently designed and shipped complete products end-to-end as a sole developer, from interactive dashboards and design systems to the APIs and infra behind them. Comfortable owning a feature from UI to database, with a strong foundation in system design, authentication, and CI/CD. Looking for a frontend or full-stack role at a product-driven team where UI craft and engineering rigor both matter.
        </motion.p>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Technical Skills" kicker="Stack">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((s, i) => (
            <motion.div
              key={s.label}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.05 }}
              className="neu p-6 group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 neu-inset flex items-center justify-center mb-4">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-3">{s.label}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <span key={it} className="text-xs px-3 py-1 rounded-full neu-inset text-muted-foreground">
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience" kicker="Work">
        <div className="space-y-6">
          {experience.map((e, i) => (
            <motion.div
              key={e.company}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.08 }}
              className="neu p-6 md:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{e.company}</h3>
                  <p className="text-sm text-primary font-medium mt-0.5">{e.role}</p>
                </div>
                <div className="text-right text-xs text-muted-foreground">
                  <div className="neu-inset px-3 py-1.5 rounded-full">{e.period}</div>
                  <div className="mt-1.5 mr-1">{e.location}</div>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-foreground/80 leading-relaxed">
                {e.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" kicker="Selected work">
        {/* Filter + search */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((c) => {
              const active = c === category;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(c);
                    track("project_filter_change", { category: c });
                  }}
                  className={`text-xs px-3 py-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active ? "neu-pressed text-primary font-medium" : "neu-sm text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <label className="relative block w-full md:w-72">
            <span className="sr-only">Search projects</span>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => query && track("project_search", { qLen: query.length })}
              placeholder="Search tech, title…"
              aria-label="Search projects"
              className="w-full pl-9 pr-3 py-2.5 rounded-full neu-inset bg-transparent text-sm outline-none focus:ring-2 focus:ring-primary/40"
            />
          </label>
        </div>

        <div role="status" aria-live="polite" className="sr-only">
          {filteredProjects.length} project{filteredProjects.length === 1 ? "" : "s"} shown
        </div>

        {filteredProjects.length === 0 ? (
          <div className="neu p-10 text-center text-sm text-muted-foreground">
            No projects match "{query}" in {category}.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {filteredProjects.map((p, i) => (
              <motion.div
                key={p.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.06 }}
              >
                <button
                  type="button"
                  onClick={() => openProject(p)}
                  aria-label={`Open case study: ${p.title}`}
                  className="neu p-7 group hover:-translate-y-1 transition-transform duration-300 text-left w-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-3xl"
                >
                  <div className="rounded-2xl overflow-hidden mb-5 neu-inset">
                    <img
                      src={p.image}
                      alt={`${p.title} preview`}
                      loading="lazy"
                      width={1024}
                      height={1024}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex items-start justify-between mb-3 gap-3">
                    <h3 className="text-xl font-semibold">{p.title}</h3>
                    <div className="w-10 h-10 neu-inset flex items-center justify-center group-hover:neu-pressed transition-shadow shrink-0" aria-hidden="true">
                      <ArrowUpRight className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {p.categories.map((c) => (
                      <span key={c} className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full neu-inset text-muted-foreground">
                        {c}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-primary font-medium mb-3">{p.stack}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                </button>
              </motion.div>
            ))}
          </div>
        )}
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      </Section>

      {/* Education */}
      <Section id="education" title="Education" kicker="Academic">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="neu p-6 md:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold">J.C. Bose University, YMCA</h3>
              <p className="text-sm text-primary font-medium mt-0.5">
                B.Sc. in Robotics and Artificial Intelligence
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Coursework: DSA (C++), AI, ML, DL, Soft Computing, Kinematics of Robotics
              </p>
            </div>
            <div className="neu-inset px-3 py-1.5 rounded-full text-xs text-muted-foreground">
              July 2025 · Faridabad
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Let's build something" kicker="Contact">
        <div className="grid lg:grid-cols-5 gap-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="lg:col-span-2 neu p-8 flex flex-col justify-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-3">
              Have a <span className="text-gradient">product to ship?</span>
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Open to backend and full-stack roles. Usually reply within a day.
            </p>
            <div className="space-y-2">
              <a href="mailto:saksham4503@gmail.com" className="flex items-center gap-3 p-3 rounded-xl hover:neu-inset transition-all text-sm">
                <Mail className="w-4 h-4 text-primary" /> saksham4503@gmail.com
              </a>
              <a href="tel:8053800541" className="flex items-center gap-3 p-3 rounded-xl hover:neu-inset transition-all text-sm">
                <Phone className="w-4 h-4 text-primary" /> 8053800541
              </a>
              <a href="https://www.linkedin.com/in/sakshamgalyan" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl hover:neu-inset transition-all text-sm">
                <Linkedin className="w-4 h-4 text-primary" /> LinkedIn
              </a>
              <a href="https://github.com/sakshamgalyan" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl hover:neu-inset transition-all text-sm">
                <Github className="w-4 h-4 text-primary" /> GitHub
              </a>
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            <ContactForm />
          </motion.div>
        </div>
      </Section>

      <footer className="py-10 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Saksham. Crafted with care.
      </footer>
      </main>
    </div>
  );
}

function Section({
  id,
  title,
  kicker,
  children,
}: {
  id: string;
  title: string;
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mb-10"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-medium">
            {kicker}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
