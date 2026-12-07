"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { MagneticButton } from "./MagneticButton";
import { EngineeringWorkbench } from "./EngineeringWorkbench";

export function Hero() {
  const { profile, proofMetrics } = PORTFOLIO_DATA;
  const [istTime, setIstTime] = useState<string>("");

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
      className="relative overflow-hidden border-b border-zinc-200/80 bg-drafting-grid py-16 sm:py-24 dark:border-[#262932]"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typography & Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            {/* Live Local Telemetry Pill */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-[11px] text-zinc-600 shadow-2xs dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF]">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span>Pune / Nagpur, IST</span>
              <span className="text-zinc-300 dark:text-[#262932]">•</span>
              <span className="font-semibold text-zinc-900 dark:text-[#F3F4F6]">
                {istTime || "--:--:--"}
              </span>
            </div>

            {/* Eyebrow */}
            <p className="font-mono text-xs font-medium tracking-wide text-amber-600 dark:text-[#F59E0B]">
              {profile.eyebrow}
            </p>

            {/* Editorial Headline + Italic Serif Accent */}
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl dark:text-[#F3F4F6]">
              {profile.headline}
            </h1>
            <p className="mt-2 font-serif text-2xl italic leading-snug text-zinc-700 sm:text-3xl dark:text-zinc-300">
              {profile.serifAccent}
            </p>

            {/* Grounded 2-line human summary */}
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#9CA3AF]">
              {profile.subheadline}
            </p>

            {/* Primary Magnetic Actions + Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-[#F59E0B] dark:text-[#0C0D0F] dark:hover:bg-amber-400"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-[#262932] dark:bg-[#131519] dark:text-[#F3F4F6] dark:hover:border-amber-500/40 dark:hover:bg-[#1A1D23]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-4 w-4 text-amber-600 dark:text-[#F59E0B]" />
                </a>
              </MagneticButton>

              <div className="flex items-center gap-1.5 sm:ml-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-amber-500/40 hover:text-zinc-900 dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F59E0B]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-amber-500/40 hover:text-zinc-900 dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F59E0B]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send Email"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-amber-500/40 hover:text-zinc-900 dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F59E0B]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                  aria-label="Call Phone"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF] dark:hover:border-[#10B981]/50 dark:hover:text-[#10B981]"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] text-zinc-500 dark:text-[#9CA3AF]">
              Press <kbd className="rounded border border-zinc-300 px-1 py-0.5 dark:border-[#262932]">1</kbd>–<kbd className="rounded border border-zinc-300 px-1 py-0.5 dark:border-[#262932]">5</kbd> to jump sections • <kbd className="rounded border border-zinc-300 px-1 py-0.5 dark:border-[#262932]">⌘K</kbd> for command palette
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
              className="rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-[#262932] dark:bg-[#131519] dark:hover:border-amber-500/30"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-amber-600 dark:text-[#F59E0B]">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-[#F3F4F6]">
                {metric.label}
              </div>
              <div className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-[#9CA3AF]">
                {metric.sublabel}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
