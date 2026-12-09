export type MegaMenuLink = { href: string; title: string; description: string };

export type MegaMenuColumn = {
  title: string;
  links: MegaMenuLink[];
  feature?: {
    eyebrow: string;
    amount: string;
    body: string;
    href: string;
    hrefLabel: string;
  };
};

export const buyMega: MegaMenuColumn = {
  title: "Buy a home",
  links: [
    {
      href: "/loans/conventional",
      title: "Conventional purchase",
      description: "The most common loan for buyers with steady credit",
    },
    { href: "/buy/pre-approval", title: "Check your readiness", description: "A person reviews where you stand before you shop" },
    { href: "/buy/first-time-homebuyers", title: "First-time buyers", description: "What to expect, step by step" },
    { href: "/loans/fha", title: "FHA loans", description: "Flexible credit and down payment guidelines" },
    { href: "/loans/va", title: "VA loans", description: "For eligible veterans, service members and surviving spouses" },
  ],
};

export const refiMega: MegaMenuColumn = {
  title: "Refinance",
  links: [
    { href: "/refinance/rate-and-term", title: "Rate-and-term refinance", description: "Change your rate, term or both" },
    { href: "/refinance/cash-out", title: "Cash-out refinance", description: "Turn some of your equity into cash" },
    { href: "/refinance", title: "Is refinancing worth it?", description: "A break-even walkthrough, with no rate pitch" },
  ],
};

export const loansMega: MegaMenuColumn = {
  title: "Programs",
  links: [
    { href: "/loans/conventional", title: "Conventional", description: "Agency guidelines, flexible property types" },
    { href: "/loans/fha", title: "FHA", description: "Government-insured, flexible guidelines" },
    { href: "/loans/va", title: "VA", description: "Earned benefit for eligible borrowers" },
    { href: "/loans/jumbo", title: "Jumbo", description: "Above conforming loan limits" },
    { href: "/loans/fixed", title: "Fixed-rate", description: "Principal and interest stay the same" },
    { href: "/loans/arm-vs-fixed", title: "Adjustable-rate (ARM)", description: "Fixed period, then adjusts" },
    { href: "/refinance/rate-and-term", title: "Refinance", description: "New rate, new term" },
    { href: "/refinance/cash-out", title: "Cash-out", description: "Access home equity" },
  ],
};

export const resourcesMega: MegaMenuColumn = {
  title: "Resources",
  links: [
    { href: "/how-it-works", title: "How it works", description: "The five steps, and who owns each one" },
    { href: "/learn", title: "Learning center", description: "Short, clear mortgage guides" },
    { href: "/calculators", title: "Calculators", description: "Payment, affordability and refinance math" },
    { href: "/mortgage", title: "State guides", description: "Buying and refinancing where you live" },
    { href: "/licensing", title: "About & licensing", description: "Who we are and where we're licensed" },
    { href: "/contact", title: "Contact", description: "Call, text or email the team" },
  ],
};

export const drawerSections = [
  { title: "Buy", links: buyMega.links },
  { title: "Refinance", links: refiMega.links },
  { title: "Loan options", links: loansMega.links },
  { title: "Resources", links: resourcesMega.links },
];

export const primaryNavSimple = [{ href: "/pricing", label: "Pricing" }] as const;