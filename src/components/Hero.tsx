"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  Phone,
  Sparkles,
  FileBadge2,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { MagneticWrapper } from "./MagneticWrapper";
import { EngineeringWorkbench } from "./EngineeringWorkbench";
import { RecruiterBriefModal } from "./RecruiterBriefModal";

const CORE_STACK_PILLS = [
  "TypeScript",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redis",
  "LiveKit WebRTC",
  "Socket.IO",
  "Docker",
  "Python",
  "Java",
];

export function Hero() {
  const { profile, proofMetrics } = PORTFOLIO_DATA;
  const [istTime, setIstTime] = useState<string>("");
  const [briefOpen, setBriefOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setIstTime(formatted);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 py-16 sm:py-24 dark:border-[#262932]"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typography, Core Stack & Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            {/* Live Local Telemetry Pill + Recruiter Brief Trigger */}
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/80 px-3 py-1.5 font-mono text-[11px] text-slate-700 shadow-2xs backdrop-blur-md dark:border-[#262932] dark:bg-[#131519]/90 dark:text-[#9CA3AF]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                </span>
                <span>Pune / Nagpur, IST</span>
                <span className="text-slate-300 dark:text-[#262932]">•</span>
                <span className="font-semibold text-slate-900 dark:text-[#F3F4F6]">
                  {istTime || "--:--:--"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setBriefOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-amber-800 transition-colors hover:border-amber-500/60 hover:bg-amber-500/15 dark:text-[#F59E0B]"
              >
                <FileBadge2 className="h-3.5 w-3.5" />
                <span>Recruiter Brief</span>
              </button>
            </div>

            {/* Eyebrow */}
            <p className="font-mono text-xs font-semibold tracking-wide text-amber-700 dark:text-[#F59E0B]">
              {profile.eyebrow}
            </p>

            {/* Editorial Headline + Italic Serif Accent */}
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] dark:text-[#F3F4F6]">
              {profile.headline}
            </h1>
            <p className="mt-2 font-serif text-2xl italic leading-snug text-slate-700 sm:text-3xl dark:text-zinc-300">
              {profile.serifAccent}
            </p>

            {/* Grounded 2-line human summary */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#9CA3AF]">
              {profile.subheadline}
            </p>

            {/* Immediately Visible Core Stack Strip */}
            <div className="mt-6">
              <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-[#9CA3AF]">
                <Sparkles className="h-3 w-3 text-amber-600 dark:text-[#F59E0B]" />
                <span>Core Engineering Stack</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CORE_STACK_PILLS.map((tech) => (
                  <a
                    key={tech}
                    href="#skills"
                    className="rounded-md border border-slate-200/90 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-800 transition-colors hover:border-amber-500/50 hover:text-amber-700 dark:border-[#262932] dark:bg-[#131519]/90 dark:text-zinc-200 dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F59E0B]"
                  >
                    {tech}
                  </a>
                ))}
              </div>
            </div>

            {/* Primary Magnetic Actions + Social Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 dark:bg-[#F59E0B] dark:text-[#0C0D0F] dark:hover:bg-amber-400"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-2xs backdrop-blur-md transition-colors hover:border-slate-300 hover:bg-white dark:border-[#262932] dark:bg-[#131519]/90 dark:text-[#F3F4F6] dark:hover:border-amber-500/40 dark:hover:bg-[#1A1D23]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-4 w-4 text-amber-600 dark:text-[#F59E0B]" />
                </a>
              </MagneticWrapper>

              <div className="flex items-center gap-1.5 sm:ml-1">
                <MagneticWrapper maxOffset={4}>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/80 text-slate-700 transition-colors hover:border-amber-500/40 hover:text-slate-900 dark:border-[#262932] dark:bg-[#131519]/90 dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F59E0B]"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                </MagneticWrapper>
                <MagneticWrapper maxOffset={4}>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/80 text-slate-700 transition-colors hover:border-amber-500/40 hover:text-slate-900 dark:border-[#262932] dark:bg-[#131519]/90 dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F59E0B]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                </MagneticWrapper>
                <MagneticWrapper maxOffset={4}>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Send Email"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/80 text-slate-700 transition-colors hover:border-amber-500/40 hover:text-slate-900 dark:border-[#262932] dark:bg-[#131519]/90 dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F59E0B]"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </MagneticWrapper>
                <MagneticWrapper maxOffset={4}>
                  <a
                    href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                    aria-label="Call Phone"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/80 text-slate-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:border-[#262932] dark:bg-[#131519]/90 dark:text-[#9CA3AF] dark:hover:border-[#10B981]/50 dark:hover:text-[#10B981]"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </MagneticWrapper>
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] text-slate-500 dark:text-[#9CA3AF]">
              <kbd className="rounded border border-slate-300 px-1 py-0.5 dark:border-[#262932]">
                1
              </kbd>
              –
              <kbd className="rounded border border-slate-300 px-1 py-0.5 dark:border-[#262932]">
                5
              </kbd>{" "}
              sections •{" "}
              <kbd className="rounded border border-slate-300 px-1 py-0.5 dark:border-[#262932]">
                T
              </kbd>{" "}
              theme •{" "}
              <kbd className="rounded border border-slate-300 px-1 py-0.5 dark:border-[#262932]">
                R
              </kbd>{" "}
              resume •{" "}
              <kbd className="rounded border border-slate-300 px-1 py-0.5 dark:border-[#262932]">
                ⌘K
              </kbd>{" "}
              palette
            </p>
          </motion.div>

          {/* Right Column: Interactive Live System Playground */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <EngineeringWorkbench />
          </motion.div>
        </div>

        {/* Proof Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {proofMetrics.map((metric) => (
            <div
              key={metric.label}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/80 p-5 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-[#262932] dark:bg-[#131519]/90 dark:hover:border-amber-500/40"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="font-mono text-2xl font-bold tracking-tight text-amber-600 dark:text-[#F59E0B]">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-[#F3F4F6]">
                {metric.label}
              </div>
              <div className="mt-0.5 font-mono text-xs text-slate-600 dark:text-[#9CA3AF]">
                {metric.sublabel}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <RecruiterBriefModal
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
      />
    </section>
  );
}
