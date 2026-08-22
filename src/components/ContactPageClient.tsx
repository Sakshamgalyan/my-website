"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { personalInfo } from "@/lib/portfolioData";
import { track } from "@/lib/analytics";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function ContactPageClient() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email.includes("@") || payload.message.length < 5) {
      setStatus("error");
      toast.error("Please fill in a valid name, email, and message (at least 5 characters).");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Failed");

      setStatus("success");
      try {
        track("contact_submit_success", { len: payload.message.length });
      } catch {}
      toast.success("Message sent successfully! I will reply soon.");
      form.reset();
    } catch {
      setStatus("error");
      try {
        track("contact_submit_error");
      } catch {}
      toast.error("Something went wrong. Please try again or email me directly.");
    }
  }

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
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Get In Touch</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Let's <span className="text-gradient">Work Together</span>
          </h1>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Interested in discussing a backend, full-stack, or engineering role? Send a message or reach out directly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Direct channels card */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="md:col-span-2 neu p-8 rounded-3xl space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neu-inset text-xs text-emerald-500 font-medium mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available Immediately
              </div>
              <h2 className="text-xl font-bold">Contact Details</h2>
              <p className="text-xs text-muted-foreground mt-1">Usually replies within 24 hours</p>
            </div>

            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 p-3.5 rounded-2xl hover:neu-inset transition-all"
              >
                <div className="w-8 h-8 neu-inset rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] text-muted-foreground block uppercase font-mono">Email</span>
                  <span className="font-medium truncate block">{personalInfo.email}</span>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phoneDisplay}`}
                className="flex items-center gap-3 p-3.5 rounded-2xl hover:neu-inset transition-all"
              >
                <div className="w-8 h-8 neu-inset rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground block uppercase font-mono">Phone / WhatsApp</span>
                  <span className="font-medium">{personalInfo.phone}</span>
                </div>
              </a>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl">
                <div className="w-8 h-8 neu-inset rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground block uppercase font-mono">Location</span>
                  <span className="font-medium">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border/40">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-3">
                Social Profiles
              </span>
              <div className="flex gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="neu-sm p-3 rounded-2xl hover:-translate-y-0.5 active:neu-pressed transition-all text-foreground"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5 text-primary" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="neu-sm p-3 rounded-2xl hover:-translate-y-0.5 active:neu-pressed transition-all text-foreground"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5 text-primary" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="md:col-span-3 neu p-8 md:p-10 rounded-3xl"
          >
            <h2 className="text-2xl font-bold mb-2">Send a Message</h2>
            <p className="text-xs text-muted-foreground mb-6">Fill out the form below to reach out directly.</p>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Your Name</span>
                  <input
                    name="name"
                    required
                    maxLength={100}
                    placeholder="Jane Doe"
                    className="mt-2 w-full px-4 py-3 rounded-xl neu-inset bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
                  />
                </label>

                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Email Address</span>
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    placeholder="jane@company.com"
                    className="mt-2 w-full px-4 py-3 rounded-xl neu-inset bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Message</span>
                <textarea
                  name="message"
                  required
                  minLength={5}
                  maxLength={2000}
                  rows={5}
                  placeholder="Tell me about the role, project, or timeline…"
                  className="mt-2 w-full px-4 py-3 rounded-xl neu-inset bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground resize-none focus:ring-2 focus:ring-primary/40"
                />
              </label>

              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="neu-sm px-6 py-3 rounded-2xl text-sm font-semibold text-gradient hover:-translate-y-0.5 active:neu-pressed transition-all flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-primary" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-primary" /> Send Message
                    </>
                  )}
                </button>

                {status === "success" && (
                  <span className="text-emerald-500 text-xs font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Message Delivered!
                  </span>
                )}
                {status === "error" && (
                  <span className="text-destructive text-xs font-semibold">
                    Please check inputs & retry.
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
