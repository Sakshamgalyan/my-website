import type { Metadata } from "next";
import SkillsPageClient from "@/components/SkillsPageClient";

export const metadata: Metadata = {
  title: "Technical Skills & Architecture Matrix — Saksham Galyan",
  description:
    "Explore the technical stack of Saksham Galyan: Node.js, NestJS, React, Next.js, TypeScript, PostgreSQL, MongoDB, Docker, AWS, Three.js, PyTorch, Flutter, and System Design.",
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: "Technical Skills & Architecture Matrix — Saksham Galyan",
    description:
      "Comprehensive breakdown of frontend, backend, databases, cloud, and AI/ML capabilities.",
    url: "/skills",
    type: "website",
  },
};

export default function SkillsPage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <h1>Technical Skills of Saksham Galyan — Full-Stack & Backend Engineer</h1>
        <p>
          Expertise across Node.js, NestJS, Express, Next.js, React, TypeScript, PostgreSQL, MongoDB, Docker, AWS, PyTorch, OpenCV, Three.js, Flutter, and System Design.
        </p>
      </div>
      <SkillsPageClient />
    </>
  );
}
