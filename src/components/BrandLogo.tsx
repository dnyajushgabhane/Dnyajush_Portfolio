export function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      {/* Custom Architectural DG Monogram Mark */}
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-950 text-white shadow-2xs transition-transform duration-200 group-hover:scale-105 dark:border-[#262932] dark:bg-[#131519]">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5"
        >
          {/* Precision corner framing bracket */}
          <path
            d="M6 9V6.5C6 6.22386 6.22386 6 6.5 6H9"
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Geometric D + G interlocking stroke */}
          <path
            d="M8.5 9.5H12.5C15.2614 9.5 17.5 11.7386 17.5 14.5C17.5 17.2614 15.2614 19.5 12.5 19.5H8.5V9.5Z"
            stroke="#F3F4F6"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 14.5H14.5"
            stroke="#F59E0B"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="19.5" r="1.5" fill="#10B981" />
        </svg>
      </span>

      {/* Crisp Editorial Wordmark */}
      <span className="flex items-baseline gap-0.5 text-sm font-bold tracking-tight text-zinc-900 dark:text-[#F3F4F6]">
        <span>Dnyajush</span>
        <span className="font-mono text-xs font-semibold text-amber-600 dark:text-[#F59E0B]">
          .dev
        </span>
      </span>
    </span>
  );
}
