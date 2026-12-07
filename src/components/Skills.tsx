"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Skills() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 dark:border-[#262932]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-[#F59E0B]">
            Technical Matrix
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-[#F3F4F6]">
            Languages,{" "}
            <span className="font-serif font-normal italic">
              Protocols &amp; Tooling
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-[#9CA3AF]">
            The stack I reach for when building APIs, real-time media rooms, and low-CLS interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-[#262932] dark:bg-[#131519] dark:hover:border-amber-500/30"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-[#F59E0B]">
                {group.category}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 transition-colors hover:border-amber-500/40 hover:text-zinc-900 dark:border-[#262932] dark:bg-[#0C0D0F] dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/40 dark:hover:text-[#F3F4F6]"
                  >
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
