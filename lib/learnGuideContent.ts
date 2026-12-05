import { BORROWER_CONTACT_CHANNELS } from "./constants";

export type LearnGuideBlock =
  | { type: "h2"; id: string; title: string; paragraphs: string[] }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; body: string; variant?: "honest" };

export type LearnGuideConfig = {
  path: string;
  metadata: { title: string; description: string };
  crumbLabel: string;
  eyebrow: string;
  h1: string;
  lead: string;
  metaLine: string;
  toc: { id: string; label: string }[];
  tldr?: string[];
  blocks: LearnGuideBlock[];
  related: { href: string; title: string }[];
  sideCta: { eyebrow: string; title: string; body: string; href: string; linkLabel: string };
};

const flatFeeLabel = "flat";

export const mortgageProcessGuide: LearnGuideConfig = {
  path: "/learn/mortgage-process",
  metadata: {
    title: "Mortgage process steps",
    description:
      "From application through underwriting, disclosures, and closing: major milestones on a typical home loan with AI-assisted organization and human supervision.",
  },
  crumbLabel: "Mortgage process",
  eyebrow: "Guide · Process",
  h1: "Mortgage process steps from application to closing",
  lead: "A simple map of what usually happens on a purchase or refinance. Timelines vary; nothing here is a promise of approval, rate, or closing date.",
  metaLine: "Updated Nov 26, 2026 · 7 min read",
  toc: [
    { id: "start", label: "Start your file" },
    { id: "disclosures", label: "Disclosures" },
    { id: "processing", label: "Processing" },
    { id: "underwriting", label: "Underwriting" },
    { id: "closing", label: "Closing" },
    { id: "agents", label: "Where AI fits" },
  ],
  tldr: [
    "You apply and upload documents; AI agents organize the file while licensed staff supervise.",
    "Loan Estimate and Closing Disclosure show costs, including our flat lender origination fee when we originate your loan.",
    "A human underwriter issues the credit decision before closing.",
  ],
  blocks: [
    {
      type: "h2",
      id: "start",
      title: "Start your file",
      paragraphs: [
        "You share your goal—buy, refinance, or compare programs—and complete an application. Credit is not pulled until you authorize it on a full application.",
        "At HomeLoanAgents, AI agents structure your checklist and flag missing items. Licensed loan officers review the file for program fit.",
      ],
    },
    {
      type: "h2",
      id: "disclosures",
      title: "Initial disclosures and Loan Estimate",
      paragraphs: [
        "Regulated disclosures explain your loan terms, costs, and consumer rights. The Loan Estimate lists lender charges (Section A), third-party fees, prepaids, and cash to close.",
        `Our lender origination fee is ${flatFeeLabel} flat on loans we originate, disclosed in Section A alongside any optional discount points you choose.`,
      ],
    },
    {
      type: "h2",
      id: "processing",
      title: "Processing and verification",
      paragraphs: [
        "Processors and agents verify income, assets, and employment; order appraisal when required; and coordinate title and insurance.",
        `You receive updates by ${BORROWER_CONTACT_CHANNELS}. Missing documents are the most common source of delay.`,
      ],
    },
    {
      type: "h2",
      id: "underwriting",
      title: "Underwriting decision",
      paragraphs: [
        "A human underwriter applies investor and program guidelines to your credit, capacity, and collateral. The outcome may be approval, conditional approval, suspension, or denial.",
        "AI agents do not approve credit. They keep the file organized so underwriters can focus on the decision.",
      ],
    },
    {
      type: "h2",
      id: "closing",
      title: "Closing and funding",
      paragraphs: [
        "You receive a Closing Disclosure at least three business days before consummation on most loans, showing final numbers.",
        "Signing happens with a settlement agent or attorney depending on state. Funding follows your closing schedule and investor requirements.",
      ],
    },
    {
      type: "h2",
      id: "agents",
      title: "Where AI agents fit",
      paragraphs: [
        "Agents label uploads, remind you about missing documents, and keep milestones visible. Licensed loan officers and underwriters remain accountable for credit decisions and disclosures.",
        `Questions and updates go through ${BORROWER_CONTACT_CHANNELS}.`,
      ],
    },
  ],
  related: [
    { href: "/how-it-works", title: "How AI and humans share the work" },
    { href: "/learn/closing-costs", title: "Closing costs explained" },
    { href: "/buy/pre-approval", title: "Check your readiness overview" },
  ],
  sideCta: {
    eyebrow: "Flat fee",
    title: `${flatFeeLabel} lender origination`,
    body: "See what the flat fee covers and which costs stay separate.",
    href: "/learn/how-a-flat-origination-fee-works",
    linkLabel: "How the fee works →",
  },
};

export const whatAffectsRateGuide: LearnGuideConfig = {
  path: "/learn/what-affects-your-rate",
  metadata: {
    title: "What affects your rate",
    description:
      "Credit, loan program, occupancy, down payment, points, and market conditions influence mortgage pricing—without advertising rates on this page.",
  },
  crumbLabel: "What affects your rate",
  eyebrow: "Guide · Pricing factors",
  h1: "What affects your mortgage rate",
  lead: "No two files are identical. Marketing pages do not quote rates; your Loan Estimate reflects pricing after application.",
  metaLine: "Updated Nov 26, 2026 · 6 min read",
  toc: [
    { id: "credit", label: "Credit" },
    { id: "ltv", label: "Down payment & LTV" },
    { id: "program", label: "Program & occupancy" },
    { id: "points", label: "Points & credits" },
    { id: "market", label: "Market & lock" },
  ],
  tldr: [
    "Credit history, loan-to-value, and program type are core pricing inputs.",
    "Optional discount points buy a lower rate; lender credits may raise the rate to reduce upfront costs.",
    "Compare Loan Estimates on the same day with the same assumptions.",
  ],
  blocks: [
    {
      type: "h2",
      id: "credit",
      title: "Credit history and scores",
      paragraphs: [
        "Investors tier pricing by credit score bands. Recent late payments, collections, or bankruptcies can restrict programs.",
        "Authorized credit pulls during application show the scores lenders use. Checking your own credit is not the same tradeline data underwriters see.",
      ],
    },
    {
      type: "h2",
      id: "ltv",
      title: "Down payment and loan-to-value",
      paragraphs: [
        "Higher equity often improves pricing tiers because default risk falls. Mortgage insurance on low-down loans adds cost beyond the note rate.",
        "Appraised value sets LTV on purchases and refinances; a low appraisal can change pricing or loan amount.",
      ],
    },
    {
      type: "h2",
      id: "program",
      title: "Program type and occupancy",
      paragraphs: [
        "Conventional, FHA, VA, USDA, and jumbo each carry different fees and overlays. Investment properties and second homes typically have stricter guidelines than primary homes.",
      ],
    },
    {
      type: "callout",
      title: "We do not advertise rates here",
      body: "Any rate you see in a calculator or example elsewhere on the site is hypothetical unless it appears on your Loan Estimate after you apply.",
      variant: "honest",
    },
    {
      type: "h2",
      id: "points",
      title: "Points and lender credits",
      paragraphs: [
        "Discount points are optional upfront payments that reduce the interest rate. Lender credits may increase the rate in exchange for lower upfront lender charges.",
        "Section A of the Loan Estimate separates origination charges from points.",
      ],
    },
    {
      type: "h2",
      id: "market",
      title: "Market conditions and rate locks",
      paragraphs: [
        "Mortgage-backed securities markets move daily. A rate lock protects you from increases for a stated period if you qualify and pay any lock fees disclosed upfront.",
        `Licensed loan officers explain lock policies by ${BORROWER_CONTACT_CHANNELS}—not through unsolicited rate ads.`,
      ],
    },
  ],
  related: [
    { href: "/learn/how-a-flat-origination-fee-works", title: "Flat origination fee guide" },
    { href: "/learn/closing-costs", title: "Closing costs explained" },
    { href: "/pricing", title: "Pricing overview" },
  ],
  sideCta: {
    eyebrow: "Compare fairly",
    title: "Use Loan Estimates",
    body: "Same-day comparisons beat marketing snapshots.",
    href: "/learn/closing-costs",
    linkLabel: "Read closing costs guide →",
  },
};

export const closingCostsGuide: LearnGuideConfig = {
  path: "/learn/closing-costs",
  metadata: {
    title: "Closing costs explained",
    description:
      "Origination, third-party fees, prepaids, and escrows on the Loan Estimate and Closing Disclosure—educational, not a quote.",
  },
  crumbLabel: "Closing costs",
  eyebrow: "Guide · Disclosures",
  h1: "Closing costs explained",
  lead: "Your Loan Estimate groups costs so you can compare offers. This guide walks through the major buckets—not a personalized quote.",
  metaLine: "Updated Nov 26, 2026 · 7 min read",
  toc: [
    { id: "section-a", label: "Section A: origination" },
    { id: "third-party", label: "Third-party services" },
    { id: "prepaids", label: "Prepaids & escrow" },
    { id: "cash", label: "Cash to close" },
    { id: "compare", label: "Comparing offers" },
  ],
  tldr: [
    "Section A includes lender origination and optional discount points.",
        `Our lender origination fee is ${flatFeeLabel} flat when we originate your loan.`,
    "Appraisal, title, recording, prepaids, and program fees are separate lines.",
  ],
  blocks: [
    {
      type: "h2",
      id: "section-a",
      title: "Section A: origination charges",
      paragraphs: [
        "Origination pays for the lender's work to process and underwrite. Points, if you choose them, also appear here.",
        `We use a ${flatFeeLabel} flat lender origination fee covering underwriting, processing, and the lender-ordered credit report on loans we originate.`,
      ],
    },
    {
      type: "h2",
      id: "third-party",
      title: "Third-party and government charges",
      paragraphs: [
        "Appraisal, credit (if passed through), title, escrow, settlement, recording, and transfer taxes go to third parties or agencies.",
        "FHA UFMIP, VA funding fees, and USDA program fees are program-specific and separate from our lender fee.",
      ],
    },
    {
      type: "h2",
      id: "prepaids",
      title: "Prepaids and initial escrow",
      paragraphs: [
        "Prepaid interest covers interest from closing to the end of the month. Escrow collects property taxes and homeowners insurance ahead of monthly billing.",
        "Escrow cushions may be collected at closing per investor rules.",
      ],
    },
    {
      type: "h2",
      id: "cash",
      title: "Cash to close vs. closing costs",
      paragraphs: [
        "Cash to close includes down payment or payoff of an old loan, closing costs, and prepaids, minus credits such as seller concessions when allowed.",
      ],
    },
    {
      type: "h2",
      id: "compare",
      title: "Comparing Loan Estimates",
      paragraphs: [
        "Request Loan Estimates on the same day for the same loan amount, program, and lock period when possible.",
        "Compare Section A, note rate, APR, total closing costs, and cash to close together—not one line in isolation.",
      ],
    },
  ],
  related: [
    { href: "/learn/how-a-flat-origination-fee-works", title: "How a flat fee works" },
    { href: "/learn/mortgage-process", title: "Mortgage process" },
    { href: "/pricing", title: "Pricing page" },
  ],
  sideCta: {
    eyebrow: "Our fee",
    title: `${flatFeeLabel} flat origination`,
    body: "Illustrative examples on the pricing page show how flat compares to percentage fees.",
    href: "/pricing",
    linkLabel: "See pricing →",
  },
};

export const affordGuide: LearnGuideConfig = {
  path: "/learn/how-much-house-can-i-afford",
  metadata: {
    title: "How much house can I afford",
    description:
      "Income, debts, down payment, and program guidelines shape affordability. Educational only—not a maximum loan offer.",
  },
  crumbLabel: "Affordability",
  eyebrow: "Guide · Budget",
  h1: "How much house can I afford?",
  lead: "Affordability blends verified income, debts, assets, credit, and the payment on your Loan Estimate—not a rule of thumb from a blog.",
  metaLine: "Updated Nov 26, 2026 · 6 min read",
  toc: [
    { id: "dti", label: "Debt-to-income" },
    { id: "down", label: "Down payment" },
    { id: "payment", label: "Total payment" },
    { id: "readiness", label: "Readiness vs. wish list" },
    { id: "tools", label: "Illustrative tools" },
  ],
  tldr: [
    "Lenders compare housing payment and total debts to gross income using program limits.",
    "Taxes, insurance, HOA, and mortgage insurance belong in the payment you stress-test.",
    "Readiness letters reflect verified docs; calculators do not.",
  ],
  blocks: [
    {
      type: "h2",
      id: "dti",
      title: "Debt-to-income ratios",
      paragraphs: [
        "Front-end DTI focuses on housing payment versus income. Back-end DTI adds other monthly obligations like car loans, student loans, and minimum credit card payments.",
        "Programs set maximum ratios with room for compensating factors such as reserves or strong credit.",
      ],
    },
    {
      type: "h2",
      id: "down",
      title: "Down payment and reserves",
      paragraphs: [
        "More equity can improve options and reduce mortgage insurance costs when guidelines allow.",
        "Some programs require reserves—cash left after closing—even when the payment fits DTI.",
      ],
    },
    {
      type: "h2",
      id: "payment",
      title: "Think in total payment",
      paragraphs: [
        "Principal and interest are only part of the bill. Property taxes, homeowners insurance, HOA dues, and mortgage insurance change what is affordable month to month.",
      ],
    },
    {
      type: "h2",
      id: "readiness",
      title: "Readiness vs. shopping wish list",
      paragraphs: [
        "A readiness review may issue a conditional maximum price. It is subject to underwriting on the home you choose.",
        "Leave cushion for maintenance, savings, and life changes rather than shopping at the absolute maximum.",
      ],
    },
    {
      type: "callout",
      title: "Illustrative calculators",
      body: "Our affordability calculator uses simplified math. Your Loan Estimate after application is the meaningful number.",
      variant: "honest",
    },
    {
      type: "h2",
      id: "tools",
      title: "Next steps",
      paragraphs: [
        `Use calculators for rough scenarios, then read about readiness review. Questions go through ${BORROWER_CONTACT_CHANNELS}.`,
      ],
    },
  ],
  related: [
    { href: "/calculators/affordability", title: "Affordability calculator (illustrative)" },
    { href: "/buy/pre-approval", title: "Check your readiness overview" },
    { href: "/learn/credit-score-basics", title: "Credit score basics" },
  ],
  sideCta: {
    eyebrow: "Readiness",
    title: "Budget before you shop",
    body: "See how human-reviewed readiness review fits our process.",
    href: "/buy/pre-approval",
    linkLabel: "Check your readiness →",
  },
};

export const creditScoreGuide: LearnGuideConfig = {
  path: "/learn/credit-score-basics",
  metadata: {
    title: "Credit score basics",
    description:
      "How credit scores affect mortgage program eligibility and pricing tiers—with no score promises or rate offers.",
  },
  crumbLabel: "Credit scores",
  eyebrow: "Guide · Credit",
  h1: "Credit score basics for mortgages",
  lead: "Scores influence which programs you may qualify for and which pricing tier an investor offers. Improving credit before you apply may help when guidelines allow.",
  metaLine: "Updated Nov 26, 2026 · 5 min read",
  toc: [
    { id: "which", label: "Which scores matter" },
    { id: "history", label: "History vs. score" },
    { id: "improve", label: "Before you apply" },
    { id: "pulls", label: "Credit pulls" },
  ],
  tldr: [
    "Mortgage lenders typically use tri-merge credit with multiple score models.",
    "Payment history, utilization, and recent inquiries all matter to underwriters.",
    "Rapid rescore may apply in limited cases; planning ahead is safer.",
  ],
  blocks: [
    {
      type: "h2",
      id: "which",
      title: "Which scores lenders use",
      paragraphs: [
        "Residential mortgage credit reports often include scores from Experian, Equifax, and TransUnion. Investors may use the middle score or a specific bureau's model.",
        "Free consumer scores from apps may differ from mortgage scores underwriters see.",
      ],
    },
    {
      type: "h2",
      id: "history",
      title: "History beyond the number",
      paragraphs: [
        "Bankruptcies, foreclosures, collections, and recent late payments can require waiting periods or explanation letters even when the score recovers.",
        "Authorized user accounts and disputed tradelines may need documentation.",
      ],
    },
    {
      type: "h2",
      id: "improve",
      title: "Steps before you apply",
      paragraphs: [
        "Pay down revolving balances to reduce utilization. Avoid opening new credit or financing large purchases before closing once you are in process.",
        "Pay bills on time—payment history is the largest score factor.",
      ],
    },
    {
      type: "h2",
      id: "pulls",
      title: "When credit is pulled",
      paragraphs: [
        "Exploring marketing pages does not pull credit. A full application includes authorization first.",
        "Multiple mortgage inquiries within a short shopping window may count as one inquiry for scoring in many cases; still, shop with purpose.",
      ],
    },
  ],
  related: [
    { href: "/learn/what-affects-your-rate", title: "What affects your rate" },
    { href: "/learn/mortgage-process", title: "Mortgage process" },
    { href: "/buy/first-time-homebuyers", title: "First-time buyers" },
  ],
  sideCta: {
    eyebrow: "Education only",
    title: "No score promises",
    body: "Underwriters review the full file, not a single number.",
    href: "/how-it-works",
    linkLabel: "How it works →",
  },
};

const licensingLine =
  "Down payment programs, taxes and closing practices can differ by state, and not all products are available in all states. See our [Licensing page](https://homeloanagents.com/licensing) for the states we serve, or browse [state guides](https://homeloanagents.com/mortgage).";

export const downPaymentGuide: LearnGuideConfig = {
  path: "/learn/how-much-to-put-down-on-a-house",
  metadata: {
    title: "How much should you put down on a house?",
    description:
      "A down payment is a trade between cash in the bank and a monthly payment you can carry. Here is how to weigh it before you shop.",
  },
  crumbLabel: "Down payment",
  eyebrow: "Guide · Buying",
  h1: "How much should you put down on a house?",
  lead: "There is no single right percentage. The useful question is how much cash to bring to closing while keeping a cushion and a payment that fits your income and other debts. This guide is education, not a personalized quote.",
  metaLine: "Updated Dec 5, 2026 · 6 min read",
  toc: [
    { id: "trade-off", label: "The trade-off" },
    { id: "what-the-numbers-mean", label: "What 3%, 5%, 10% and 20% mean" },
    { id: "cushion", label: "Keep a cushion" },
    { id: "payment-fit", label: "Check the payment fit" },
    { id: "other-programs", label: "FHA and VA" },
    { id: "next-steps", label: "Run your own numbers" },
  ],
  tldr: [
    "A larger down payment usually means a smaller loan and a smaller monthly payment. It also means less cash left in the bank.",
    "On a conventional loan, a down payment under 20% might require private mortgage insurance, so that cost belongs in your comparison.",
    "Hold back an emergency cushion before you decide how much to bring to closing.",
    "The right amount is the one where the full payment, with taxes and insurance, still fits your income and your other monthly debts.",
  ],
  blocks: [
    {
      type: "h2",
      id: "trade-off",
      title: "The trade-off behind every down payment",
      paragraphs: [
        "A down payment is cash you put toward the price at closing. Whatever you do not pay in cash becomes the loan.",
        "A smaller down payment keeps more money in your accounts. It also means a larger loan, a larger monthly payment, and, on a conventional loan, mortgage insurance you might be required to buy.",
        "A larger down payment does the reverse. The loan is smaller and the payment is lighter, but your cash is tied up in the house. Money that goes into a home is hard to take back out.",
      ],
    },
    {
      type: "h2",
      id: "what-the-numbers-mean",
      title: "What 3%, 5%, 10% and 20% mean in practice",
      paragraphs: [
        "The CFPB says that in most cases a buyer needs at least 3% of the price down, and that many loan types and lenders ask for 5% or more.",
        "The CFPB also says a higher down payment generally means the loan is likely to cost less, and that lenders often look at the down payment in steps of 5% when they set loan costs.",
      ],
    },
    {
      type: "ul",
      items: [
        "3% down: available only on certain conventional programs. Fannie Mae allows a loan-to-value ratio up to 97% on a fixed-rate loan for a one-unit primary residence when at least one borrower is a first-time homebuyer as that page defines the term. Freddie Mac Home Possible offers 3% down with an income limit tied to area median income. These are agency program rules. Eligibility, mortgage insurance and costs depend on the program and your file, and not every program is available in every state.",
        "5% down: a common minimum for many loan types and lenders when a 3% program does not apply.",
        "10% down: a smaller loan than at 3% or 5%. Mortgage insurance usually still applies on a conventional loan.",
        "20% down: the CFPB says private mortgage insurance is something you might be required to buy on a conventional loan with a down payment under 20%, so this is the level where that line item typically goes away. Loans that skip mortgage insurance can carry other tradeoffs, so compare the full cost.",
      ],
    },
    {
      type: "callout",
      title: "A note on rates",
      body: "Different down payment levels can change how a loan is priced. Pricing depends on your loan and is shown on your Loan Estimate after you apply, so this guide does not quote any. Our guide to what affects your rate walks through the inputs.",
    },
    {
      type: "h2",
      id: "cushion",
      title: "Keep a cushion before you decide",
      paragraphs: [
        "The CFPB suggests starting from the monthly payment you can carry, then setting aside an emergency cushion of at least three to six months of expenses before deciding how much cash to bring to closing.",
        "Closing costs and prepaid items come out of your cash too. They are a separate list from the down payment. Our closing costs guide shows how the Loan Estimate groups them.",
        "Some programs also look at reserves, which is cash left after closing. A payment that fits on paper can still feel tight if the account is empty.",
      ],
    },
    {
      type: "h2",
      id: "payment-fit",
      title: "Check the full payment against income and debts",
      paragraphs: [
        "Principal and interest are only part of the monthly bill. Property taxes, homeowners insurance, HOA dues and mortgage insurance all count.",
        "The CFPB home loan toolkit describes a mortgage lending rule of thumb that the total monthly home payment stay at or below 28% of gross monthly income. It is a rule of thumb, not a requirement of any loan program. Fannie Mae sets a 36% maximum total debt-to-income ratio for manually underwritten loans, with higher figures allowed when the credit score and reserve requirements in its Eligibility Matrix are met, and up to 50% through Desktop Underwriter. These are planning lines, not a decision on a loan.",
        "A smaller down payment can push the payment over a line you want to stay under. A larger one can pull your cash below your cushion. Looking at both at once is the point of the exercise.",
        "If neither end fits, buyers often look at a different price range or a longer savings plan. A HUD-certified housing counselor can help weigh the options.",
      ],
    },
    {
      type: "h2",
      id: "other-programs",
      title: "FHA and VA use different rules",
      paragraphs: [
        "HUD Handbook 4000.1 allows an FHA down payment of 3.5% of the purchase price for borrowers who meet FHA requirements. Under that handbook, that level generally requires a credit score of 580 or higher, and scores from 500 to 579 are limited to a lower maximum loan-to-value ratio, which means a larger down payment. FHA mortgage insurance is a different product from conventional private mortgage insurance.",
        "VA says that in most cases VA-backed loans do not require a down payment, for eligible borrowers who meet VA and lender credit and income requirements. VA program fees, such as the funding fee, and closing costs can still apply.",
        "Eligibility for any of these depends on your file. See our FHA and VA pages for the overview.",
        licensingLine,
      ],
    },
    {
      type: "h2",
      id: "next-steps",
      title: "Run your own numbers, then talk to a person",
      paragraphs: [
        "Try a few down payment levels in the calculator above and read the monthly total next to the cash you would have left.",
        "Enter your own taxes, insurance, income and monthly debts rather than relying on example figures.",
        "When you are ready to talk through your own situation, a licensed loan officer can walk you through programs and next steps. A calculator cannot do that.",
      ],
    },
    {
      type: "callout",
      title: "Illustrative only",
      body: "The calculator uses simplified math, based on the numbers you enter. Your Loan Estimate after application is the number that counts.",
    },
  ],
  related: [
    { href: "/learn/how-much-house-can-i-afford", title: "How much house can I afford" },
    { href: "/learn/closing-costs", title: "Closing costs explained" },
    { href: "/learn/what-affects-your-rate", title: "What affects your rate" },
  ],
  sideCta: {
    eyebrow: "Ready to see where you stand?",
    title: "Check your readiness",
    body: "Share your contact details and a licensed team member will follow up about next steps. This is not an application or credit pull. No obligation.",
    href: "/get-started",
    linkLabel: "Start your inquiry",
  },
};

export const amortizationGuide: LearnGuideConfig = {
  path: "/learn/why-mortgage-payments-start-mostly-interest",
  metadata: {
    title: "Why most of an early mortgage payment goes to interest",
    description:
      "Early mortgage payments are mostly interest because the balance is at its highest. See how amortization shifts the split over time.",
  },
  crumbLabel: "Amortization",
  eyebrow: "Guide · Loan basics",
  h1: "Why is most of my mortgage payment going to interest?",
  lead: "If your first statements show more interest than principal, nothing is wrong. That is how a standard mortgage schedule works. This guide walks through why, how the split changes, and what it means for your budget.",
  metaLine: "Updated Dec 5, 2026 · 5 min read",
  toc: [
    { id: "balance-drives-interest", label: "Why the balance drives interest" },
    { id: "the-split-shifts", label: "How the split shifts" },
    { id: "see-the-schedule", label: "See the schedule" },
    { id: "whole-payment", label: "The whole payment" },
    { id: "extra-principal", label: "Paying extra" },
    { id: "next-steps", label: "Next steps" },
  ],
  tldr: [
    "Interest is charged on the balance you still owe, and the balance is largest at the start.",
    "On a typical fixed-rate loan the combined principal and interest payment stays the same while the split inside it changes.",
    "Only the principal portion of a payment reduces what you owe, so the balance falls slowly at first.",
    "Your full monthly payment also includes taxes and insurance, so check the whole figure against your income and debts.",
  ],
  blocks: [
    {
      type: "h2",
      id: "balance-drives-interest",
      title: "Why the balance drives the interest",
      paragraphs: [
        "Each month, the interest due is the balance you still owe multiplied by the monthly interest rate. At the very start the balance is the full loan, so the interest portion is at its largest.",
        "The CFPB describes it this way: at the beginning of a mortgage you owe more interest because the loan balance is high, so most of the payment goes to interest and the rest goes to principal.",
        "Lenders use a standard formula so that principal and interest together pay the loan off by the end of the term. The CFPB calls that process amortization.",
      ],
    },
    {
      type: "h2",
      id: "the-split-shifts",
      title: "How the split shifts over the years",
      paragraphs: [
        "Every payment that includes principal lowers the balance a little. A lower balance means less interest the next month.",
        "Because the total payment on a typical fixed-rate loan stays the same, the interest share shrinks and the principal share grows, a little more each month.",
        "Near the end of the term, most of each payment goes to the last of the principal.",
        "There is a month where principal becomes the larger piece. When that happens depends on the interest rate and the term. A shorter term or a lower rate moves it earlier. A longer term or a higher rate pushes it later.",
      ],
    },
    {
      type: "h2",
      id: "see-the-schedule",
      title: "See the schedule for yourself",
      paragraphs: [
        "The calculator below builds a month-by-month schedule once you enter your numbers. Look at the first payment, then scroll to a later year and compare.",
        "Change the loan amount, term and extra payment to see how the picture moves. Results are illustrations only, based on the numbers you enter.",
      ],
    },
    {
      type: "h2",
      id: "whole-payment",
      title: "Look at the whole payment, not just principal and interest",
      paragraphs: [
        "A schedule covers principal and interest only. The CFPB notes that the total monthly payment usually also includes homeowners insurance, property taxes, and mortgage insurance when the loan has it.",
        "Before a payment feels comfortable, compare the full figure with your income and monthly debts. The CFPB home loan toolkit describes a mortgage lending rule of thumb that the total monthly home payment stay at or below 28% of gross monthly income. It is a rule of thumb, not a requirement of any loan program. Fannie Mae sets a 36% maximum total debt-to-income ratio for manually underwritten loans, with higher figures allowed when the credit score and reserve requirements in its Eligibility Matrix are met.",
        "These are planning lines for education. A ratio under a line is not a decision on a loan.",
        licensingLine,
      ],
    },
    {
      type: "h2",
      id: "extra-principal",
      title: "What about paying extra principal?",
      paragraphs: [
        "Extra payments applied to principal reduce the balance, so less interest builds afterward. That can shorten the time it takes to pay the loan off.",
        "A bigger payment is only useful when it still fits your income, your other debts and your emergency cushion. If a loan has a prepayment term, your Loan Estimate and closing documents will say so.",
        "Whether to pay extra, choose a shorter term, or keep cash on hand is a personal budget decision. A loan officer can walk through the loan terms with you, and a tax or financial professional can help with the broader picture.",
      ],
    },
    {
      type: "h2",
      id: "next-steps",
      title: "Next steps",
      paragraphs: [
        "Run the schedule above with your own loan amount and term.",
        "Read how a Loan Estimate shows costs in our closing costs guide.",
        "When you are ready, start an inquiry to talk with a licensed loan officer about your situation.",
      ],
    },
    {
      type: "callout",
      title: "Illustrative only",
      body: "Calculators use simplified math based on the numbers you enter, and those results are not a quote. Your Loan Estimate after application shows the real terms.",
    },
  ],
  related: [
    { href: "/learn/how-much-house-can-i-afford", title: "How much house can I afford" },
    { href: "/learn/what-affects-your-rate", title: "What affects your rate" },
    { href: "/loans/fixed", title: "Fixed-rate" },
  ],
  sideCta: {
    eyebrow: "Want a real review?",
    title: "Check your readiness",
    body: "Share your contact details and a licensed team member will follow up about next steps. This is not an application or credit pull. No obligation.",
    href: "/get-started",
    linkLabel: "Start your inquiry",
  },
};

export const debtToIncomeGuide: LearnGuideConfig = {
  path: "/learn/debt-to-income-ratio-before-buying",
  metadata: {
    title: "What debt-to-income ratio to aim for before buying a home",
    description:
      "Learn the two debt-to-income ratios lenders review, the planning lines buyers use, and how paying down a debt can change your readiness.",
  },
  crumbLabel: "Debt-to-income",
  eyebrow: "Guide · Buying",
  h1: "What debt-to-income ratio should you have before buying a house?",
  lead: "Debt-to-income, or DTI, compares your monthly debt payments with your gross monthly income. There is no single magic number, but there are well-known planning lines. This guide shows how to read them and what moves them.",
  metaLine: "Updated Dec 5, 2026 · 6 min read",
  toc: [
    { id: "what-is-dti", label: "What DTI measures" },
    { id: "two-ratios", label: "Front-end and back-end" },
    { id: "what-to-aim-for", label: "What to aim for" },
    { id: "program-figures", label: "Program figures" },
    { id: "what-moves-it", label: "What moves your ratio" },
    { id: "next-steps", label: "Next steps" },
  ],
  tldr: [
    "DTI is your monthly debt payments divided by your gross (before tax) monthly income.",
    "A widely used rule of thumb pairs housing at or below 28% of gross income with total debts at or below 36%. It is a planning guide, not a requirement of any loan program.",
    "Loan programs publish their own figures, and some allow higher ratios with documented strengths. Being under a program figure does not mean a payment fits your budget.",
    "Lowering a monthly debt or choosing a lower housing payment are the usual levers.",
  ],
  blocks: [
    {
      type: "h2",
      id: "what-is-dti",
      title: "What debt-to-income measures",
      paragraphs: [
        "The CFPB defines a debt-to-income ratio as all monthly debt payments divided by gross monthly income. Gross income is what you earn before taxes.",
        "The CFPB also notes that different loan products and lenders use different limits.",
        "Think of DTI as a readiness check on whether your payments leave enough room in your income. It is one input among several, alongside credit, assets and the property.",
      ],
    },
    {
      type: "h2",
      id: "two-ratios",
      title: "Front-end and back-end ratios",
      paragraphs: [
        "Front-end DTI, sometimes called the housing ratio, is the monthly housing payment divided by gross income. Housing usually means principal, interest, property taxes, homeowners insurance, HOA dues and mortgage insurance if it applies.",
        "Back-end DTI adds your other monthly debts, such as car loans, student loans, personal loans and the minimum payment on credit cards, to the housing payment before dividing by the same income.",
        "For credit cards, lenders generally count the minimum payment, not the balance.",
      ],
    },
    {
      type: "h2",
      id: "what-to-aim-for",
      title: "What to aim for",
      paragraphs: [
        "The CFPB home loan toolkit describes a rule of thumb for lending: keep the total monthly home payment at or below 28% of gross monthly income. A lender may go higher or lower after reviewing the full file.",
        "Fannie Mae's Selling Guide sets a 36% maximum total debt-to-income ratio for manually underwritten loans. It can go up to 45% when the credit score and reserve requirements in its Eligibility Matrix are met, and up to 50% for loans run through Desktop Underwriter. The same page lists transactions with lower maximums.",
        "The 28% and 36% pairing is a widely used rule of thumb, not an agency rule. The 28% comes from the CFPB toolkit's rule of thumb, and Fannie Mae's 36% is a manual underwriting maximum that can be exceeded. Treat both as planning lines, not a decision on a loan.",
      ],
    },
    {
      type: "h2",
      id: "program-figures",
      title: "Program figures are context, not targets",
      paragraphs: [
        "HUD Handbook 4000.1 lists manual underwriting ratio matrices for FHA loans. Loans run through an automated underwriting system are evaluated by that system, so these figures are not the only path. For a credit score of 580 or above, it lists 31% housing and 43% total when no compensating factors are required, and higher bands when the compensating factors it names are documented.",
        "The VA underwriting regulation, 38 CFR 36.4340, states a debt-to-income standard of 41% or less and weighs residual income alongside it. A ratio above 41% is not an automatic outcome, and it can call for closer review.",
        "A ratio under one of these figures is not the same as a payment that fits your life. If the housing payment leaves little room for savings, repairs or a cushion, a higher published limit does not change that.",
        "Eligibility depends on the program and on your full file. See our conventional, FHA and VA pages for overviews.",
        licensingLine,
      ],
    },
    {
      type: "h2",
      id: "what-moves-it",
      title: "What moves your ratio",
      paragraphs: [
        "Monthly debts. When a loan with a monthly payment is paid off, that payment is no longer counted in the back-end ratio. Paying a debt down only changes the ratio if it lowers the required monthly payment. Whether paying off a debt makes sense also depends on the cash you will need for closing and reserves.",
        "The housing payment. A different price range, a larger down payment, or a different program changes the housing line. Each has tradeoffs, and a larger down payment uses cash you may also want as a cushion.",
        "Minimums, not balances. Lowering a card balance helps the ratio when it lowers the required minimum, and it can also affect credit utilization. Our credit score basics guide covers the credit side.",
        "Documented income. Income counts when it is stable and verifiable.",
        "Cash used to pay off a debt is no longer available for closing costs or reserves, so weigh both before moving money. A loan officer or a HUD-certified housing counselor can help you think it through.",
      ],
    },
    {
      type: "h2",
      id: "next-steps",
      title: "Run your own numbers, then check your readiness",
      paragraphs: [
        "Add up the monthly payments you make today, before any housing payment.",
        "Use the calculator above to enter your income, a target housing payment, and each debt. Read the front-end ratio against the housing line, then the back-end ratio against the total line.",
        "If a ratio is over the line you want to stay under, change one thing at a time, such as a debt or the housing payment, and run it again.",
        "When you are ready to talk through your situation, a licensed loan officer can walk you through next steps.",
      ],
    },
    {
      type: "callout",
      title: "Illustrative only",
      body: "Calculators use simplified math based on the numbers you enter, and those results are not a quote. Underwriting reviews income, debts, credit and the property.",
    },
  ],
  related: [
    { href: "/learn/how-much-house-can-i-afford", title: "How much house can I afford" },
    { href: "/calculators/affordability", title: "Affordability calculator (illustrative)" },
    { href: "/learn/credit-score-basics", title: "Credit score basics" },
  ],
  sideCta: {
    eyebrow: "Not sure where you stand?",
    title: "Check your readiness",
    body: "Share your contact details and a licensed team member will follow up about next steps. This is not an application or credit pull. No obligation.",
    href: "/get-started",
    linkLabel: "Start your inquiry",
  },
};

export const learnGuideByPath: Record<string, LearnGuideConfig> = {
  "/learn/mortgage-process": mortgageProcessGuide,
  "/learn/what-affects-your-rate": whatAffectsRateGuide,
  "/learn/closing-costs": closingCostsGuide,
  "/learn/how-much-house-can-i-afford": affordGuide,
  "/learn/credit-score-basics": creditScoreGuide,
  [downPaymentGuide.path]: downPaymentGuide,
  [amortizationGuide.path]: amortizationGuide,
  [debtToIncomeGuide.path]: debtToIncomeGuide,
};

export const learnHubArticles = [
  {
    href: "/learn/how-a-flat-origination-fee-works",
    category: "Pricing & fees",
    title: "How a flat origination fee works",
    lead: "Percentage vs. flat pricing, illustrative comparisons, and what Section A includes.",
    readTime: "6 min read",
  },
  {
    href: mortgageProcessGuide.path,
    category: "Process",
    title: mortgageProcessGuide.metadata.title,
    lead: mortgageProcessGuide.lead,
    readTime: "7 min read",
  },
  {
    href: whatAffectsRateGuide.path,
    category: "Pricing factors",
    title: whatAffectsRateGuide.metadata.title,
    lead: whatAffectsRateGuide.lead,
    readTime: "6 min read",
  },
  {
    href: closingCostsGuide.path,
    category: "Disclosures",
    title: closingCostsGuide.metadata.title,
    lead: closingCostsGuide.lead,
    readTime: "7 min read",
  },
  {
    href: affordGuide.path,
    category: "Budget",
    title: affordGuide.metadata.title,
    lead: affordGuide.lead,
    readTime: "6 min read",
  },
  {
    href: creditScoreGuide.path,
    category: "Credit",
    title: creditScoreGuide.metadata.title,
    lead: creditScoreGuide.lead,
    readTime: "5 min read",
  },
  {
    href: downPaymentGuide.path,
    category: "Buying",
    title: downPaymentGuide.metadata.title,
    lead: downPaymentGuide.lead,
    readTime: "6 min read",
  },
  {
    href: amortizationGuide.path,
    category: "Loan basics",
    title: amortizationGuide.metadata.title,
    lead: amortizationGuide.lead,
    readTime: "5 min read",
  },
  {
    href: debtToIncomeGuide.path,
    category: "Buying",
    title: debtToIncomeGuide.metadata.title,
    lead: debtToIncomeGuide.lead,
    readTime: "6 min read",
  },
];