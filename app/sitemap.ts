import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/diagnosis", "/privacy", "/terms", "/advertising", "/contact"].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}
