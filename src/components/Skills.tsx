"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  Container,
  Cpu,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Languages: <Code2 className="h-4 w-4 text-amber-600 dark:text-[#F59E0B]" />,
  Frontend: <Layout className="h-4 w-4 text-amber-600 dark:text-[#F59E0B]" />,
  "Backend & Real-Time": (
    <Server className="h-4 w-4 text-emerald-600 dark:text-[#10B981]" />
  ),
  "Databases & Caching": (
    <Database className="h-4 w-4 text-emerald-600 dark:text-[#10B981]" />
  ),
  "DevOps & Tools": (
    <Container className="h-4 w-4 text-amber-600 dark:text-[#F59E0B]" />
  ),
  "Core Concepts": (
    <Cpu className="h-4 w-4 text-amber-600 dark:text-[#F59E0B]" />
  ),
};

export function Skills() {
  const { skills } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filterOptions = ["All", ...skills.map((s) => s.category)];
  const visibleSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const totalSkillsCount = skills.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-[#262932]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#F59E0B]">
              04 / Technical Matrix
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F3F4F6]">
              Skills,{" "}
              <span className="font-serif font-normal italic">
                Protocols &amp; Engineering Stack
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-[#9CA3AF]">
              {totalSkillsCount} production technologies across backend APIs, WebRTC media servers, caching, and modern TypeScript frontends.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            className="flex flex-wrap gap-1 rounded-xl border border-zinc-200 bg-zinc-100/70 p-1 dark:border-[#262932] dark:bg-[#131519]"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {filterOptions.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    isActive
                      ? "text-zinc-950 dark:text-[#F3F4F6]"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillsFilterTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-lg border border-zinc-200 bg-white shadow-2xs dark:border-[#262932] dark:bg-[#1A1D23]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((group, index) => (
            <motion.div
              key={group.category}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-[#262932] dark:bg-[#131519]/90 dark:hover:border-amber-500/40"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-3.5 dark:border-[#262932]">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-[#262932] dark:bg-[#0C0D0F]">
                    {CATEGORY_ICONS[group.category] ?? (
                      <Code2 className="h-4 w-4 text-[#F59E0B]" />
                    )}
                  </div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-[#F3F4F6]">
                    {group.category}
                  </h3>
                </div>
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-600 dark:bg-[#1A1D23] dark:text-[#9CA3AF]">
                  {group.items.length}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-800 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-zinc-200 dark:hover:border-[#F59E0B]/50 dark:hover:bg-[#F59E0B]/10 dark:hover:text-[#F59E0B]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500/70 dark:bg-[#F59E0B]" />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
