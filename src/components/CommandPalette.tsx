"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  FileText,
  Mail,
  Sun,
  ExternalLink,
  Check,
  Terminal,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface CommandItem {
  id: string;
  group: "Navigation" | "Actions" | "Links";
  label: string;
  hint?: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { profile, navLinks, projects } = PORTFOLIO_DATA;

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = navLinks.map((link) => ({
      id: `nav-${link.href}`,
      group: "Navigation",
      label: `Go to ${link.label}`,
      hint: link.href,
      icon: <ArrowRight className="h-3.5 w-3.5 text-amber-600 dark:text-[#F59E0B]" />,
      onSelect: () => {
        const el = document.querySelector(link.href);
        el?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-resume",
        group: "Actions",
        label: "Download Resume (PDF)",
        hint: "Resume",
        icon: <FileText className="h-3.5 w-3.5 text-emerald-500 dark:text-[#10B981]" />,
        onSelect: () => {
          window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: copiedEmail ? "Copied email to clipboard!" : "Copy Email Address",
        hint: profile.email,
        icon: copiedEmail ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <Mail className="h-3.5 w-3.5 text-amber-600 dark:text-[#F59E0B]" />
        ),
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 600);
          } catch {
            onClose();
          }
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label: "Toggle Light / Dark Theme",
        hint: "Theme",
        icon: <Sun className="h-3.5 w-3.5 text-amber-500" />,
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const liveProjects = projects
      .filter((p) => Boolean(p.liveUrl))
      .map((p) => ({
        id: `link-${p.id}`,
        group: "Links" as const,
        label: `Open ${p.title}`,
        hint: "Live",
        icon: <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />,
        onSelect: () => {
          window.open(p.liveUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      }));

    const socialItems: CommandItem[] = [
      {
        id: "link-github",
        group: "Links",
        label: "Open GitHub Profile",
        hint: "@dnyajushgabhane",
        icon: <GithubIcon className="h-3.5 w-3.5 text-zinc-400" />,
        onSelect: () => {
          window.open(profile.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "link-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: "LinkedIn",
        icon: <LinkedinIcon className="h-3.5 w-3.5 text-zinc-400" />,
        onSelect: () => {
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [...navItems, ...actionItems, ...liveProjects, ...socialItems];
  }, [navLinks, projects, profile, copiedEmail, onClose, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, filtered, activeIndex, onClose]);

  const groups = ["Navigation", "Actions", "Links"] as const;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-[#262932] dark:bg-[#131519]/95"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command or search sections..."
                className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
              />
              <kbd className="shrink-0 rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <Terminal className="h-5 w-5 text-zinc-400" />
                  <p className="mt-2 font-mono text-xs text-zinc-500">
                    No commands matching &quot;{query}&quot;
                  </p>
                </div>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filtered.filter(
                    (item) => item.group === groupName
                  );
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <div className="px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        {groupName}
                      </div>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isSelected = globalIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.onSelect}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                              isSelected
                                ? "bg-amber-500/10 text-zinc-900 dark:bg-[#F59E0B]/15 dark:text-[#F3F4F6]"
                                : "text-zinc-700 hover:bg-zinc-100 dark:text-[#9CA3AF] dark:hover:bg-[#1A1D23]"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 truncate">
                              {item.icon}
                              <span className="truncate font-medium">
                                {item.label}
                              </span>
                            </span>
                            {item.hint && (
                              <span className="ml-3 shrink-0 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/80 px-4 py-2 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400">
              <span>↑↓ Navigate • ↵ Select</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
