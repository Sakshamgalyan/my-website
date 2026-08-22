import type { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Saksham Galyan — Hire SDE-1 Full-Stack Engineer",
  description:
    "Get in touch with Saksham Galyan for backend, full-stack, and software engineering opportunities (Remote / On-site). Direct email, phone, and contact form.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Hire Saksham Galyan",
    description:
      "Get in touch with Saksham Galyan for backend, full-stack, and software engineering roles.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <h1>Contact Saksham Galyan — Software Development Engineer</h1>
        <p>
          Send a message or reach out to Saksham Galyan for full-time engineering roles in India (Remote or On-site) or contract work.
        </p>
      </div>
      <ContactPageClient />
    </>
  );
}
