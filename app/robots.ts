import type { MetadataRoute } from "next";
import { AI_CRAWLERS, IS_LIVE, absoluteUrl } from "@/lib/site";

// Demo: crawling allowed so the noindex can be read, no sitemap, AI crawlers kept out by name.
// Live: everyone allowed, sitemap listed.
export default function robots(): MetadataRoute.Robots {
  if (IS_LIVE) {
    return {
      rules: [{ userAgent: "*", allow: "/" }],
      sitemap: absoluteUrl("/sitemap.xml"),
    };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, disallow: "/" },
    ],
  };
}
