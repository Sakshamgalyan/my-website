import type { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Saksham Galyan — Full-Stack & Backend Engineer",
  description:
    "Learn more about Saksham Galyan, an SDE-1 Full-Stack Engineer with expertise in Node.js, NestJS, React, Next.js, PostgreSQL, AWS, and AI/ML.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Saksham Galyan — Full-Stack & Backend Engineer",
    description:
      "Background, engineering philosophy, degree in Robotics & AI from J.C. Bose UST YMCA, and career summary of Saksham Galyan.",
    url: "/about",
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <h1>About Saksham Galyan — Full-Stack Software Development Engineer</h1>
        <p>
          Biography, technical experience, degree in Robotics and Artificial Intelligence from J.C. Bose University of Science and Technology, YMCA, and engineering ethos.
        </p>
      </div>
      <AboutPageClient />
    </>
  );
}
