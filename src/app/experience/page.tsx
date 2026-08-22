import type { Metadata } from "next";
import ExperiencePageClient from "@/components/ExperiencePageClient";

export const metadata: Metadata = {
  title: "Work Experience & Career Timeline — Saksham Galyan",
  description:
    "Explore the professional experience of Saksham Galyan: SDE-1 Full-Stack Engineer at Paysecure, Freelance Full-Stack Developer at Metalixia, and AI/ML Engineering Intern at Escorts Kubota Ltd.",
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: "Work Experience & Career Timeline — Saksham Galyan",
    description:
      "Career history, technical achievements, cost savings, and production systems shipped by Saksham Galyan.",
    url: "/experience",
    type: "website",
  },
};

export default function ExperiencePage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <h1>Work Experience of Saksham Galyan — SDE-1 Full-Stack Engineer</h1>
        <p>
          Detailed career history covering production backend systems at Paysecure (IBAN payments, Component systems), Metalixia (RBAC ERP dashboard, Flutter mobile app), and Escorts Kubota Ltd (AI/ML defect inspection).
        </p>
      </div>
      <ExperiencePageClient />
    </>
  );
}
