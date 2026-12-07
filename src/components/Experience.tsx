"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-[#262932]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#F59E0B]">
            01 / Experience
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F3F4F6]">
            Where I&apos;ve{" "}
            <span className="font-serif font-normal italic">
              Shipped Production Code
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-[#9CA3AF]">
            Designing resilient APIs, indexing MongoDB Atlas queries with Redis caching, and maintaining zero-regression Docker CI/CD pipelines.
          </p>
        </div>

        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-px before:bg-zinc-200 sm:before:left-5 dark:before:bg-[#262932]">
          {experience.map((item) => (
            <motion.div
              key={`${item.company}-${item.duration}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative pl-10 sm:pl-14"
            >
              {/* Timeline Node */}
              <div className="absolute top-1.5 left-1 flex h-5 w-5 items-center justify-center rounded-full border border-amber-500/40 bg-white sm:left-2.5 dark:border-[#F59E0B]/50 dark:bg-[#0C0D0F]">
                <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-md transition-all hover:border-slate-300 sm:p-7 dark:border-[#262932] dark:bg-[#131519]/90 dark:hover:border-amber-500/35">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="flex flex-col justify-between gap-4 border-b border-zinc-100 pb-5 sm:flex-row sm:items-start dark:border-[#262932]">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-amber-600 dark:text-[#F59E0B]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>INTERNSHIP</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-zinc-900 dark:text-[#F3F4F6]">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 font-serif text-lg italic text-zinc-700 dark:text-[#9CA3AF]">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 font-mono text-xs text-zinc-500 sm:items-end dark:text-[#9CA3AF]">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 dark:border-[#262932] dark:bg-[#0C0D0F]">
                      <Calendar className="h-3.5 w-3.5 text-[#10B981]" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-5 space-y-3.5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight.title} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        <span className="font-semibold text-zinc-900 dark:text-[#F3F4F6]">
                          {highlight.title}:{" "}
                        </span>
                        {highlight.description}
                      </p>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#9CA3AF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
