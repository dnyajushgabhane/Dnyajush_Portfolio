"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/70 backdrop-blur-xs"
          />

          {/* Slide-over RFC Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-[#262932] dark:bg-[#131519]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-[#262932]">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-semibold text-amber-700 dark:text-[#F59E0B]">
                    ENGINEERING RFC
                  </span>
                  <span className="text-zinc-500 dark:text-[#9CA3AF]">
                    {project.timeline}
                  </span>
                </div>
                <h3
                  id="drawer-project-title"
                  className="mt-2.5 text-2xl font-bold text-zinc-900 dark:text-[#F3F4F6]"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-0.5 font-serif text-lg italic text-zinc-600 dark:text-[#9CA3AF]">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close RFC drawer"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-[#262932] dark:text-[#9CA3AF] dark:hover:bg-[#1A1D23] dark:hover:text-[#F3F4F6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* RFC Sections */}
            <div className="mt-6 flex-1 space-y-6">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#F59E0B]">
                  01. The Bottleneck
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.rfc.bottleneck}
                </p>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#F59E0B]">
                  02. System Architecture
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.rfc.architecture}
                </p>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#F59E0B]">
                  03. Security &amp; Performance Decisions
                </div>
                <ul className="mt-2.5 space-y-2.5">
                  {project.rfc.securityAndPerf.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-[#262932] dark:bg-[#0C0D0F]">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#10B981]">
                  04. Measured Outcome
                </div>
                <ul className="mt-3 space-y-2">
                  {project.rfc.outcome.map((metric) => (
                    <li
                      key={metric}
                      className="flex items-center gap-2 text-sm font-medium text-zinc-800 dark:text-[#F3F4F6]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#9CA3AF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 dark:border-[#262932]">
              <span className="font-mono text-[11px] text-zinc-500 dark:text-[#9CA3AF]">
                Press <kbd className="rounded border border-zinc-300 px-1 dark:border-[#262932]">Esc</kbd> to close
              </span>
              <div className="flex items-center gap-2.5">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-[#262932] dark:text-[#F3F4F6] dark:hover:bg-[#1A1D23]"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>Source</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-[#F59E0B] dark:text-[#0C0D0F] dark:hover:bg-amber-400"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-zinc-300 px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-[#262932] dark:text-[#F3F4F6] dark:hover:bg-[#1A1D23]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
