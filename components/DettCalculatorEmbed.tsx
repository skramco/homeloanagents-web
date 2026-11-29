"use client";

import Script from "next/script";

export const DETT_EMBED_QUERY = "primary=007A51&accent=12A06A&bg=FBF9F4&font=system&radius=10";

export const DETT_RATE_NOTE =
  "The starting rate in this calculator is a national market average (Freddie Mac Primary Mortgage Market Survey, updated weekly), shown for illustration only. It is not an APR and not a HomeLoanAgents rate quote, offer or commitment. Your actual rate and payment depend on your credit, loan amount, property and other factors. Results are estimates.";

const TITLES = {
  "mortgage-cost": "True Monthly Mortgage Cost - Dett.io",
  affordability: "How Much House Can I Afford? - Dett.io",
  refinance: "Refinance Break-Even - Dett.io",
} as const;

export type DettEmbedSlug = keyof typeof TITLES;

export function DettCalculatorEmbed({ slug }: { slug: DettEmbedSlug }) {
  const src = `https://dett.io/embed/${slug}?${DETT_EMBED_QUERY}`;

  return (
    <div className="dett-embed">
      <p className="dett-rate-note">{DETT_RATE_NOTE}</p>
      <iframe
        src={src}
        title={TITLES[slug]}
        width="100%"
        data-dett-embed="1"
        loading="lazy"
        style={{
          width: "100%",
          minHeight: 480,
          border: 0,
          borderRadius: 10,
          overflow: "hidden",
        }}
      />
      <Script id="dett-embed-js" src="https://dett.io/embed.js" strategy="afterInteractive" />
    </div>
  );
}
