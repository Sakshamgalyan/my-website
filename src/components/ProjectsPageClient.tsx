"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ArrowUpRight, Github, ExternalLink, CheckCircle2, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projectsData } from "@/lib/portfolioData";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { track } from "@/lib/analytics";

const CATEGORIES = ["All", "Backend", "Full-Stack", "AI/ML", "Mobile", "Real-time"] as const;
type Category = (typeof CATEGORIES)[number];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function ProjectsPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<(typeof projectsData)[number] | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectsData.filter((project) => {
      const matchCat =
        selectedCategory === "All" ||
        project.categories.some((c) => c.toLowerCase() === selectedCategory.toLowerCase());
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = `${project.title} ${project.description} ${project.stack} ${project.tech.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-24">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
        {/* Header section */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Portfolio & Case Studies</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Featured <span className="text-gradient">Engineering Projects</span>
          </h1>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Production-grade systems, full-stack microservices, real-time pipelines, and AI defect detection models architected and shipped by Saksham Galyan.
          </p>
        </motion.div>

        {/* Filter and Search controls */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="neu p-4 md:p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-4 rounded-3xl"
        >
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? "neu-pressed text-primary font-bold"
                    : "neu-sm text-muted-foreground hover:text-foreground hover:-translate-y-0.5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tech stack or feature…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl neu-inset bg-transparent outline-none text-xs text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
            />
          </div>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="neu p-12 text-center rounded-3xl">
            <p className="text-muted-foreground text-sm">No projects matching your search query.</p>
            <button
              onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
              className="mt-4 px-4 py-2 neu-sm rounded-xl text-xs text-primary font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((p, i) => (
              <motion.div
                key={p.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.08 }}
                className="neu p-7 rounded-3xl flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="rounded-2xl overflow-hidden mb-5 neu-inset relative h-48 bg-card">
                    <img
                      src={p.image}
                      alt={`${p.title} preview`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h2 className="text-xl font-bold text-foreground">{p.title}</h2>
                    <button
                      onClick={() => {
                        setActiveProject(p);
                        try { track("project_modal_open", { id: p.id }); } catch {}
                      }}
                      aria-label={`View ${p.title} details`}
                      className="w-9 h-9 neu-inset rounded-xl flex items-center justify-center group-hover:neu-pressed transition-all shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4 text-primary" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {p.categories.map((c) => (
                      <span key={c} className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full neu-inset text-muted-foreground">
                        {c}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-primary font-semibold mb-3">{p.stack}</p>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-5">{p.description}</p>
                </div>

                <div>
                  <div className="border-t border-border/40 pt-4 mb-4">
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">Key Highlights</h3>
                    <ul className="space-y-1.5 text-xs text-foreground/80">
                      {p.highlights.slice(0, 2).map((h, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      onClick={() => setActiveProject(p)}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Read Full Case Study →
                    </button>
                    <div className="flex gap-2">
                      {p.links.map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="neu-sm px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 text-foreground hover:-translate-y-0.5 active:neu-pressed"
                        >
                          <l.icon className="w-3.5 h-3.5 text-primary" /> {l.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Deep dive modal */}
        <Dialog open={!!activeProject} onOpenChange={(o) => { if (!o) setActiveProject(null); }}>
          <DialogContent className="max-w-2xl w-[92vw] md:w-full neu-lg border-0 p-0 overflow-hidden bg-background max-h-[85vh] flex flex-col rounded-3xl">
            {activeProject && (
              <div className="overflow-y-auto max-h-[85vh] custom-scrollbar">
                <div className="relative h-56 sm:h-64 overflow-hidden shrink-0">
                  <img src={activeProject.image} alt={`${activeProject.title} preview`} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 md:p-8 space-y-5">
                  <div>
                    <DialogTitle className="text-2xl font-bold mb-1">{activeProject.title}</DialogTitle>
                    <DialogDescription className="text-primary text-sm font-semibold">
                      {activeProject.stack}
                    </DialogDescription>
                  </div>

                  <p className="text-sm text-foreground/85 leading-relaxed">{activeProject.description}</p>

                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">
                      Architectural & Business Highlights
                    </h4>
                    <ul className="space-y-2">
                      {activeProject.highlights.map((h, i) => (
                        <li key={i} className="flex gap-3 text-sm text-foreground/85">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">
                      Complete Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((t) => (
                        <span key={t} className="text-xs px-3 py-1.5 rounded-full neu-inset text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border/40 flex flex-wrap gap-3">
                    {activeProject.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium neu-sm hover:-translate-y-0.5 active:neu-pressed transition-all text-foreground"
                      >
                        <l.icon className="w-4 h-4 text-primary" /> {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>

      <Footer />
    </div>
  );
}
