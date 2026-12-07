import type { Metadata } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { DynamicGridBackground } from "@/components/DynamicGridBackground";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://dnyajush-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dnyajush Gabhane — Backend & Full-Stack Software Engineer",
  description:
    "I build backend APIs that stay fast under load, real-time WebRTC rooms that don't drop frames, and frontends with zero layout shift. VIT Pune '26.",
  keywords: [
    "Dnyajush Gabhane",
    "Backend Engineer",
    "Full-Stack Software Engineer",
    "VIT Pune",
    "Node.js",
    "Next.js",
    "TypeScript",
    "WebRTC",
    "LiveKit",
    "MongoDB",
    "Redis",
    "Docker",
  ],
  authors: [{ name: "Dnyajush Gabhane" }],
  openGraph: {
    title: "Dnyajush Gabhane — Backend & Full-Stack Software Engineer",
    description:
      "I build backend APIs that stay fast under load, real-time WebRTC rooms that don't drop frames, and frontends with zero layout shift.",
    type: "website",
    locale: "en_IN",
    siteName: "Dnyajush Gabhane",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dnyajush Gabhane — Backend & Full-Stack Software Engineer",
    description:
      "I build backend APIs that stay fast under load, real-time WebRTC rooms that don't drop frames, and frontends with zero layout shift.",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var root = document.documentElement;
    if (stored === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  } catch (e) {}
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dnyajush Gabhane",
  url: siteUrl,
  jobTitle: "Backend & Full-Stack Software Engineer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Vishwakarma Institute of Technology, Pune",
  },
  sameAs: [
    "https://github.com/dnyajushgabhane",
    "https://www.linkedin.com/in/dnyajush-gabhane-653632290/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="relative min-h-screen bg-[#F8FAFC] text-slate-900 antialiased transition-colors duration-200 dark:bg-[#090A0D] dark:text-[#F3F4F6]">
        <DynamicGridBackground />
        <CustomCursor />
        {/* Tactile film-grain overlay */}
        <div
          aria-hidden="true"
          className="bg-film-grain pointer-events-none fixed inset-0 z-50"
        />
        <MotionProvider>
          <div className="relative z-10">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}
