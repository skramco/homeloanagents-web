import type { MetadataRoute } from "next";
import { SITEMAP_LAST_MODIFIED, SITEMAP_PATHS } from "@/lib/sitePages";
import { sitemapPathsWithCities } from "@/lib/cityHubs";
import { getLiveStateHubs, MORTGAGE_INDEX_PATH } from "@/lib/stateHubs";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITEMAP_LAST_MODIFIED);
  const paths = sitemapPathsWithCities(
    SITEMAP_PATHS,
    MORTGAGE_INDEX_PATH,
    getLiveStateHubs().map((hub) => hub.canonicalPath),
  );

  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
  }));
}
