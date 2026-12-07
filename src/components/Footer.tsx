import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { LiveTelemetryBar } from "./LiveTelemetryBar";

export function Footer() {
  const { navLinks } = PORTFOLIO_DATA;

  return (
    <footer className="border-t border-slate-200/80 bg-[#F8FAFC]/80 py-8 backdrop-blur-md dark:border-[#262932] dark:bg-[#090A0D]/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <LiveTelemetryBar />
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center font-mono text-xs text-zinc-500 sm:text-left dark:text-[#9CA3AF]">
          Designed &amp; engineered by Dnyajush Gabhane • Built with Next.js, TypeScript, Framer Motion &amp; Nodemailer SMTP • Pune, IN
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {navLinks.slice(0, 4).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#about"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-amber-500/40 hover:text-zinc-900 dark:border-[#262932] dark:bg-[#131519] dark:text-[#9CA3AF] dark:hover:border-[#F59E0B]/40 dark:hover:text-[#F3F4F6]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
        </div>
      </div>
    </footer>
  );
}
