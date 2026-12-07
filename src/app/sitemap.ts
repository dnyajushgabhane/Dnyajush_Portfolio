import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://dnyajush-portfolio.vercel.app";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
