/**
 * Every public page that belongs in the sitemap, besides the /mortgage state
 * hubs (added from lib/stateHubs.ts). sitePages.test.ts fails when a page
 * under app/ is neither listed here nor in NOT_IN_SITEMAP, so a new page can't
 * be left out of search by accident.
 */
export const SITEMAP_PATHS = [
  "",
  "/how-it-works",
  "/pricing",
  "/quote",
  "/contact",
  // Purchase
  "/buy",
  "/buy/first-time-homebuyers",
  "/buy/pre-approval",
  // Refinance
  "/refinance",
  "/refinance/rate-and-term",
  "/refinance/cash-out",
  // Loan programs
  "/loans/conventional",
  "/loans/fha",
  "/loans/va",
  "/loans/usda",
  "/loans/jumbo",
  "/loans/fixed",
  "/loans/arm-vs-fixed",
  "/loans/non-qm",
  // Calculators
  "/calculators",
  "/calculators/mortgage-payment",
  "/calculators/affordability",
  // Learning center
  "/learn",
  "/learn/mortgage-process",
  "/learn/closing-costs",
  "/learn/credit-score-basics",
  "/learn/what-affects-your-rate",
  "/learn/how-much-house-can-i-afford",
  "/learn/how-much-to-put-down-on-a-house",
  "/learn/debt-to-income-ratio-before-buying",
  "/learn/how-a-flat-origination-fee-works",
  "/learn/why-mortgage-payments-start-mostly-interest",
  // Legal
  "/licensing",
  "/privacy",
  "/terms",
  "/sms-terms",
] as const;

/** Pages under app/ that stay out of the sitemap, and why. */
export const NOT_IN_SITEMAP: Record<string, string> = {
  "/brand-kit": "unlisted and noindex",
  "/why-homeloanagents": "redirects to /pricing#why (next.config.ts)",
  "/mortgage": "added with the state hubs",
  "/mortgage/[state]": "added with the state hubs",
  "/mortgage/[state]/[city]": "added with the city hubs",
};

/** Bump when page content changes in a way worth recrawling. */
export const SITEMAP_LAST_MODIFIED = "2026-12-11";
