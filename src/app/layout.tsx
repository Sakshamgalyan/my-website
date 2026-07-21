import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/sakshamgalyan"),
  title: "Saksham Galyan — SDE-1 Full-Stack & Backend Engineer Available for Hire",
  description:
    "SDE-1 Full-Stack & Backend Engineer available for hire in India (Remote / On-site). Production experience building IBAN payment backends, real-time pipelines, RBAC microservices, and AI/ML integrations. Expert in Node.js, NestJS, Next.js, TypeScript, PostgreSQL, PyTorch, Docker, and AWS. Open for full-time backend and full-stack opportunities.",
  applicationName: "Saksham Galyan Portfolio",
  authors: [{ name: "Saksham Galyan", url: "https://github.com/sakshamgalyan" }],
  creator: "Saksham Galyan",
  publisher: "Saksham Galyan",
  keywords: [
    "Saksham Galyan",
    "Saksham",
    "Saksham Portfolio",
    "Saksham Developer",
    "Saksham Backend Engineer",
    "Saksham Full Stack Engineer",
    "Saksham Galyan Github",
    "Saksham Galyan Linkedin",
    "SDE-1 Available for Hire",
    "Backend Engineer Available",
    "Software Engineer India",
    "Software Engineer Faridabad",
    "Software Engineer Gurgaon",
    "Software Engineer Jaipur",
    "Node.js Developer for Hire",
    "NestJS Expert",
    "TypeScript Full Stack Engineer",
    "Three.js Developer",
    "WebGL Specialist",
    "Real-Time Streaming Systems Developer",
    "Fraud Detection ML Engineer",
    "Escorts Kubota AI Intern",
    "Paysecure Engineer",
    "Metalixia Developer",
    "Distributed Systems Engineer",
    "System Design Expert",
    "Freelance Backend Engineer",
    "Contract Software Engineer India",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://github.com/sakshamgalyan",
  },
  openGraph: {
    type: "profile",
    url: "https://github.com/sakshamgalyan",
    title: "Saksham Galyan - SDE-1 Full-Stack & Backend Engineer Available for Hire",
    description:
      "Available for hire as SDE-1 Full-Stack or Backend Engineer in India (Remote / On-site). Production experience in IBAN payment backends, real-time pipelines, and AI/ML integrations.",
    siteName: "Saksham Galyan Portfolio",
    locale: "en_IN",
    images: [
      {
        url: "https://github.com/sakshamgalyan.png",
        width: 1200,
        height: 630,
        alt: "Saksham Galyan — SDE-1 Full-Stack & Backend Engineer",
      },
    ],
    firstName: "Saksham",
    lastName: "Galyan",
    username: "sakshamgalyan",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sakshamgalyan",
    creator: "@sakshamgalyan",
    title: "Saksham Galyan - SDE-1 Full-Stack & Backend Engineer Available for Hire",
    description:
      "SDE-1 Full-Stack Engineer building scalable backends, real-time pipelines, and AI/ML fraud detection systems. Open for opportunities.",
    images: ["https://github.com/sakshamgalyan.png"],
  },
  other: {
    "meta:title":
      "Saksham Galyan - SDE-1 Full-Stack & Backend Engineer Available for Hire | NestJS & Node.js Specialist",
    "geo.region": "IN-HR",
    "geo.placename": "Faridabad",
    "geo.position": "28.4089;77.3178",
    ICBM: "28.4089, 77.3178",
    "profile:first_name": "Saksham",
    "profile:last_name": "Galyan",
    "profile:username": "sakshamgalyan",
  },
};

const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://github.com/sakshamgalyan#person",
  name: "Saksham Galyan",
  givenName: "Saksham",
  familyName: "Galyan",
  alternateName: ["Saksham", "Saksham Galyan Developer", "Saksham Engineer"],
  jobTitle: "SDE-1 Full-Stack & Backend Engineer",
  description:
    "Backend-focused software development engineer building scalable APIs, real-time systems, IBAN payment backends, and cloud infrastructure.",
  url: "https://github.com/sakshamgalyan",
  image: "https://github.com/sakshamgalyan.png",
  email: "mailto:saksham4503@gmail.com",
  telephone: "+91-8053800541",
  sameAs: [
    "https://github.com/sakshamgalyan",
    "https://www.linkedin.com/in/sakshamgalyan",
  ],
  worksFor: [
    {
      "@type": "Organization",
      name: "Paysecure",
      role: "SDE-1 Full-Stack Engineer",
    },
    {
      "@type": "Organization",
      name: "Metalixia",
      role: "Freelance Full-Stack Developer",
    },
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "J.C. Bose University of Science and Technology, YMCA",
    sameAs: "https://jcboseust.ac.in/",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Faridabad",
    addressRegion: "Haryana",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Software Engineering",
    "Backend Engineering",
    "Full-Stack Development",
    "Node.js",
    "NestJS",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "AWS",
    "PyTorch",
    "OpenCV",
    "Three.js",
    "WebGL",
    "System Design",
    "REST APIs",
  ],
};

const jsonLdProfilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@id": "https://github.com/sakshamgalyan#person",
  },
  name: "Saksham Galyan Portfolio",
  url: "https://github.com/sakshamgalyan",
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Saksham Galyan Portfolio",
  url: "https://github.com/sakshamgalyan",
  author: {
    "@id": "https://github.com/sakshamgalyan#person",
  },
};

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Backend & Full-Stack Development Services",
  provider: {
    "@id": "https://github.com/sakshamgalyan#person",
  },
  serviceType: "Software Engineering & System Architecture",
  description:
    "Production-grade backend development, REST API design, microservices, real-time streaming, and cloud infrastructure deployment.",
};

const jsonLdFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Saksham Galyan available for full-time or contract backend roles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Saksham Galyan is currently available for full-time, contract, and freelance Backend and Full-Stack Engineering roles (Remote / On-site).",
      },
    },
    {
      "@type": "Question",
      name: "What technologies does Saksham Galyan specialize in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Saksham specializes in Node.js, NestJS, Express, Next.js, React, TypeScript, PostgreSQL, MongoDB, Docker, AWS (EC2, S3, RDS), PyTorch, and OpenCV.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact Saksham Galyan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can contact Saksham via email at saksham4503@gmail.com, telephone at +91-8053800541, or through LinkedIn at https://www.linkedin.com/in/sakshamgalyan.",
      },
    },
  ],
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://github.com/sakshamgalyan",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Saksham Galyan",
      item: "https://github.com/sakshamgalyan#about",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Projects",
      item: "https://github.com/sakshamgalyan#projects",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProfilePage) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFAQ) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <Toaster richColors position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
