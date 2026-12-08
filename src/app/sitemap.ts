import type { MetadataRoute } from "next";
import { contentUpdated } from "@/content/site";
import { TRAVEL_PATH } from "@/content/travel";
import { absoluteUrl, publicRoutes } from "@/lib/seo/metadata";

/** Landing pages for one kind of business, listed after the core routes. */
const industryRoutes = [{ path: TRAVEL_PATH, priority: 0.7, changeFrequency: "monthly" }] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [...publicRoutes, ...industryRoutes].map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: contentUpdated,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
