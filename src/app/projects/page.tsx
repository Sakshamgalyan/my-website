import type { Metadata } from "next";
import ProjectsPageClient from "@/components/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects & Architecture Portfolio — Saksham Galyan",
  description:
    "Explore engineering projects by Saksham Galyan: Paysecure IBAN Payment Engine, Metalixia ERP & Flutter App, Escorts Kubota Deep Learning Defect Detection, and Real-Time HLS Video Streaming Platforms.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Case Studies — Saksham Galyan",
    description:
      "Production-grade backend systems, real-time pipelines, and AI defect detection models built by Saksham Galyan.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <h1>Projects by Saksham Galyan — Full-Stack & Backend Engineer</h1>
        <p>
          Showcase of production-grade engineering projects including IBAN payment workflows, RBAC enterprise dashboards, cross-platform Flutter applications, and real-time AI/ML computer vision defect detection.
        </p>
      </div>
      <ProjectsPageClient />
    </>
  );
}
