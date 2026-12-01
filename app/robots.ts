import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";
import { ALLOWED_AI_CRAWLERS } from "@/lib/crawlers";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // A crawler follows only the most specific group that names it, so the AI bots (search and
      // training) get their own explicit allow rather than relying on the "*" group.
      { userAgent: "*", allow: "/" },
      { userAgent: ALLOWED_AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
