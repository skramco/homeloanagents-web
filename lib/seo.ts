import type { Metadata } from "next";
import {
  COMPANY_NMLS,
  HLA_CONSUMER_PHONE_TEL,
  NMLS_CONSUMER_ACCESS,
  TAGLINE,
} from "@/lib/constants";

/** Production origin. Canonicals, sitemap and structured data always point here. */
export const SITE_URL = "https://homeloanagents.com";
export const SITE_NAME = "HomeLoanAgents";

/** Default share image (1200×630) for pages that don't set their own. */
export const DEFAULT_OG_IMAGE = {
  url: "/og-default.png",
  width: 1200,
  height: 630,
  alt: "HomeLoanAgents: AI agents, human mortgage professionals, one flat lender fee",
};

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  if (path === "" || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Title, description, canonical and Open Graph for one page. Next.js replaces
 * (does not merge) a parent's openGraph object, so every page sets its own.
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
}: {
  /** Shown as "{title} · HomeLoanAgents" by the root layout's template. */
  title?: string;
  /** Used as is, without the template. */
  absoluteTitle?: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const shareTitle = absoluteTitle ?? `${title} · ${SITE_NAME}`;
  const url = path === "" ? "/" : path;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: shareTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image.url] },
  };
}

type JsonLdObject = Record<string, unknown>;

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: "United Fidelity Funding Corp.",
    url: SITE_URL,
    logo: absoluteUrl("/brand/png/homeloanagents-icon-color-512.png"),
    slogan: TAGLINE,
    description:
      "Licensed mortgage lender for buying and refinancing a home. AI agents organize the loan file; human mortgage professionals and underwriters review and decide. One flat lender origination fee.",
    telephone: HLA_CONSUMER_PHONE_TEL.replace("tel:", ""),
    identifier: {
      "@type": "PropertyValue",
      propertyID: "NMLS",
      value: COMPANY_NMLS,
    },
    sameAs: [NMLS_CONSUMER_ACCESS],
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/** Breadcrumb trail. An item with no href is the current page. */
export function breadcrumbJsonLd(
  items: { label: string; href?: string }[],
  currentPath: string,
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? currentPath),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so text can't end the tag. */
export function jsonLdString(data: JsonLdObject): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
