import type { MetadataRoute } from "next";
import { getLiveStateHubs, MORTGAGE_INDEX_PATH } from "@/lib/stateHubs";

const baseUrl = "https://homeloanagents.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-27");
  const hubLastModified = new Date("2026-12-05");
  const paths = [
    "",
    "/contact",
    "/get-started",
    "/quote",
    "/pricing",
    "/how-it-works",
    "/licensing",
    "/privacy",
    "/terms",
    "/sms-terms",
    "/learn",
    "/calculators",
    "/buy",
    "/refinance",
    "/why-homeloanagents",
    "/learn/how-much-to-put-down-on-a-house",
    "/learn/why-mortgage-payments-start-mostly-interest",
    "/learn/debt-to-income-ratio-before-buying",
  ];

  const pages = paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
  }));

  const hubs = [
    { url: `${baseUrl}${MORTGAGE_INDEX_PATH}`, lastModified: hubLastModified },
    ...getLiveStateHubs().map((hub) => ({
      url: `${baseUrl}${hub.canonicalPath}`,
      lastModified: hubLastModified,
    })),
  ];

  return [...pages, ...hubs];
}