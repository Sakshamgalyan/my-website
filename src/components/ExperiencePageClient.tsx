"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { experienceData, personalInfo } from "@/lib/portfolioData";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function ExperiencePageClient() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-24">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-10">
        {/* Header section */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Career History</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Work <span className="text-gradient">Experience</span>
          </h1>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Track record of shipping production backend architectures, developer tooling, AI computer vision systems, and high-impact full-stack products.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-10 relative">
          {experienceData.map((job, idx) => (
            <motion.div
              key={job.company}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              transition={{ delay: idx * 0.1 }}
              className="neu p-8 md:p-10 rounded-3xl group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 border-b border-border/40 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neu-inset text-xs text-primary font-mono font-semibold mb-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Role {idx + 1}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">{job.company}</h2>
                  <p className="text-primary font-semibold text-base mt-1">{job.role}</p>
                </div>

                <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 text-xs text-muted-foreground font-mono">
                  <div className="neu-sm px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>{job.period}</span>
                  </div>
                  <div className="neu-inset px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <p className="text-sm text-foreground/90 leading-relaxed font-medium mb-6">
                {job.summary}
              </p>

              {/* Bullets */}
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-4">
                  Key Achievements & Deliverables
                </h3>
                <ul className="space-y-3">
                  {job.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div>
                <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                  Technologies Utilized
                </h3>
                <div className="flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span key={t} className="text-xs px-3 py-1.5 rounded-full neu-inset text-muted-foreground font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-16 neu p-8 rounded-3xl text-center flex flex-col items-center justify-center gap-4"
        >
          <h2 className="text-xl font-bold">Looking for a full-stack engineer to build your next product?</h2>
          <p className="text-sm text-muted-foreground max-w-lg">
            Saksham is available for immediate hire for full-time backend and full-stack positions (Remote / On-site).
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/contact"
              className="neu-sm px-6 py-3 rounded-2xl text-sm font-semibold text-gradient hover:-translate-y-0.5 active:neu-pressed transition-all"
            >
              Get In Touch →
            </Link>
            <a
              href="/api/public/resume/download"
              download="Saksham_Galyan_Resume.pdf"
              className="neu-inset px-6 py-3 rounded-2xl text-sm font-semibold text-foreground hover:-translate-y-0.5 active:neu-pressed transition-all"
            >
              Download Full Resume (PDF)
            </a>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
