"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Copy, Check, FileText, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface RecruiterBriefModalProps {
  open: boolean;
  onClose: () => void;
}

export function RecruiterBriefModal({
  open,
  onClose,
}: RecruiterBriefModalProps) {
  const { profile, education } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const atsSummaryText = [
    `Dnyajush Gabhane — Backend & Full-Stack Software Engineer (B.Tech CS, VIT Pune '26 | CGPA: 8.67)`,
    `Availability: Immediate Joiner • SDE-1 / Backend / Full-Stack Roles`,
    `Experience: Backend Developer Intern @ Kelcalix Technologies Pvt. Ltd. (Feb 2026 – Apr 2026) — Node.js, Express, MongoDB Atlas, Redis, Docker, Socket.IO, HttpOnly JWT & RBAC.`,
    `Key Projects:`,
    `• Mundle Paints (mundlepaints.in): Decoupled Next.js + Express + Socket.IO platform, WebOTP auth, 0.00 CLS, -30% main-thread JS parsing.`,
    `• RaagVidya: LiveKit SFU WebRTC + Socket.IO classroom (<200ms multi-peer latency), Redis & Docker CI/CD.`,
    `• CraftConnect: Full-stack artisan marketplace with Buyer/Artisan RBAC and indexed MongoDB search.`,
    `• DeepFake Detection: Vision Transformer (ViT) achieving 99.27% accuracy across 1,90,000+ frames (<500ms/frame).`,
    `Credentials: 3 Peer-Reviewed Papers (IEEE Xplore & Scopus) • 200+ LeetCode DSA • SIH Pre-finalist.`,
    `Contact: ${profile.email} | ${profile.phone} | ${profile.linkedin} | ${profile.github}`,
  ].join("\n");

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(atsSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recruiter-brief-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xl sm:p-7 dark:border-[#262932] dark:bg-[#131519]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-[#262932]">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-[#F59E0B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>60-Second Recruiter Snapshot</span>
                </div>
                <h3
                  id="recruiter-brief-title"
                  className="mt-1.5 text-xl font-bold text-slate-900 dark:text-[#F3F4F6]"
                >
                  {profile.name}
                </h3>
                <p className="font-mono text-xs text-slate-600 dark:text-[#9CA3AF]">
                  {education.institution} • {education.cgpa} CGPA (&apos;26)
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close recruiter snapshot"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-[#262932] dark:text-[#9CA3AF] dark:hover:bg-[#1A1D23] dark:hover:text-[#F3F4F6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#10B981]">
                  Target Roles &amp; Experience
                </div>
                <p className="mt-1">
                  <strong>SDE-1 / Backend / Full-Stack</strong> (Immediate Joiner). Ex-Backend Intern at{" "}
                  <strong>Kelcalix Technologies</strong> (Node.js, Express, MongoDB Atlas, Redis, Docker, Socket.IO).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 font-mono">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#262932] dark:bg-[#0C0D0F]">
                  <div className="text-[10px] text-slate-500 dark:text-[#9CA3AF]">
                    Production Web
                  </div>
                  <div className="mt-0.5 font-bold text-slate-900 dark:text-[#F3F4F6]">
                    0.00 CLS • -30% JS
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#262932] dark:bg-[#0C0D0F]">
                  <div className="text-[10px] text-slate-500 dark:text-[#9CA3AF]">
                    WebRTC / AI
                  </div>
                  <div className="mt-0.5 font-bold text-slate-900 dark:text-[#F3F4F6]">
                    &lt;200ms SFU • 99.27% ViT
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-[#F59E0B]">
                  Research &amp; DSA
                </div>
                <p className="mt-1">
                  3 peer-reviewed papers (<strong>IEEE Xplore</strong> &amp; <strong>Scopus</strong>) •{" "}
                  <strong>200+ LeetCode</strong> problems • SIH Pre-finalist.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-[#262932]">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-[#F59E0B] dark:text-[#0C0D0F] dark:hover:bg-amber-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied for ATS / Email!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Summary for ATS / Email</span>
                  </>
                )}
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-[#262932] dark:text-[#F3F4F6] dark:hover:bg-[#1A1D23]"
              >
                <FileText className="h-3.5 w-3.5 text-amber-600 dark:text-[#F59E0B]" />
                <span>Open PDF Resume</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
