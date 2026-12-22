import type { MetadataRoute } from "next";
import { allPaths, siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
