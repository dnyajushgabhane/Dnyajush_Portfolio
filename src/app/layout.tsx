import type { Metadata } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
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

export const metadata: Metadata = {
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
      </head>
      <body className="relative min-h-screen bg-[#F8F7F4] text-[#111318] antialiased transition-colors duration-200 dark:bg-[#0C0D0F] dark:text-[#F3F4F6]">
        {/* Tactile film-grain overlay */}
        <div
          aria-hidden="true"
          className="bg-film-grain pointer-events-none fixed inset-0 z-50"
        />
        {children}
      </body>
    </html>
  );
}
