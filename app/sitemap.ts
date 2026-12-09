import type { MetadataRoute } from "next";
import { SITEMAP_LAST_MODIFIED, SITEMAP_PATHS } from "@/lib/sitePages";
import { getLiveStateHubs, MORTGAGE_INDEX_PATH } from "@/lib/stateHubs";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITEMAP_LAST_MODIFIED);
  const hubPaths = [MORTGAGE_INDEX_PATH, ...getLiveStateHubs().map((hub) => hub.canonicalPath)];

  return [...SITEMAP_PATHS, ...hubPaths].map((path) => ({
    url: absoluteUrl(path),
    lastModified,
  }));
}
