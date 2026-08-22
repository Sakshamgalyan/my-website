"use client";

import { motion } from "framer-motion";
import { Code2, Server, Cloud, Brain, Database, Cpu, Layers, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { skillsData, personalInfo } from "@/lib/portfolioData";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function SkillsPageClient() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-24">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
        {/* Header section */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Technical Expertise</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Skills & <span className="text-gradient">Tech Stack</span>
          </h1>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Full-stack engineering capabilities from backend microservices and databases to modern frontend frameworks, 3D graphics, and computer vision models.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {skillsData.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ delay: idx * 0.06 }}
              className="neu p-8 rounded-3xl group hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 neu-inset rounded-2xl flex items-center justify-center group-hover:neu-pressed transition-all">
                    <skillGroup.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{skillGroup.category}</h2>
                    <span className="text-xs text-muted-foreground font-mono">Production Level</span>
                  </div>
                </div>

                <p className="text-sm text-foreground/80 leading-relaxed mb-6">
                  {skillGroup.description}
                </p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                  Technologies & Frameworks
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3.5 py-1.5 rounded-full neu-inset text-foreground/90 font-medium group-hover:text-primary transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* System Architecture Highlights */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-16 neu p-8 md:p-10 rounded-3xl"
        >
          <h2 className="text-2xl font-bold mb-4">
            Engineering <span className="text-gradient">Philosophy</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">1. Clean System Design</h3>
              <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Architecting modular, testable, and maintainable services with separation of concerns, strict TypeScript interfaces, and resilient error boundaries.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">2. Low Latency & High Scale</h3>
              <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Optimized SQL queries, Redis caching layers, edge inference pipelines, and asynchronous background jobs for sub-100ms response times.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-primary">3. End-to-End Ownership</h3>
              <p className="text-muted-foreground leading-relaxed text-xs md:text-sm">
                Taking features from requirement gathering and schema modeling through frontend implementation, CI/CD, and production deployment.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 neu-sm px-6 py-3 rounded-2xl text-sm font-semibold text-gradient hover:-translate-y-0.5 active:neu-pressed transition-all"
          >
            See Skills In Action on Projects →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
