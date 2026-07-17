import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Saksham — Full-Stack & Backend Engineer",
  description: "Portfolio of Saksham, SDE-1 full-stack engineer building scalable backends, real-time systems, and AI/ML integrations.",
  authors: [{ name: "Saksham" }],
  openGraph: {
    title: "Saksham — Full-Stack & Backend Engineer",
    description: "Backend-focused engineer shipping scalable APIs, real-time systems, and cloud infra.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@Lovable",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <Toaster richColors position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
