"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FileCode2, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import {
  PORTFOLIO_DATA,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectBentoPreview } from "./ProjectBentoPreviews";
import { ProjectDrawer } from "./ProjectDrawer";

export function Projects() {
  const { projectCategories, projects } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-[#262932]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#F59E0B]">
              02 / Selected Systems
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F3F4F6]">
              Projects &amp;{" "}
              <span className="font-serif font-normal italic">
                Engineering Case Studies
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-[#9CA3AF]">
              Each card includes a live interactive system preview. Open any Engineering RFC to inspect the bottleneck, architecture, and measured outcomes.
            </p>
          </div>

          {/* Filter Tabs with layoutId spring indicator */}
          <div
            className="flex flex-wrap gap-1 rounded-xl border border-zinc-200 bg-zinc-100/70 p-1 dark:border-[#262932] dark:bg-[#131519]"
            role="tablist"
            aria-label="Project category filter"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? "text-zinc-950 dark:text-[#F3F4F6]"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterTab"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-lg border border-zinc-200 bg-white shadow-2xs dark:border-[#262932] dark:bg-[#1A1D23]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const spanClass =
              activeCategory === "All"
                ? project.bentoSpan === "wide"
                  ? "lg:col-span-7"
                  : "lg:col-span-5"
                : "lg:col-span-6";

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-[#262932] dark:bg-[#131519]/90 dark:hover:border-amber-500/40 ${spanClass}`}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="space-y-4">
                  {/* Top Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-[#F59E0B]">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 dark:text-[#9CA3AF]">
                      {project.timeline}
                    </span>
                  </div>

                  {/* Title & Live Link */}
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-zinc-900 dark:text-[#F3F4F6]">
                        {project.title}
                      </h3>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="Live App ↗"
                          aria-label={`Open ${project.title} live site`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 text-slate-600 transition-colors hover:border-amber-500/50 hover:text-amber-700 dark:border-[#262932] dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/50 dark:hover:text-[#F59E0B]"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    {project.subtitle && (
                      <p className="mt-0.5 font-serif text-base italic text-zinc-600 dark:text-[#9CA3AF]">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Bespoke Interactive Mini-Preview */}
                  <ProjectBentoPreview projectId={project.id} />

                  {/* Summary */}
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-[#9CA3AF]">
                    {project.summary}
                  </p>

                  {/* Engineering Points */}
                  <ul className="space-y-2">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer: Tags + RFC Drawer Trigger */}
                <div className="mt-6 border-t border-zinc-100 pt-5 dark:border-[#262932]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#9CA3AF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      data-cursor="Inspect RFC ↗"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-slate-50 px-3.5 py-2 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-800 dark:border-[#262932] dark:bg-[#1A1D23] dark:text-[#F3F4F6] dark:hover:border-[#F59E0B]/40 dark:hover:text-[#F59E0B]"
                    >
                      <FileCode2 className="h-3.5 w-3.5" />
                      <span>Read Engineering RFC</span>
                    </button>

                    <div className="flex items-center gap-3">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-600 transition-colors hover:text-amber-600 dark:text-[#9CA3AF] dark:hover:text-[#F59E0B]"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="Live App ↗"
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-600 transition-colors hover:text-amber-700 dark:text-[#9CA3AF] dark:hover:text-[#F59E0B]"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
