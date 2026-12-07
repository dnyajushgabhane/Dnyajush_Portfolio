"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X, Sun, Moon, FileText, Command } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { CommandPalette } from "./CommandPalette";
import { BrandLogo } from "./BrandLogo";
import { MagneticWrapper } from "./MagneticWrapper";

export function Navbar() {
  const { profile, navLinks } = PORTFOLIO_DATA;
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(
    navLinks[0]?.href ?? "#about"
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [statusHovered, setStatusHovered] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isScrolled = latest > 24;
    setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
  });

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const isCurrentlyDark = root.classList.contains("dark");
    if (isCurrentlyDark) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  }, []);

  // Global Cmd+K / Ctrl+K + 1-5 section jump keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      // Ignore 1-5 shortcuts when typing in inputs or when modifiers are pressed
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (isEditable || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) {
        return;
      }

      if (["1", "2", "3", "4", "5"].includes(e.key)) {
        const matched = PORTFOLIO_DATA.navLinks.find(
          (l) => l.shortcut === e.key
        );
        if (matched) {
          const el = document.querySelector(matched.href);
          el?.scrollIntoView({ behavior: "smooth" });
          setActiveSection(matched.href);
        }
        return;
      }

      if (e.key.toLowerCase() === "t") {
        toggleTheme();
        return;
      }

      if (e.key.toLowerCase() === "r") {
        window.open(
          PORTFOLIO_DATA.profile.resumeUrl,
          "_blank",
          "noopener,noreferrer"
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTheme]);

  // IntersectionObserver scroll-spy for active section pill
  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks.map((link) =>
      link.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-3 pt-4 sm:px-6">
        <div
          className={`relative mx-auto max-w-6xl rounded-2xl border border-slate-200/90 bg-white/80 backdrop-blur-xl transition-all duration-300 dark:border-[#262932] dark:bg-[#090A0D]/80 shadow-[0_8px_32px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)] ${
            scrolled ? "px-3.5 py-2.5 sm:px-5" : "px-4 py-3.5 sm:px-6"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Left: Terminal Brand + Open to SDE-1 Pill */}
            <div className="flex shrink-0 items-center gap-2.5">
              <a
                href="#about"
                onClick={() => setActiveSection("#about")}
                aria-label="Dnyajush Gabhane Home"
                className="group inline-flex items-center whitespace-nowrap rounded-xl py-0.5 pr-1 transition-opacity hover:opacity-90"
              >
                <BrandLogo />
              </a>

              {/* Live Telemetry Status Pill with Hover Popover */}
              <div
                className="relative hidden xl:block"
                onMouseEnter={() => setStatusHovered(true)}
                onMouseLeave={() => setStatusHovered(false)}
              >
                <button
                  type="button"
                  onFocus={() => setStatusHovered(true)}
                  onBlur={() => setStatusHovered(false)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 transition-colors hover:border-emerald-500/50 dark:text-[#10B981]"
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                  </span>
                  <span>Open to SDE-1</span>
                </button>

                <AnimatePresence>
                  {statusHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      role="tooltip"
                      className="pointer-events-none absolute top-full left-0 z-50 mt-2.5 whitespace-nowrap rounded-xl border border-zinc-200 bg-white/95 px-3 py-2 font-mono text-[11px] text-zinc-700 shadow-xl backdrop-blur-xl dark:border-[#262932] dark:bg-[#131519]/95 dark:text-[#F3F4F6]"
                    >
                      Available for SDE-1 / Backend / Full-Stack Roles • Immediate Joiner
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Center: Sliding Pill Navigation */}
            <nav
              className="hidden items-center gap-0.5 md:flex"
              aria-label="Primary"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActiveSection(link.href)}
                    className={`relative whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors lg:px-3 lg:text-[13px] ${
                      isActive
                        ? "text-zinc-950 dark:text-[#F3F4F6]"
                        : "text-zinc-600 hover:text-zinc-900 dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 28,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg border border-amber-500/25 bg-amber-500/10 dark:border-[#F59E0B]/30 dark:bg-[#F59E0B]/12"
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right: Command Palette (⌘K), Theme Toggle, Resume CTA */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-zinc-100/70 px-2.5 font-mono text-[11px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF] dark:hover:border-amber-500/40 dark:hover:text-[#F3F4F6]"
              >
                <Command className="h-3 w-3 text-amber-600 dark:text-[#F59E0B]" />
                <span>K</span>
              </button>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-white/80 text-slate-700 transition-transform hover:scale-105 active:scale-95 dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF] dark:hover:border-amber-500/40 dark:hover:text-[#F3F4F6]"
                >
                  <Sun className="hidden h-3.5 w-3.5 dark:block" />
                  <Moon className="block h-3.5 w-3.5 dark:hidden" />
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-500/40 bg-slate-900 px-3 text-xs font-semibold text-white transition-all hover:border-[#F59E0B] hover:shadow-[0_0_18px_rgba(245,158,11,0.28)] dark:bg-[#1A1D23] dark:text-[#F3F4F6]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span>Resume</span>
                </a>
              </MagneticWrapper>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/70 text-zinc-700 md:hidden dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF]"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Bottom Edge Scroll Progress Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-0 left-3 h-[1.5px] overflow-hidden rounded-full"
          >
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#F59E0B] to-[#10B981]"
            />
          </div>
        </div>

        {/* Mobile Staggered Glassmorphic Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/95 p-3 shadow-2xl backdrop-blur-xl md:hidden dark:border-[#262932] dark:bg-[#131519]/95"
            >
              <div className="mb-2.5 flex w-fit items-center gap-2 whitespace-nowrap rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span className="font-mono text-[11px] font-medium text-emerald-700 dark:text-[#10B981]">
                  Open to SDE-1 / Backend / Full-Stack
                </span>
              </div>

              <motion.nav
                initial="closed"
                animate="open"
                variants={{
                  open: {
                    transition: { staggerChildren: 0.04 },
                  },
                  closed: {},
                }}
                className="flex flex-col gap-1"
                aria-label="Mobile navigation"
              >
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      variants={{
                        open: { opacity: 1, x: 0 },
                        closed: { opacity: 0, x: -8 },
                      }}
                      onClick={() => {
                        setActiveSection(link.href);
                        setMobileOpen(false);
                      }}
                      className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-amber-500/10 text-amber-700 dark:bg-[#F59E0B]/15 dark:text-[#F59E0B]"
                          : "text-zinc-700 hover:bg-zinc-100 dark:text-[#9CA3AF] dark:hover:bg-[#1A1D23]"
                      }`}
                    >
                      {link.label}
                    </motion.a>
                  );
                })}
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
      />
    </>
  );
}
