"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ToastState {
  type: "success" | "error";
  message: string;
}

export function Contact() {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = (nextToast: ToastState) => {
    setToast(nextToast);
    setTimeout(() => {
      setToast((current) =>
        current?.message === nextToast.message ? null : current
      );
    }, 5000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError(null);
    setSubmitted(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setError("Please enter a message of at least 10 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        const errMsg =
          data.error || "Unable to send message. Please try again.";
        setError(errMsg);
        showToast({ type: "error", message: errMsg });
        return;
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      showToast({
        type: "success",
        message: data.message || "Message sent! Delivered to inbox.",
      });
    } catch {
      const networkErr =
        "Network error while sending message. Please try again.";
      setError(networkErr);
      showToast({ type: "error", message: networkErr });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#F59E0B]">
            05 / Get in Touch
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F3F4F6]">
            Direct Line &amp;{" "}
            <span className="font-serif font-normal italic">
              Inbox Dispatch
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-[#9CA3AF]">
            Open to SDE-1, Backend, and Full-Stack roles. Messages sent here land directly in my Gmail inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="space-y-3 lg:col-span-5"
          >
            {/* Email Card with 1-click Copy */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-[#262932] dark:bg-[#131519]">
              <a
                href={`mailto:${profile.email}`}
                className="flex min-w-0 items-center gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-[#F59E0B]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Email
                  </div>
                  <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {profile.email}
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Copied
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <a
              href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111113] dark:hover:border-zinc-700"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-[#10B981]">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Phone
                </div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {profile.phone}
                </div>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111113] dark:hover:border-zinc-700"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <LinkedinIcon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  LinkedIn
                </div>
                <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  in/dnyajush-gabhane-653632290
                </div>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111113] dark:hover:border-zinc-700"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <GithubIcon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  GitHub
                </div>
                <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  github.com/dnyajushgabhane
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#111113]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Location
                </div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {profile.location}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-md sm:p-7 lg:col-span-7 dark:border-[#262932] dark:bg-[#131519]/90"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot field for spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Recruiter / Engineer Name"
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-colors focus:border-amber-500 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#F3F4F6] dark:placeholder-zinc-600 dark:focus:border-[#F59E0B]"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-colors focus:border-amber-500 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#F3F4F6] dark:placeholder-zinc-600 dark:focus:border-[#F59E0B]"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Share role details, project requirements, or a quick hello..."
                  className="w-full resize-y rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-colors focus:border-amber-500 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#F3F4F6] dark:placeholder-zinc-600 dark:focus:border-[#F59E0B]"
                  required
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:text-red-400"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                >
                  <Check className="h-4 w-4 shrink-0" />
                  <span>
                    Message sent successfully! I&apos;ll reply to your email soon.
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                  Typically responds within 24h
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#F59E0B] dark:text-[#0C0D0F] dark:hover:bg-amber-400"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className={`fixed right-4 bottom-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-xl sm:right-6 ${
              toast.type === "success"
                ? "border-emerald-500/40 bg-zinc-950/90 text-emerald-300"
                : "border-red-500/40 bg-zinc-950/90 text-red-300"
            }`}
          >
            {toast.type === "success" ? (
              <Check className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            )}
            <span className="leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="ml-1 rounded-md p-0.5 text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
