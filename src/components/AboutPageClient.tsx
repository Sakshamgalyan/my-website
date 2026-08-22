"use client";

import { motion } from "framer-motion";
import { User, GraduationCap, MapPin, Award, CheckCircle2, Download, Mail, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { personalInfo } from "@/lib/portfolioData";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function AboutPageClient() {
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
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">About Me</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Hi, I'm <span className="text-gradient">Saksham Galyan</span>
          </h1>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            SDE-1 Full-Stack & Backend Engineer building robust production applications, developer platforms, and AI-enabled systems.
          </p>
        </motion.div>

        {/* Bio Card */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="neu p-8 md:p-12 rounded-3xl mb-12 space-y-6"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 neu-inset rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Engineering Journey & Profile</h2>
              <p className="text-xs text-primary font-medium">Gurgaon / NCR, India</p>
            </div>
          </div>

          <p className="text-base text-foreground/90 leading-relaxed">
            I am a Software Development Engineer (SDE-1) with a deep passion for building resilient backend services and delightful, snappy user interfaces. My journey combines rigorous computer science fundamentals with hands-on production engineering experience across diverse domains: financial payments (IBAN pipelines at Paysecure), enterprise ERPs (Metalixia), and industrial computer vision (Escorts Kubota).
          </p>

          <p className="text-base text-foreground/90 leading-relaxed">
            I believe that great engineering happens at the intersection of architectural rigor and product craft. Whether writing normalized PostgreSQL queries, building custom FFmpeg streaming pipelines, standardizing private React component libraries with Storybook, or fine-tuning PyTorch models for factory floor cameras — I thrive on taking full ownership of features from conception to deployment.
          </p>

          <div className="pt-4 border-t border-border/40 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Full-time Roles & Contracts</span>
            </div>
            <div className="flex gap-3">
              <a
                href="/api/public/resume/download"
                download="Saksham_Galyan_Resume.pdf"
                className="neu-sm px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 text-foreground hover:-translate-y-0.5"
              >
                <Download className="w-3.5 h-3.5 text-primary" /> Download Resume
              </a>
              <Link
                href="/contact"
                className="neu-inset px-4 py-2 rounded-xl text-xs font-semibold text-primary hover:-translate-y-0.5"
              >
                Contact Me →
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Education & Academic Card */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="neu p-8 md:p-10 rounded-3xl mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 neu-inset rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Academic Background</h2>
              <p className="text-xs text-muted-foreground">Formal Degree & Coursework</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-foreground">{personalInfo.education.institution}</h3>
              <span className="neu-inset px-3 py-1 rounded-full text-xs text-muted-foreground font-mono">
                {personalInfo.education.period} • {personalInfo.education.location}
              </span>
            </div>
            <p className="text-primary font-medium text-sm">{personalInfo.education.degree}</p>
            <p className="text-sm text-foreground/80 leading-relaxed">
              <strong className="text-foreground">Core Coursework:</strong> {personalInfo.education.coursework}
            </p>
          </div>
        </motion.div>

        {/* Quick facts grid */}
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="neu p-6 rounded-3xl text-center">
            <h3 className="text-3xl font-bold text-gradient mb-1">3+</h3>
            <p className="text-xs text-muted-foreground">Production Roles & Projects</p>
          </div>
          <div className="neu p-6 rounded-3xl text-center">
            <h3 className="text-3xl font-bold text-gradient mb-1">91.1%</h3>
            <p className="text-xs text-muted-foreground">mAP Computer Vision Accuracy</p>
          </div>
          <div className="neu p-6 rounded-3xl text-center">
            <h3 className="text-3xl font-bold text-gradient mb-1">0</h3>
            <p className="text-xs text-muted-foreground">Downtime On Shipped Apps</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
