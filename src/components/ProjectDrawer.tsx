"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  CheckCircle2,
  GitCompareArrows,
  Code2,
  Copy,
  Check,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const [selectedSnippet, setSelectedSnippet] = useState<{
    projectId: string;
    idx: number;
  }>({ projectId: "", idx: 0 });
  const [copiedCode, setCopiedCode] = useState(false);

  const activeSnippetIdx =
    project && selectedSnippet.projectId === project.id
      ? selectedSnippet.idx
      : 0;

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

  const currentSnippet = project?.rfc.codeSnippets[activeSnippetIdx];

  const handleCopyCode = async () => {
    if (!currentSnippet) return;
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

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
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
          />

          {/* Slide-over RFC Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-[#262932] dark:bg-[#131519]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-[#262932]">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-semibold text-amber-800 dark:text-[#F59E0B]">
                    ENGINEERING RFC
                  </span>
                  <span className="text-slate-500 dark:text-[#9CA3AF]">
                    {project.timeline}
                  </span>
                </div>
                <h3
                  id="drawer-project-title"
                  className="mt-2.5 text-2xl font-bold text-slate-900 dark:text-[#F3F4F6]"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-0.5 font-serif text-lg italic text-slate-600 dark:text-[#9CA3AF]">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close RFC drawer"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-[#262932] dark:text-[#9CA3AF] dark:hover:bg-[#1A1D23] dark:hover:text-[#F3F4F6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* RFC Sections */}
            <div className="mt-6 flex-1 space-y-6">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-[#F59E0B]">
                  01. The Bottleneck
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                  {project.rfc.bottleneck}
                </p>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-[#F59E0B]">
                  02. System Architecture
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                  {project.rfc.architecture}
                </p>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-[#F59E0B]">
                  03. Security &amp; Performance Decisions
                </div>
                <ul className="mt-2.5 space-y-2.5">
                  {project.rfc.securityAndPerf.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#262932] dark:bg-[#0C0D0F]">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#10B981]">
                  04. Measured Outcome
                </div>
                <ul className="mt-3 space-y-2">
                  {project.rfc.outcome.map((metric) => (
                    <li
                      key={metric}
                      className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-[#F3F4F6]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 05. Engineering Trade-Offs */}
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-[#F59E0B]">
                  <GitCompareArrows className="h-3.5 w-3.5" />
                  <span>05. Engineering Trade-Offs (Why X over Y)</span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.rfc.tradeOffs.map((tradeOff) => (
                    <div
                      key={tradeOff.decision}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-[#9CA3AF]">
                        {tradeOff.decision}
                      </div>
                      <div className="mt-1 text-xs font-bold text-emerald-700 dark:text-[#10B981]">
                        ✓ {tradeOff.chosen}
                      </div>
                      <div className="font-mono text-[11px] text-slate-400 line-through dark:text-zinc-500">
                        {tradeOff.alternative}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
                        {tradeOff.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 06. Code & Middleware Inspection */}
              {currentSnippet && (
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-[#F59E0B]">
                      <Code2 className="h-3.5 w-3.5" />
                      <span>06. Code &amp; Middleware Inspection</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[10px] font-medium text-slate-700 transition-colors hover:border-slate-300 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#9CA3AF]"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3 w-3 text-[#10B981]" />
                          <span className="text-[#10B981]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Snippet Tabs */}
                  <div className="mt-2.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-[#262932]">
                    <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-3 py-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.rfc.codeSnippets.map((snip, idx) => (
                          <button
                            key={snip.label}
                            type="button"
                            onClick={() => {
                              setSelectedSnippet({
                                projectId: project.id,
                                idx,
                              });
                              setCopiedCode(false);
                            }}
                            className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                              activeSnippetIdx === idx
                                ? "bg-zinc-800 font-semibold text-[#F59E0B]"
                                : "text-zinc-400 hover:text-zinc-200"
                            }`}
                          >
                            {snip.label}
                          </button>
                        ))}
                      </div>
                      <span className="font-mono text-[10px] uppercase text-zinc-500">
                        {currentSnippet.language}
                      </span>
                    </div>

                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
                      <code>
                        {currentSnippet.code.split("\n").map((line, i) => (
                          <span key={i} className="block">
                            <span className="mr-4 inline-block w-5 select-none text-right text-zinc-600">
                              {i + 1}
                            </span>
                            <span>{line}</span>
                          </span>
                        ))}
                      </code>
                    </pre>
                  </div>
                </div>
              )}

              {/* Stack Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#9CA3AF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-[#262932]">
              <span className="font-mono text-[11px] text-slate-500 dark:text-[#9CA3AF]">
                Press{" "}
                <kbd className="rounded border border-slate-300 px-1 dark:border-[#262932]">
                  Esc
                </kbd>{" "}
                to close
              </span>
              <div className="flex items-center gap-2.5">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-[#262932] dark:text-[#F3F4F6] dark:hover:bg-[#1A1D23]"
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-[#F59E0B] dark:text-[#0C0D0F] dark:hover:bg-amber-400"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-[#262932] dark:text-[#F3F4F6] dark:hover:bg-[#1A1D23]"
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
