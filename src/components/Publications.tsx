"use client";

import { motion } from "framer-motion";
import { BookOpen, Trophy, GraduationCap, Award, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Publications() {
  const { publications, achievements, education } = PORTFOLIO_DATA;

  return (
    <section
      id="research"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-[#262932]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#F59E0B]">
            03 / Research &amp; Credentials
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F3F4F6]">
            Published Work,{" "}
            <span className="font-serif font-normal italic">
              DSA &amp; Academic Foundation
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-[#9CA3AF]">
            Peer-reviewed papers in IEEE Xplore and Scopus, algorithmic problem-solving, and B.Tech Computer Engineering at VIT Pune.
          </p>
        </div>

        {/* Publications Grid */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#9CA3AF]">
            <BookOpen className="h-4 w-4 text-amber-600 dark:text-[#F59E0B]" />
            <span>Peer-Reviewed Publications</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {publications.map((pub, index) => (
              <motion.div
                key={pub.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/80 p-5 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-[#262932] dark:bg-[#131519]/90 dark:hover:border-amber-500/40"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div>
                  <span className="inline-block rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-[#F59E0B]">
                    {pub.badge}
                  </span>
                  <h3 className="mt-3 text-base font-bold leading-snug text-zinc-900 dark:text-[#F3F4F6]">
                    {pub.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-[#9CA3AF]">
                    {pub.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] text-zinc-500 dark:border-[#262932] dark:text-[#9CA3AF]">
                  <span>{pub.venue}</span>
                  {pub.url && (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-amber-600 hover:underline dark:text-[#F59E0B]"
                    >
                      <span>Paper</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements + Education Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-md lg:col-span-5 dark:border-[#262932] dark:bg-[#131519]/90"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#9CA3AF]">
                <Trophy className="h-4 w-4 text-[#10B981]" />
                <span>Achievements &amp; DSA</span>
              </div>

              <div className="mt-5 space-y-4">
                {achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-xl border border-zinc-100 bg-zinc-50 p-4 dark:border-[#262932] dark:bg-[#0C0D0F]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-zinc-900 dark:text-[#F3F4F6]">
                        {ach.title}
                      </span>
                      <span className="shrink-0 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#10B981]">
                        {ach.metric}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-[#9CA3AF]">
                      {ach.description}
                    </p>
                    {ach.url && (
                      <a
                        href={ach.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-amber-600 hover:underline dark:text-[#F59E0B]"
                      >
                        <span>View Profile</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-md lg:col-span-7 dark:border-[#262932] dark:bg-[#131519]/90"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#9CA3AF]">
              <GraduationCap className="h-4 w-4 text-amber-600 dark:text-[#F59E0B]" />
              <span>Education</span>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-3 border-b border-zinc-100 pb-4 sm:flex-row sm:items-start dark:border-[#262932]">
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-[#F3F4F6]">
                  {education.institution}
                </h3>
                <p className="mt-0.5 font-serif text-base italic text-zinc-700 dark:text-[#9CA3AF]">
                  {education.degree}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-[#9CA3AF]">
                  {education.duration} • {education.location}
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-bold text-emerald-700 dark:text-[#10B981]">
                <Award className="h-3.5 w-3.5" />
                <span>CGPA: {education.cgpa}</span>
              </div>
            </div>

            <div className="mt-4">
              <div className="font-mono text-xs font-medium text-zinc-500 dark:text-[#9CA3AF]">
                Relevant Coursework
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#9CA3AF]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
        {/* Verified Impact & Endorsements Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="mt-8 rounded-2xl border border-slate-200/90 bg-white/80 p-5 backdrop-blur-md dark:border-[#262932] dark:bg-[#131519]/90"
        >
          <div className="mb-3.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#10B981]">
            <ShieldCheck className="h-4 w-4" />
            <span>Verified Impact &amp; Endorsements</span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="#experience"
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-amber-500/40 dark:border-[#262932] dark:bg-[#0C0D0F]"
            >
              <div className="font-mono text-[10px] font-semibold uppercase text-amber-700 dark:text-[#F59E0B]">
                Industry Experience
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-[#F3F4F6]">
                Kelcalix Technologies
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-[#9CA3AF]">
                Backend Intern • 100% CI/CD Pass
              </div>
            </a>

            <a
              href="https://ieeexplore.ieee.org/document/11566349"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-amber-500/40 dark:border-[#262932] dark:bg-[#0C0D0F]"
            >
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase text-amber-700 dark:text-[#F59E0B]">
                <span>IEEE Xplore</span>
                <ArrowUpRight className="h-3 w-3" />
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-[#F3F4F6]">
                Vakya Research Paper
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-[#9CA3AF]">
                Doc #11566349 • 2026
              </div>
            </a>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-[#262932] dark:bg-[#0C0D0F]">
              <div className="font-mono text-[10px] font-semibold uppercase text-emerald-700 dark:text-[#10B981]">
                National Hackathon
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-[#F3F4F6]">
                Smart India Hackathon
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-[#9CA3AF]">
                Pre-Final Round Participant
              </div>
            </div>

            <a
              href="https://leetcode.com/u/dnyajushgabhane/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:border-emerald-500/40 dark:border-[#262932] dark:bg-[#0C0D0F]"
            >
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase text-emerald-700 dark:text-[#10B981]">
                <span>LeetCode DSA</span>
                <ArrowUpRight className="h-3 w-3" />
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-[#F3F4F6]">
                200+ Problems Solved
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-[#9CA3AF]">
                @dnyajushgabhane
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
