import type { MetadataRoute } from "next";
import { IS_LIVE, absoluteUrl } from "@/lib/site";

// Real last-modified dates per page. Update when a page's content changes.
const pages: { path: string; lastModified: string; priority: number }[] = [
  { path: "/", lastModified: "2026-12-07", priority: 1 },
  { path: "/services", lastModified: "2026-12-07", priority: 0.8 },
  { path: "/boilers-steam-heat", lastModified: "2026-12-07", priority: 0.9 },
  { path: "/tankless-water-heaters", lastModified: "2026-12-07", priority: 0.8 },
  { path: "/plumbing", lastModified: "2026-12-07", priority: 0.8 },
  { path: "/heating-cooling", lastModified: "2026-12-07", priority: 0.8 },
  { path: "/contact", lastModified: "2026-12-07", priority: 0.7 },
];

// Demo mode: the sitemap is empty.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_LIVE) return [];
  return pages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: new Date(`${p.lastModified}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
