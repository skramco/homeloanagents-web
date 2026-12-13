import { APPLY_URL } from "./constants";
import type { LicensedStateCode } from "./licensedStates";
import { stateLicenseBlocks } from "./licenseStates";

export type StateHubStatus = "licensed" | "ta" | "not_accepting";

export type RichPart =
  | { kind: "text"; text: string }
  | { kind: "internal"; href: string; label: string }
  | { kind: "external"; href: string; label: string }
  | { kind: "phone" };

export type RichBlock =
  | { kind: "p"; parts: RichPart[] }
  | { kind: "ul"; items: RichPart[][] }
  | { kind: "notice"; text: string }
  | { kind: "programs" }
  | { kind: "costCards" }
  | { kind: "lookups" }
  | { kind: "steps" };

export type IconName =
  | "shield"
  | "key"
  | "map"
  | "sun"
  | "home"
  | "handshake"
  | "doc"
  | "stamp"
  | "calendar"
  | "coins"
  | "search"
  | "chat";

export type HubImage = {
  /** base path without size/format, e.g. "/images/states/california-hero" */
  base: string;
  alt: string;
  focal: { x: number; y: number };
  credit: string;
  source: { kind: "generated" | "unsplash" | "pexels" | "owned" | "wikimedia"; url?: string; author?: string; license: string };
};

export type HubHighlight = { icon: IconName; title: string; text: string };
export type HubProgram = {
  icon: IconName;
  name: string;
  summary: string;
  href: string;
  linkLabel: string;
  agency: string;
};
export type HubCostItem = { icon: IconName; title: string; text: RichPart[] };
export type HubSection = {
  id: string;
  heading: string;
  icon?: IconName;
  blocks: RichBlock[];
  highlight?: { label?: string; text: string };
};

export type HubFaq = {
  q: string;
  a: RichPart[];
};

export type StateHub = {
  status: StateHubStatus;
  live: boolean;
  slug: string;
  code: string;
  name: string;
  title: string;
  description: string;
  canonicalPath: string;
  h1: string;
  lead: RichPart[];
  indexLabel: string;
  indexSummary: string;
  sections: HubSection[];
  faqs: HubFaq[];
  faqTitle: string;
  hero?: HubImage;
  intro?: string;
  highlights?: HubHighlight[];
  license?: { label: string; value: string }[];
  programs?: HubProgram[];
  programsNote?: string;
  pullQuote?: string;
  closingCosts?: { items: HubCostItem[] };
  cardImage?: Pick<HubImage, "base" | "alt" | "focal">;
  /** When omitted, the steps block renders HUB_STEPS. */
  steps?: { title: string; text: string }[];
};

export const NMLS_COMPANY = "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/34381";
export const NMLS_INDIVIDUAL = "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/1192984";
const FHFA_2026 =
  "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026";
const FHFA_2027 =
  "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027";
export const FHFA_COUNTY = "https://www.fhfa.gov/data/conforming-loan-limit";
const FHFA_CLL = "https://www.fhfa.gov/CLL";
const HUD_LOOKUP = "https://entp.hud.gov/idapp/html/hicostlook.cfm";

export function text(value: string): RichPart {
  return { kind: "text", text: value };
}

export function external(href: string, label = href): RichPart {
  return { kind: "external", href, label };
}

export function internal(href: string, label: string): RichPart {
  return { kind: "internal", href, label };
}

const phone: RichPart = { kind: "phone" };

const COMPANY_CARD = "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.";

const HUB_LO_OVERRIDE: Partial<Record<LicensedStateCode, string>> = {
  AZ: "Loan officer: Mark Ramirez, NMLS #1192984.",
  FL: "Loan officer: Mark Ramirez, NMLS #1192984.",
  WA: "Loan officer: Mark Ramirez (MLO-1192984), NMLS #1192984.",
  NV: "Loan officer: Mark Ramirez, NMLS #1192984.",
  VA: "Loan officer: Mark Ramirez, NMLS #1192984.",
  ID: "Loan officer: Mark Ramirez, NMLS #1192984.",
  SD: "Loan officer: Mark Ramirez, NMLS #1192984.",
};

/** License card rows for a future or live hub. Does not change /licensing copy. */
export function hubLicenseCard(code: LicensedStateCode): { label: string; value: string }[] {
  const block = stateLicenseBlocks().find((entry) => entry.stateCode === code);
  if (!block) return [];
  const prefix = `${block.title}: `;
  const licenseValue = block.licenseLines
    .map((line) => (line.startsWith(prefix) ? line.slice(prefix.length) : line))
    .join(" ");
  const officer = HUB_LO_OVERRIDE[code] ?? block.loanOfficerLine;
  const officerValue = officer.replace(/^Loan officer:\s*/, "");
  const rows = [
    { label: "Company", value: COMPANY_CARD },
    { label: code === "CO" ? "Colorado registration" : `${block.title} license`, value: licenseValue },
    { label: "Loan officer", value: officerValue },
  ];
  if (code === "CO") {
    rows.push({ label: "Phone", value: "(417) 524-3687" });
  }
  return rows;
}

export const HUB_STEPS: { title: string; text: string }[] = [
  { title: "You share your goals", text: "Tell us about the home and what matters to you." },
  { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
  { title: "A licensed loan officer reviews", text: "Your options are reviewed by a person." },
  { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
];

export const HUB_LOOKUPS: { label: string; text: string; href: string }[] = [
  { label: "Conforming limits", text: "FHFA county list and map", href: FHFA_COUNTY },
  { label: "FHA limits", text: "HUD's official lookup", href: HUD_LOOKUP },
];

export const CALLBACK_MICROCOPY =
  "We do not promise a live conversation on that call, and we do not promise a callback.";

export const TALK_MICROCOPY =
  "This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date. United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.";

const loanLimitLinks: RichBlock = {
  kind: "ul",
  items: [
    [external(FHFA_2026, "2026 announcement")],
    [external(FHFA_2027, "2027 announcement")],
    [external(FHFA_COUNTY, "County lists and map"), text(" and "), external(FHFA_CLL, "CLL page")],
  ],
};

const stateHubs: StateHub[] = [
  {
    // internal flag only; public copy is informational only and does not call an originator licensed in this state
    status: "licensed",
    live: true,
    slug: "alabama",
    code: "AL",
    name: "Alabama",
    title: "Alabama home loans",
    description:
      "Alabama mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/alabama",
    h1: "Alabama home loans with HomeLoanAgents",
    indexLabel: "Alabama home loans",
    indexSummary:
      "AHFA programs, loan-limit lookups, and deed tax, mortgage tax, and recording customs. United Fidelity Funding Corp. holds an Alabama Consumer Credit License.",
    hero: {
      base: "/images/states/alabama-hero",
      alt: "Sunlit white two-story Southern home with a deep columned front porch and dark shutters, framed by tall pines and moss-draped oaks at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative Alabama neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a white Southern home with a deep front porch under tall pines, a home near the Gulf Coast, or a little more room outside the city. Wherever your Alabama home is, this guide walks you through the state programs, county loan limits, and recording customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Alabama consumer credit license",
        text: "United Fidelity Funding Corp. holds a Consumer Credit License issued by the Alabama State Banking Department.",
      },
      {
        icon: "stamp",
        title: "Deed tax and mortgage tax",
        text: "Alabama imposes recordation taxes on many deeds and mortgages offered for record.",
      },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "AHFA First Step and Step Up homebuyer programs." },
    ],
    license: hubLicenseCard("AL"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "First Step",
        agency: "Alabama Housing Finance Authority",
        summary:
          "An AHFA mortgage program for first-time or repeat homebuyers purchasing a home in Alabama, offered through participating lenders, with down payment assistance secured by a second mortgage. Terms and eligibility are set by AHFA.",
        href: "https://www.ahfa.com/programs/homeownership/available-programs/first-step-mortgage-revenue-bonds",
        linkLabel: "Read about First Step",
      },
      {
        icon: "coins",
        name: "Step Up",
        agency: "Alabama Housing Finance Authority",
        summary:
          "An AHFA homeownership program for moderate-income home buyers who need help with the down payment, with assistance secured by a second mortgage. Terms and eligibility are set by AHFA.",
        href: "https://www.ahfa.com/programs/homeownership/available-programs/step-up",
        linkLabel: "Read about Step Up",
      },
      {
        icon: "key",
        name: "AHFA available programs",
        agency: "Alabama Housing Finance Authority",
        summary:
          "AHFA publishes its homebuyer programs, including First Step, Step Up, and the Affordable Income Subsidy Grant, on its official programs page. Terms and eligibility are set by AHFA.",
        href: "https://www.ahfa.com/programs/homeownership/available-programs",
        linkLabel: "Read about AHFA programs",
      },
      {
        icon: "search",
        name: "Find an AHFA lender",
        agency: "Alabama Housing Finance Authority",
        summary:
          "AHFA publishes a list of participating lenders on its how-do-I-apply page. Check AHFA's official page for current lenders and program rules.",
        href: "https://www.ahfa.com/programs/homeownership/how-do-i-apply",
        linkLabel: "Find a participating lender",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be an AHFA participating lender. Check AHFA's official site for current rules and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Alabama, the deed tax and mortgage tax, county loan limits, and recording customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Deed tax and mortgage tax",
          text: [
            text(
              "Alabama imposes a recordation tax on many deeds and on mortgages offered for record, unless an exception applies. This page does not quote a tax amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text("Title work, settlement, and recording are handled by the closing professional named for your transaction."),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text(
              "The deed and mortgage are recorded in the probate office of the county where the property is located. Recording practices can vary by county.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association charges, are common items on an Alabama purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Consumer Credit License issued by the Alabama State Banking Department. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Alabama FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#alabama", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How an Alabama loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Alabama",
        icon: "home",
        highlight: {
          text: "AHFA's First Step program is open to first-time or repeat homebuyers, and AHFA down payment assistance is secured by a second mortgage. Step Up is for moderate-income home buyers who need help with the down payment. Confirm those details on the official program pages, because rules can change.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Alabama Housing Finance Authority (AHFA) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Alabama housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Alabama Housing Finance Authority (AHFA) offers homebuyer mortgage programs and down payment assistance through its participating lenders.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Alabama",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Alabama",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Alabama imposes a privilege or license tax, often called a recordation tax, on many deeds and on mortgages offered for record. See the ",
              ),
              external(
                "https://www.revenue.alabama.gov/tax-types/recordation-tax/",
                "Alabama Department of Revenue recordation tax page",
              ),
              text(
                ". Deeds and mortgages are recorded in the probate office of the county where the property is located. This page does not quote a tax or fee amount. Your closing professional can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss an Alabama purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold an Alabama consumer credit license?",
        a: [
          text(
            "United Fidelity Funding Corp., Consumer Credit License No. 23184, issued by the Alabama State Banking Department. NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984. The consumer phone is (417) 524-3687. This page is general information only. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Alabama?",
        a: [
          text(
            "The Alabama Housing Finance Authority publishes homebuyer programs, including First Step and Step Up, on its official site. Eligibility and participating lenders are set by AHFA and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Alabama county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Alabama charge a deed tax or mortgage tax?",
        a: [
          text(
            "Alabama imposes a recordation tax on many deeds and on mortgages offered for record, unless an exception applies. Ask your closing professional, or use the Alabama Department of Revenue recordation tax page, for what applies to your property. This page does not quote a tax amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about an Alabama property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "arizona",
    code: "AZ",
    name: "Arizona",
    title: "Arizona home loans",
    description:
      "Licensed Arizona mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/arizona",
    h1: "Arizona home loans with HomeLoanAgents",
    indexLabel: "Arizona home loans",
    indexSummary:
      "Licensed in Arizona. Arizona IDA Home Plus programs, loan-limit lookups, and escrow and recording customs.",
    hero: {
      base: "/images/states/arizona-hero",
      alt: "Adobe-style desert home with a covered porch and saguaro cactus against Arizona mountains at golden hour",
      focal: { x: 68, y: 52 },
      credit: "Illustrative Arizona neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is an adobe home with a saguaro in the yard, a stucco house in a growing suburb, or a little more room at the edge of town. Wherever your Arizona home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      { icon: "shield", title: "Licensed in Arizona", text: "Mortgage banker license No. BK-2015110 from Arizona DIFI." },
      { icon: "stamp", title: "No state transfer tax", text: "Arizona does not impose a state real estate transfer tax." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "Arizona IDA Home Plus down payment help." },
    ],
    license: hubLicenseCard("AZ"),
    programs: [
      {
        icon: "home",
        name: "HOME+Plus",
        agency: "Arizona IDA",
        summary:
          "An Arizona IDA down payment and closing cost assistance program, offered statewide through participating lenders. Terms and eligibility are set by the Arizona IDA.",
        href: "https://homeplusaz.com/",
        linkLabel: "Read about HOME+Plus",
      },
      {
        icon: "key",
        name: "Arizona Department of Housing homebuyer programs",
        agency: "Arizona Department of Housing",
        summary:
          "Official homebuyer program information published by the Arizona Department of Housing. Terms and availability are set by the agency and can change.",
        href: "https://housing.az.gov/general-public/programs-homebuyers",
        linkLabel: "View housing.az.gov programs",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a participating lender for these programs. Check the official sites for current rules, education requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Arizona, escrow, county loan limits, and recording customs each follow local and state rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "No state transfer tax",
          text: [
            text("Arizona does not impose a state real estate transfer tax. See "),
            external("https://azleg.gov/const/9/24.htm", "Arizona Constitution Article IX, Section 24"),
            text("."),
          ],
        },
        {
          icon: "key",
          title: "Escrow holder",
          text: [
            text("A licensed escrow agent, often a title company, usually holds the funds and documents until closing."),
          ],
        },
        {
          icon: "shield",
          title: "Title insurance",
          text: [
            text(
              "Owner and lender title policies are common on an Arizona purchase. Insurers file their own premium schedules. This page does not quote a premium.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and affidavit",
          text: [
            text(
              "The deed is recorded with the county recorder. Most deeds are accompanied by an affidavit of property value unless an exemption applies.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Arizona mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Arizona FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#arizona", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How an Arizona loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Arizona",
        icon: "home",
        highlight: {
          text: "The Arizona IDA Home Plus program does not require you to be a first-time buyer. Other official programs may have different rules, including a three-year first-time buyer definition. Confirm the rules on the official program page.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Arizona has official homebuyer and down payment assistance programs that may be offered through participating lenders. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Arizona housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Arizona Industrial Development Authority (Arizona IDA) offers down payment assistance programs through participating lenders. The Arizona Department of Housing also publishes homebuyer program information.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Arizona",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Arizona",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Arizona purchases typically close through a licensed escrow agent, often a title company. Who pays which charge is set by the purchase contract and local custom. Arizona does not impose a state real estate transfer tax. Article IX, Section 24 of the Arizona Constitution bars new taxes or stamp requirements on transferring an interest in real property (",
              ),
              external("https://azleg.gov/const/9/24.htm", "Arizona Constitution Article IX, Section 24"),
              text(
                "). Title insurance premiums in Arizona are filed by each insurer, not set as a single statewide schedule. Most deeds are recorded with an affidavit of property value unless an exemption applies. This page does not quote a fee or premium. Your escrow officer or the county recorder can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss an Arizona purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in Arizona?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp. holds an Arizona Mortgage Banker License, No. BK-2015110, issued by the Arizona Department of Insurance and Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What homebuyer programs are available in Arizona?",
        a: [
          text(
            "The Arizona IDA publishes HOME+Plus, a statewide down payment and closing cost assistance program, on its official site. The Arizona Department of Housing also publishes homebuyer program information. Eligibility and participating lenders are set by those agencies and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Arizona county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Arizona charge a state transfer tax?",
        a: [
          text(
            "No. Arizona does not impose a state real estate transfer tax. The Arizona Constitution bars new taxes or stamp requirements on transferring an interest in real property. Recording and title charges may still apply. Ask your escrow officer what applies to your property.",
          ),
        ],
      },
      {
        q: "Can I call with questions about an Arizona property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "california",
    code: "CA",
    name: "California",
    title: "California home loans",
    description:
      "Licensed California mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/california",
    h1: "California home loans with HomeLoanAgents",
    indexLabel: "California home loans",
    indexSummary:
      "Licensed in California. CalHFA programs, loan-limit lookups, and escrow and transfer-tax customs.",
    hero: {
      base: "/images/states/california-hero",
      alt: "Sunlit Spanish-style and Craftsman bungalows on a palm-lined California street at golden hour",
      focal: { x: 58, y: 55 },
      credit: "Illustrative California neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a bungalow with a lemon tree out back, a condo close to the coast, or a little more room inland. Wherever your California home is, this guide walks you through the state programs, county loan limits, and escrow customs that shape a purchase here.",
    highlights: [
      { icon: "shield", title: "Licensed in California", text: "DFPI license under the California Financing Law." },
      { icon: "key", title: "Escrow-style closings", text: "Most purchases close through an escrow holder." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "CalHFA first-mortgage and down payment help." },
    ],
    license: hubLicenseCard("CA"),
    programs: [
      {
        icon: "home",
        name: "CalHFA homebuyer loan programs",
        agency: "CalHFA",
        summary: "The official index of CalHFA first-mortgage programs and their rules.",
        href: "https://www.calhfa.ca.gov/homebuyer/programs/index.htm",
        linkLabel: "View the program index",
      },
      {
        icon: "coins",
        name: "MyHome Assistance Program",
        agency: "CalHFA",
        summary: "A CalHFA down payment assistance program. Terms and eligibility are set by CalHFA.",
        href: "https://www.calhfa.ca.gov/homebuyer/programs/myhome.htm",
        linkLabel: "Read about MyHome",
      },
      {
        icon: "sun",
        name: "California Dream For All",
        agency: "CalHFA",
        summary: "A CalHFA down payment assistance program for first-time buyers who meet its rules.",
        href: "https://www.calhfa.ca.gov/dream/",
        linkLabel: "Read about Dream For All",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a CalHFA-authorized lender. Check CalHFA's official site for current rules, education requirements, and participating lenders.",
    pullQuote:
      "In California, escrow, county loan limits, and transfer tax each follow local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "key",
          title: "Escrow holder",
          text: [
            text(
              "A licensed escrow company or a title company offering escrow services usually handles the closing.",
            ),
          ],
        },
        {
          icon: "stamp",
          title: "Documentary transfer tax",
          text: [
            text("Counties may impose it when a deed is recorded, and some cities add their own. See "),
            external(
              "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=11911",
              "Revenue and Taxation Code section 11911",
            ),
            text("."),
          ],
        },
        {
          icon: "shield",
          title: "Title and recording",
          text: [text("Title insurance and recording charges are common items on a California purchase.")],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [text("Prepaid taxes and insurance, plus any homeowners association or transfer charges.")],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the California mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(
        " page. We do not promise a live conversation on that call, and we do not promise a callback.",
      ),
    ],
    faqTitle: "California FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The full company license block, including the California Financing Law license number, is on our ",
              ),
              internal("/licensing#california", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a California loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in California",
        icon: "home",
        highlight: {
          text: "Many programs treat you as a first-time buyer if you have not owned and occupied a primary residence in the last three years. Confirm that definition on the official program page, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "California has official first-time buyer programs that may be offered through lenders the state has authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "California housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The California Housing Finance Agency (CalHFA) offers first-mortgage and down payment assistance programs through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
          {
            kind: "p",
            parts: [
              text("CalHFA also explains borrower eligibility, including its "),
              external("https://www.calhfa.ca.gov/homebuyer/borrower.htm", "first-time homebuyer definition"),
              text(". Local city, county, and nonprofit programs may also exist; this page does not list every one."),
            ],
          },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in California",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "FHFA sets annual conforming limits. For 2026, the baseline for a one-unit property in most of the United States is $832,750, and the high-cost ceiling is $1,249,125. Several California counties are high-cost areas and use a county-specific limit up to that ceiling. For loans the Enterprises acquire in 2027, FHFA has announced a baseline of $855,400 and a high-cost ceiling of $1,283,100. Look up the property county on FHFA's official list rather than assuming a number.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
          {
            kind: "p",
            parts: [
              text("FHA limits are set by HUD and also vary by county. Use "),
              external(HUD_LOOKUP, "HUD's official lookup"),
              text(
                ". A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in California",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "California purchases typically close through an escrow holder, often a licensed escrow company or a title company offering escrow services, rather than a required attorney closing. The California Department of Real Estate publishes a ",
              ),
              external(
                "https://www.dre.ca.gov/files/pdf/re23.pdf",
                "consumer pamphlet on the escrow process (RE 23)",
              ),
              text(
                ". Who pays which closing charge is set by the purchase contract and local custom, and it can vary by county.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "California counties may impose a documentary transfer tax when a deed is recorded. Some cities add their own transfer tax. The statutory framework is in ",
              ),
              external(
                "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=11911",
                "Revenue and Taxation Code section 11911",
              ),
              text(
                ". This page does not quote a tax amount. Your escrow officer or the county recorder can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a California purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in California?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp. is licensed by the California Department of Financial Protection and Innovation under the California Financing Law. Mark Ramirez, NMLS #1192984, holds a California mortgage loan originator license. Loans made or arranged pursuant to a California Financing Law license. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in California?",
        a: [
          text(
            "CalHFA publishes first-mortgage and down payment assistance programs, including the MyHome Assistance Program and California Dream For All, on its official site. Eligibility and participating lenders are set by CalHFA and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my California county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Who pays transfer tax and escrow charges in California?",
        a: [
          text(
            "The purchase contract and local custom decide. Counties may charge a documentary transfer tax, and some cities add a city tax. Ask your escrow officer for the amounts that apply to your property.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a California property?",
        a: [
          text("Yes. Call "),
          phone,
          text(
            " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    // internal flag only; Colorado public copy uses registration wording and is informational only
    status: "licensed",
    live: true,
    slug: "colorado",
    code: "CO",
    name: "Colorado",
    title: "Colorado home loans",
    description:
      "Colorado mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Regulated by the Division of Real Estate. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/colorado",
    h1: "Colorado home loans with HomeLoanAgents",
    indexLabel: "Colorado home loans",
    indexSummary:
      "CHFA programs, loan-limit lookups, and documentary fee and closing customs. Regulated by the Division of Real Estate.",
    hero: {
      base: "/images/states/colorado-hero",
      alt: "Sunlit mountain-craftsman home with a stone and timber porch, aspens, and mountain peaks at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative Colorado neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a mountain-view home near the Front Range, a townhome in the city, or a little more room on the plains. Wherever your Colorado home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Colorado mortgage company registration",
        text: "United Fidelity Funding Corp. is regulated by the Division of Real Estate.",
      },
      { icon: "stamp", title: "Documentary fee", text: "Colorado imposes it when many deeds are recorded." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "CHFA first mortgage and down payment assistance programs." },
    ],
    license: hubLicenseCard("CO"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "CHFA FirstStep",
        agency: "Colorado Housing and Finance Authority",
        summary:
          "A CHFA first-mortgage program for first-time buyers, qualified veterans, and some repeat buyers purchasing in targeted areas, with a down payment assistance option. Terms, limits, and eligibility are set by CHFA.",
        href: "https://www.chfainfo.com/single-family-participating-lenders/chfa-firststep",
        linkLabel: "Read about CHFA FirstStep",
      },
      {
        icon: "key",
        name: "CHFA FirstGeneration",
        agency: "Colorado Housing and Finance Authority",
        summary:
          "A CHFA first-mortgage program for first-generation homebuyers, with a down payment assistance option. All borrowers must be first-time buyers, and CHFA publishes the first-generation definition. Terms and eligibility are set by CHFA.",
        href: "https://www.chfainfo.com/homeownership/chfa-firstgeneration-program",
        linkLabel: "Read about CHFA FirstGeneration",
      },
      {
        icon: "coins",
        name: "CHFA down payment assistance",
        agency: "Colorado Housing and Finance Authority",
        summary:
          "CHFA publishes down payment and closing cost assistance options that are used with a CHFA first mortgage, offered as a grant or as a second mortgage depending on the option. Terms, availability, and repayment rules are set by CHFA.",
        href: "https://www.chfainfo.com/homeownership/down-payment-assistance",
        linkLabel: "Read about down payment assistance",
      },
      {
        icon: "sun",
        name: "Homebuyer education",
        agency: "Colorado Housing and Finance Authority",
        summary:
          "CHFA requires borrowers to complete CHFA homebuyer education before closing. Confirm current class and certificate rules on the official page.",
        href: "https://www.chfainfo.com/homeownership/homebuyer-education",
        linkLabel: "Find homebuyer education",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a CHFA participating lender. Check CHFA's official site for current rules, education requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Colorado, the documentary fee, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Documentary fee",
          text: [
            text(
              "Colorado imposes this fee when many deeds are recorded, and the county clerk and recorder collects it. Who pays it is usually set by the purchase contract. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A title company or closing agent usually handles a Colorado purchase, including title insurance and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and transfer declaration",
          text: [
            text(
              "The deed and mortgage are recorded with the county clerk and recorder. A transfer declaration is typically submitted with the deed. Recording practices vary by county.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Colorado purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Regulated by the Division of Real Estate. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Colorado FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company registration block is on our "),
              internal("/licensing#colorado", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Colorado loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Colorado",
        icon: "home",
        highlight: {
          text: "CHFA generally treats you as a first-time buyer if you have not owned a home in the prior three years. FirstStep also allows qualified veterans and some repeat buyers purchasing in targeted areas, and FirstGeneration adds its own first-generation homebuyer definition. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Colorado Housing and Finance Authority (CHFA) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Colorado housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Colorado Housing and Finance Authority (CHFA) offers first-mortgage and down payment assistance programs through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Colorado",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Colorado",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Colorado purchases typically close with a title company or closing agent, rather than a required attorney closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Colorado imposes a documentary fee when a deed or other instrument conveying real property is recorded, and the county clerk and recorder collects it. See the ",
              ),
              external(
                "https://arl.colorado.gov/chapter-4-assessment-math",
                "Colorado Assessors' Library documentary fee section",
              ),
              text(
                ". This page does not quote a fee amount. A Real Property Transfer Declaration is typically submitted with the deed, and some local governments may impose their own taxes or fees. Your closing agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Colorado purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents registered to do mortgage business in Colorado?",
        a: [
          text(
            "United Fidelity Funding Corp., Mortgage Company Registration, NMLS #34381. Regulated by the Division of Real Estate. Loan officer: Mark Ramirez, NMLS #1192984. The consumer phone is (417) 524-3687. This page is general information only. The full registration block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Colorado?",
        a: [
          text(
            "The Colorado Housing and Finance Authority publishes first-mortgage and down payment assistance programs, including CHFA FirstStep and CHFA FirstGeneration, on its official site. Eligibility, education requirements, and participating lenders are set by CHFA and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Colorado county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Colorado charge a documentary fee?",
        a: [
          text(
            "Yes. Colorado imposes a documentary fee when a deed or other instrument conveying real property is recorded, and the county clerk and recorder collects it. Who pays it is usually set by the purchase contract. Ask your closing agent, or use the Colorado Assessors' Library page, for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Colorado property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "florida",
    code: "FL",
    name: "Florida",
    title: "Florida home loans",
    description:
      "Licensed Florida mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/florida",
    h1: "Florida home loans with HomeLoanAgents",
    indexLabel: "Florida home loans",
    indexSummary:
      "Licensed in Florida. Florida Housing programs, loan-limit lookups, and documentary stamp and closing customs.",
    hero: {
      base: "/images/states/florida-hero",
      alt: "Sunlit pastel coastal bungalow with a front porch and palm trees on a quiet Florida street at golden hour",
      focal: { x: 62, y: 52 },
      credit: "Illustrative Florida neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a pastel bungalow with palms out front, a condo near the water, or a little more room inland. Wherever your Florida home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      { icon: "shield", title: "Licensed in Florida", text: "Mortgage lender license from the Florida Office of Financial Regulation." },
      { icon: "stamp", title: "Documentary stamp tax", text: "Florida imposes it on many deeds and recorded notes." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "Florida Housing first-mortgage and down payment help." },
    ],
    license: hubLicenseCard("FL"),
    programs: [
      {
        icon: "home",
        name: "Florida Housing Homebuyer Program",
        agency: "Florida Housing",
        summary:
          "The official Florida Housing first-mortgage program for eligible first-time buyers, offered through participating lenders.",
        href: "https://www.floridahousing.org/programs/homebuyer-overview-page",
        linkLabel: "View the homebuyer overview",
      },
      {
        icon: "coins",
        name: "Florida Assist",
        agency: "Florida Housing",
        summary:
          "A Florida Housing down payment and closing cost assistance program used with a Florida Housing first mortgage. Terms and eligibility are set by Florida Housing.",
        href: "https://www.floridahousing.org/programs/homebuyer-overview-page",
        linkLabel: "Read about Florida Assist",
      },
      {
        icon: "key",
        name: "Florida Homeownership Loan Program",
        agency: "Florida Housing",
        summary:
          "A Florida Housing down payment and closing cost assistance second mortgage. Terms and eligibility are set by Florida Housing.",
        href: "https://www.floridahousing.org/programs/homebuyer-overview-page",
        linkLabel: "Read about FL HLP",
      },
      {
        icon: "sun",
        name: "Hometown Heroes",
        agency: "Florida Housing",
        summary:
          "A Florida Housing program for eligible Florida workforce occupations, servicemembers, and veterans. Terms and eligibility are set by Florida Housing.",
        href: "https://www.floridahousing.org/live-local-act/hometown-heroes-program",
        linkLabel: "Read about Hometown Heroes",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a Florida Housing participating lender. Check Florida Housing's official site for current rules, education requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Florida, documentary stamp tax, county loan limits, and closing customs each follow local and state rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Documentary stamp tax",
          text: [
            text(
              "Florida imposes this tax on many deeds and on certain notes or mortgages. The amount depends on the document and the county. This page does not quote a tax amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing agent",
          text: [
            text("A title company or closing agent usually handles a Florida purchase, including title insurance and recording."),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text("The deed and mortgage are recorded with the county clerk or recording official. Recording practices can vary by county."),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Florida purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Florida mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Florida FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#florida", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Florida loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Florida",
        icon: "home",
        highlight: {
          text: "Florida Housing treats you as a first-time buyer if you have not owned and occupied a primary residence in the last three years, which follows the IRS definition it publishes. Confirm that definition on the official program page, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Florida Housing and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Florida housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Florida Housing Finance Corporation (Florida Housing) offers first-mortgage and down payment assistance programs through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Florida",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Florida",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Florida purchases typically close with a title company or closing agent, rather than a required attorney closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Florida imposes a documentary stamp tax on documents that transfer an interest in Florida real property, and often on promissory notes and recorded mortgages. See the ",
              ),
              external(
                "https://floridarevenue.com/taxes/taxesfees/Pages/doc_stamp.aspx",
                "Florida Department of Revenue documentary stamp tax page",
              ),
              text(" and "),
              external("https://www.flsenate.gov/Laws/Statutes/2026/0201.02", "Florida Statutes section 201.02"),
              text(
                ". This page does not quote a tax amount. Your closing agent or the county clerk can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Florida purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in Florida?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp. holds a Mortgage Lender License issued by the Florida Office of Financial Regulation, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Florida?",
        a: [
          text(
            "Florida Housing publishes first-mortgage and down payment assistance programs, including Florida Assist, the Florida Homeownership Loan Program, and Hometown Heroes, on its official site. Eligibility and participating lenders are set by Florida Housing and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Florida county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Florida charge a documentary stamp tax?",
        a: [
          text(
            "Yes. Florida imposes a documentary stamp tax on many deeds and on certain notes or mortgages. The amount depends on the document and the county. Ask your closing agent, or use the Florida Department of Revenue page, for what applies to your property. This page does not quote a tax amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Florida property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "idaho",
    code: "ID",
    name: "Idaho",
    title: "Idaho home loans",
    description:
      "Idaho mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/idaho",
    h1: "Idaho home loans with HomeLoanAgents",
    indexLabel: "Idaho home loans",
    indexSummary:
      "Idaho Housing programs, loan-limit lookups, and recording and closing customs. United Fidelity Funding Corp. holds an Idaho Mortgage Broker/Lender License.",
    hero: {
      base: "/images/states/idaho-hero",
      alt: "Sunlit craftsman-style home with stone and cedar siding and a covered front porch, with forested foothills behind, on a tree-lined street at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative Idaho neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a craftsman home with a stone porch in the foothills, a home in a mountain town, or a little more room outside the city. Wherever your Idaho home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Idaho mortgage broker/lender license",
        text: "United Fidelity Funding Corp. holds a Mortgage Broker/Lender License issued by the Idaho Department of Finance.",
      },
      {
        icon: "stamp",
        title: "County recording fees",
        text: "Deeds are recorded with the county recorder, which charges recording fees set by Idaho Code.",
      },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "Idaho Housing mortgage and down payment assistance programs." },
    ],
    license: hubLicenseCard("ID"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "Idaho Housing home loans",
        agency: "Idaho Housing and Finance Association",
        summary:
          "Idaho Housing offers conventional, FHA, VA, and Rural Development mortgage options for eligible homebuyers purchasing a home in Idaho, through its lending partners. Terms and eligibility are set by Idaho Housing.",
        href: "https://www.idahohousing.com/homebuyers/home-loans/",
        linkLabel: "Read about Idaho Housing loans",
      },
      {
        icon: "coins",
        name: "Down payment and closing cost assistance",
        agency: "Idaho Housing and Finance Association",
        summary:
          "Idaho Housing down payment assistance helps eligible homebuyers with down payment and closing costs and is provided as a second mortgage. Terms and eligibility are set by Idaho Housing.",
        href: "https://www.idahohousing.com/homebuyers/down-payment-closing-cost-assistance/",
        linkLabel: "Read about down payment assistance",
      },
      {
        icon: "key",
        name: "Idaho Housing homebuyers",
        agency: "Idaho Housing and Finance Association",
        summary:
          "Idaho Housing publishes its homebuying steps and program overview on its official homebuyers page. Terms and eligibility are set by Idaho Housing.",
        href: "https://www.idahohousing.com/homebuyers/",
        linkLabel: "Read about buying with Idaho Housing",
      },
      {
        icon: "search",
        name: "Find an Idaho Housing lender",
        agency: "Idaho Housing and Finance Association",
        summary:
          "Idaho Housing publishes a find-a-lender page for its mortgage programs. Check Idaho Housing's official page for current lenders and program rules.",
        href: "https://www.idahohousing.com/homebuyers/find-a-lender-broker/",
        linkLabel: "Find a lending partner",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be an Idaho Housing participating lender. Check Idaho Housing's official site for current rules and lending partners. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Idaho, recording fees, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "County recording fees",
          text: [
            text(
              "Deeds are recorded with the county recorder, which charges recording fees set by Idaho Code. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A title company commonly handles an Idaho purchase, including escrow, title insurance, and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text(
              "The deed and deed of trust are recorded with the county recorder where the property is located. Recording practices can vary by county.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association charges, are common items on an Idaho purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Broker/Lender License issued by the Idaho Department of Finance. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Idaho FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#idaho", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How an Idaho loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Idaho",
        icon: "home",
        highlight: {
          text: "Idaho Housing's down payment assistance is available to eligible Idaho homebuyers, not only first-time homebuyers, and is provided as a second mortgage. Homebuyer education is required for that assistance. Confirm those details on the official program pages, because rules can change.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Idaho Housing and Finance Association (Idaho Housing) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Idaho housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Idaho Housing and Finance Association (Idaho Housing) offers mortgage loans and down payment and closing cost assistance through its lending partners.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Idaho",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Idaho",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "A title company commonly handles an Idaho residential closing, including escrow and recording. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. The county recorder charges recording fees set by ",
              ),
              external(
                "https://legislature.idaho.gov/statutesrules/idstat/Title31/T31CH32/SECT31-3205/",
                "Idaho Code § 31-3205",
              ),
              text(
                ". The deed and deed of trust are recorded with the county recorder where the property is located. This page does not quote a fee amount. Your title company can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss an Idaho purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold an Idaho mortgage broker/lender license?",
        a: [
          text(
            "United Fidelity Funding Corp., Mortgage Broker/Lender License No. MBL-2080034381, issued by the Idaho Department of Finance. NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984. The consumer phone is (417) 524-3687. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Idaho?",
        a: [
          text(
            "Idaho Housing publishes mortgage loans and down payment and closing cost assistance on its official site. Eligibility and lending partners are set by Idaho Housing and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Idaho county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Where is an Idaho deed recorded?",
        a: [
          text(
            "With the county recorder where the property is located, which charges recording fees set by Idaho Code § 31-3205. Ask your title company for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about an Idaho property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "illinois",
    code: "IL",
    name: "Illinois",
    title: "Illinois home loans",
    description:
      "Licensed Illinois mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/illinois",
    h1: "Illinois home loans with HomeLoanAgents",
    indexLabel: "Illinois home loans",
    indexSummary:
      "Licensed in Illinois. Illinois Housing Development Authority programs, loan-limit lookups, and transfer tax and closing customs.",
    hero: {
      base: "/images/states/illinois-hero",
      alt: "Sunlit Chicago limestone greystone with a bay window and stone steps on a tree-lined sidewalk at golden hour",
      focal: { x: 62, y: 50 },
      credit: "Illustrative Illinois neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a limestone greystone on a tree-lined Chicago block, a suburban home with a little more yard, or a place downstate with room to grow. Wherever your Illinois home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      { icon: "shield", title: "Licensed in Illinois", text: "Residential Mortgage License from the Illinois Department of Financial and Professional Regulation." },
      { icon: "stamp", title: "Transfer taxes", text: "State, county, and some city transfer taxes can apply to a sale." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "IHDA down payment and closing cost assistance programs." },
    ],
    license: hubLicenseCard("IL"),
    programs: [
      {
        icon: "home",
        name: "IHDA Access Home",
        agency: "Illinois Housing Development Authority",
        summary:
          "An IHDA first-mortgage program with deferred down payment and closing cost assistance for first-time buyers, with published exceptions for eligible veterans and targeted-area purchases. Terms and eligibility are set by IHDA.",
        href: "https://www.ihda.org/lenders-realtors/lending-programs/",
        linkLabel: "Read about IHDA programs",
      },
      {
        icon: "coins",
        name: "IHDA Access Forgivable, Deferred, and Repayable",
        agency: "Illinois Housing Development Authority",
        summary:
          "IHDA down payment and closing cost assistance options that pair with an IHDA first mortgage and are open to first-time and repeat buyers. Each option uses a different repayment structure. Terms, availability, and eligibility are set by IHDA.",
        href: "https://www.ihda.org/lenders-realtors/lending-programs/",
        linkLabel: "Compare IHDA assistance options",
      },
      {
        icon: "sun",
        name: "Homebuyer counseling",
        agency: "Illinois Housing Development Authority",
        summary:
          "IHDA lists pre-purchase counseling through its network of housing counseling agencies. Some IHDA programs require homeownership counseling before closing. Confirm current requirements with IHDA.",
        href: "https://www.ihda.org/my-home/financial-literacy-pre-purchase-counseling/",
        linkLabel: "Find pre-purchase counseling",
      },
      {
        icon: "search",
        name: "Find an IHDA lender",
        agency: "Illinois Housing Development Authority",
        summary:
          "IHDA publishes a way to find lenders for its mortgage programs. Check IHDA's official page for current lenders and program rules.",
        href: "https://www.ihda.org/my-home/find-an-ihda-lender/",
        linkLabel: "Find an IHDA lender",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be an IHDA participating lender. Check IHDA's official site, including its IHDA Mortgage program pages, for current rules, counseling requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Illinois, transfer taxes, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Transfer taxes",
          text: [
            text(
              "Illinois imposes a state transfer tax. Counties and some cities, including Chicago, may impose their own. This page does not quote a tax amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Attorneys, title, and closing",
          text: [
            text(
              "An attorney, a title company, or a closing agent may handle an Illinois purchase, including title insurance and recording. Customs vary by county.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and transfer declaration",
          text: [
            text(
              "The deed and mortgage are recorded with the county recorder or registrar of titles. A transfer declaration is typically filed with the deed.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or condominium charges, are common items on an Illinois purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Illinois mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Illinois FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#illinois", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How an Illinois loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Illinois",
        icon: "home",
        highlight: {
          text: "IHDA generally treats you as a first-time buyer if you have not owned or retained an ownership interest in a primary residence in the last three years, with published exceptions for eligible veterans and for purchases in targeted areas. Some IHDA assistance options are also open to repeat buyers. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Illinois Housing Development Authority (IHDA) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Illinois housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Illinois Housing Development Authority (IHDA) offers first-mortgage and down payment and closing cost assistance programs through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Illinois",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Illinois",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Illinois purchases typically close with a title company or closing agent, and attorneys are commonly involved, especially in the Chicago area, where an attorney review period is a common feature of purchase contracts. Local custom varies by county. Who pays which charge is set by the purchase contract and local custom. Illinois imposes a state real estate transfer tax, counties may add their own, and some municipalities, including the City of Chicago, impose a separate transfer tax. An Illinois Real Estate Transfer Declaration (PTAX-203) is typically filed with the deed at the county recorder, and many counties use the state's MyDec system. See the ",
              ),
              external(
                "https://tax.illinois.gov/research/taxinformation/property/realestate.html",
                "Illinois Department of Revenue real estate transfer tax page",
              ),
              text(", the "),
              external(
                "https://tax.illinois.gov/localgovernments/property/property-transfer-tax-declarations-and-mydec.html",
                "Illinois transfer declarations and MyDec page",
              ),
              text(", and the "),
              external(
                "https://www.chicago.gov/city/en/depts/fin/supp_info/revenue/tax_list/real_property_transfertax.html",
                "City of Chicago Real Property Transfer Tax page",
              ),
              text(
                ". This page does not quote a tax amount. Your attorney, title company, or closing agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss an Illinois purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in Illinois?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp., NMLS #34381, holds an Illinois Residential Mortgage License issued by the Illinois Department of Financial and Professional Regulation. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. For licensing information, go to: www.nmlsconsumeraccess.org.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Illinois?",
        a: [
          text(
            "The Illinois Housing Development Authority publishes first-mortgage and down payment and closing cost assistance programs, including the IHDA Access options, on its official site. Eligibility, counseling requirements, and participating lenders are set by IHDA and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Illinois county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Illinois charge a transfer tax?",
        a: [
          text(
            "Yes. Illinois imposes a state real estate transfer tax, counties may add their own, and some municipalities, including the City of Chicago, impose a separate transfer tax. The amount depends on the sale and the location. Ask your attorney, title company, or closing agent, or use the Illinois Department of Revenue page, for what applies to your property. This page does not quote a tax amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about an Illinois property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "indiana",
    code: "IN",
    name: "Indiana",
    title: "Indiana home loans",
    description:
      "Licensed Indiana mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/indiana",
    h1: "Indiana home loans with HomeLoanAgents",
    indexLabel: "Indiana home loans",
    indexSummary:
      "Licensed in Indiana. Indiana Housing and Community Development Authority programs, loan-limit lookups, and sales disclosure and closing customs.",
    hero: {
      base: "/images/states/indiana-hero",
      alt: "Sunlit red-brick American foursquare with a wide front porch and white columns on a tree-lined Midwestern street at golden hour",
      focal: { x: 62, y: 50 },
      credit: "Illustrative Indiana neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a brick house with a front porch on a tree-lined street, a home in a college town, or a little more room outside the city. Wherever your Indiana home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Licensed in Indiana",
        text: "Mortgage Lending License from the Indiana Department of Financial Institutions.",
      },
      {
        icon: "stamp",
        title: "Sales disclosure",
        text: "A sales disclosure form is typically filed when a conveyance is recorded.",
      },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      {
        icon: "sun",
        title: "State programs to explore",
        text: "IHCDA First Step, Step Down, and Next Home programs.",
      },
    ],
    license: hubLicenseCard("IN"),
    programs: [
      {
        icon: "home",
        name: "First Step",
        agency: "Indiana Housing and Community Development Authority",
        summary:
          "An IHCDA first-mortgage program for first-time buyers, with down payment assistance and published exceptions for targeted census tracts and eligible veterans. Terms and eligibility are set by IHCDA.",
        href: "https://www.in.gov/ihcda/homebuyers/programs/",
        linkLabel: "Read about IHCDA programs",
      },
      {
        icon: "key",
        name: "Step Down",
        agency: "Indiana Housing and Community Development Authority",
        summary:
          "An IHCDA first-mortgage program for first-time buyers, with published exceptions for targeted census tracts and eligible veterans. Terms and eligibility are set by IHCDA.",
        href: "https://www.in.gov/ihcda/homebuyers/programs/",
        linkLabel: "Read about IHCDA programs",
      },
      {
        icon: "coins",
        name: "Next Home",
        agency: "Indiana Housing and Community Development Authority",
        summary:
          "An IHCDA first-mortgage program with down payment assistance. First-time buyer status is not required. Terms and eligibility are set by IHCDA.",
        href: "https://www.in.gov/ihcda/homebuyers/programs/",
        linkLabel: "Read about IHCDA programs",
      },
      {
        icon: "search",
        name: "Find an IHCDA lender",
        agency: "Indiana Housing and Community Development Authority",
        summary:
          "IHCDA publishes a list of lenders for its mortgage programs. Check IHCDA's official page for current lenders and program rules.",
        href: "https://www.in.gov/ihcda/homebuyers/participating-lenders-list",
        linkLabel: "Find a participating lender",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be an IHCDA participating lender. Check IHCDA's official site for current rules, education requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Indiana, sales disclosure filings, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Sales disclosure",
          text: [
            text(
              "A sales disclosure form is typically filed with the county when a conveyance is recorded. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A title company or closing agent usually handles an Indiana purchase, including title insurance and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text("The deed and mortgage are recorded with the county recorder. Recording practices can vary by county."),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on an Indiana purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Indiana mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Indiana FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#indiana", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How an Indiana loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Indiana",
        icon: "home",
        highlight: {
          text: "First Step and Step Down generally treat you as a first-time buyer if you have not owned a home in the most recent three years, with published exceptions for purchases in targeted census tracts and for eligible veterans. Next Home does not require first-time buyer status. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Indiana Housing and Community Development Authority (IHCDA) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Indiana housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Indiana Housing and Community Development Authority (IHCDA) offers first-mortgage and down payment assistance programs through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Indiana",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Indiana",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Indiana purchases typically close with a title company or closing agent, rather than a required attorney closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Indiana does not impose a statewide real estate transfer tax. A sales disclosure form is typically completed and filed with the county when a conveyance is recorded. See the ",
              ),
              external(
                "https://www.in.gov/dlgf/assessments/sales-disclosure-form-information",
                "Indiana Department of Local Government Finance sales disclosure form page",
              ),
              text(
                ". This page does not quote a fee amount. Your title company or closing agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss an Indiana purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in Indiana?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp., NMLS #34381, holds a Mortgage Lending License issued by the Indiana Department of Financial Institutions. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Indiana?",
        a: [
          text(
            "The Indiana Housing and Community Development Authority publishes first-mortgage and down payment assistance programs, including First Step, Step Down, and Next Home, on its official site. Eligibility, education requirements, and participating lenders are set by IHCDA and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Indiana county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Indiana charge a transfer tax?",
        a: [
          text(
            "Indiana does not impose a statewide real estate transfer tax. A sales disclosure form is typically filed with the county when a conveyance is recorded. Ask your title company or closing agent, or use the Indiana Department of Local Government Finance page, for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about an Indiana property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    // internal flag only; public copy is informational only and does not call an originator licensed in this state
    status: "licensed",
    live: true,
    slug: "kentucky",
    code: "KY",
    name: "Kentucky",
    title: "Kentucky home loans",
    description:
      "Kentucky mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/kentucky",
    h1: "Kentucky home loans with HomeLoanAgents",
    indexLabel: "Kentucky home loans",
    indexSummary:
      "Kentucky Housing Corporation programs, loan-limit lookups, and real estate transfer tax and closing customs. United Fidelity Funding Corp. holds a Kentucky Mortgage Company License.",
    hero: {
      base: "/images/states/kentucky-hero",
      alt: "Sunlit brick home with a full-width covered front porch and white columns, with rolling green hills behind, at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative Kentucky neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a brick home with a wide front porch, a home on rolling hills, or a little more room outside the city. Wherever your Kentucky home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Kentucky mortgage company license",
        text: "United Fidelity Funding Corp. holds a Mortgage Company License issued by the Kentucky Department of Financial Institutions.",
      },
      {
        icon: "stamp",
        title: "Real estate transfer tax",
        text: "Kentucky imposes a real estate transfer tax on the grantor when many deeds are recorded.",
      },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      {
        icon: "sun",
        title: "State programs to explore",
        text: "Kentucky Housing Corporation mortgage and down payment assistance programs.",
      },
    ],
    license: hubLicenseCard("KY"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "KHC loan programs",
        agency: "Kentucky Housing Corporation",
        summary:
          "KHC offers conventional, FHA, VA, and RHS mortgage options for eligible homebuyers purchasing a home in Kentucky, through its lending partners. Terms and eligibility are set by KHC.",
        href: "https://www.kyhousing.org/page/loan-programs",
        linkLabel: "Read about KHC loan programs",
      },
      {
        icon: "coins",
        name: "Down payment assistance",
        agency: "Kentucky Housing Corporation",
        summary:
          "KHC down payment assistance helps eligible homebuyers with down payment and closing costs and is a secondary loan paired with a KHC first mortgage. Terms and eligibility are set by KHC.",
        href: "https://www.kyhousing.org/page/down-payment-assistance",
        linkLabel: "Read about down payment assistance",
      },
      {
        icon: "key",
        name: "KHC homebuyers",
        agency: "Kentucky Housing Corporation",
        summary:
          "KHC publishes its homebuying overview, eligibility information, and program list on its official homebuyers page. Terms and eligibility are set by KHC.",
        href: "https://www.kyhousing.org/page/homebuyers",
        linkLabel: "Read about buying with KHC",
      },
      {
        icon: "search",
        name: "Find a KHC lender",
        agency: "Kentucky Housing Corporation",
        summary:
          "KHC publishes a lender directory for its mortgage programs. Check KHC's official page for current lenders and program rules.",
        href: "https://www.kyhousing.org/lender-directory",
        linkLabel: "Find a lending partner",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a KHC participating lender. Check KHC's official site for current rules and lending partners. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Kentucky, the real estate transfer tax, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Real estate transfer tax",
          text: [
            text(
              "Kentucky imposes a real estate transfer tax on the grantor when many deeds are recorded, unless an exemption applies. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A title company or an attorney may handle a Kentucky purchase, depending on local custom, including title work and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text(
              "The deed and mortgage are recorded with the county clerk where the property is located. Recording practices can vary by county.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Kentucky purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Company License issued by the Kentucky Department of Financial Institutions. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Kentucky FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#kentucky", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Kentucky loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Kentucky",
        icon: "home",
        highlight: {
          text: "KHC offers conventional, FHA, VA, and RHS mortgage options, and some KHC loans are Mortgage Revenue Bond loans that are mainly for first-time homebuyers, with published exceptions in certain targeted areas. KHC down payment assistance is a secondary loan. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Kentucky Housing Corporation (KHC) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Kentucky housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Kentucky Housing Corporation (KHC) offers mortgage loans and down payment assistance through its lending partners.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Kentucky",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Kentucky",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "A Kentucky purchase may close with a title company or an attorney, depending on local custom. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Kentucky imposes a real estate transfer tax on the grantor when a deed is recorded, unless an exemption applies. See ",
              ),
              external(
                "https://apps.legislature.ky.gov/Law/statutes/statute.aspx?id=43160",
                "Kentucky Revised Statutes 142.050",
              ),
              text(
                ". The deed and mortgage are recorded with the county clerk where the property is located. This page does not quote a fee amount. Your title company or attorney can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Kentucky purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold a Kentucky mortgage company license?",
        a: [
          text(
            "United Fidelity Funding Corp., Mortgage Company License No. MC23287, issued by the Kentucky Department of Financial Institutions. NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984. The consumer phone is (417) 524-3687. This page is general information only. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Kentucky?",
        a: [
          text(
            "Kentucky Housing Corporation publishes mortgage loan programs and down payment assistance on its official site. Eligibility and lending partners are set by KHC and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Kentucky county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Kentucky charge a real estate transfer tax?",
        a: [
          text(
            "Yes. Kentucky imposes a real estate transfer tax on the grantor when many deeds are recorded, unless an exemption applies. Ask your title company or attorney, or use the Kentucky Revised Statutes 142.050 page, for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Kentucky property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    // internal flag only; public copy is informational only and does not call an originator licensed in this state
    status: "licensed",
    live: true,
    slug: "massachusetts",
    code: "MA",
    name: "Massachusetts",
    title: "Massachusetts home loans",
    description:
      "Massachusetts mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/massachusetts",
    h1: "Massachusetts home loans with HomeLoanAgents",
    indexLabel: "Massachusetts home loans",
    indexSummary:
      "MassHousing programs, loan-limit lookups, and deeds excise and closing customs. United Fidelity Funding Corp. holds a Massachusetts Mortgage Lender License.",
    hero: {
      base: "/images/states/massachusetts-hero",
      alt: "Sunlit white clapboard colonial with black shutters and a small portico on a tree-lined New England street at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative Massachusetts neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a white clapboard colonial on a tree-lined street, a home near the coast, or a little more room outside the city. Wherever your Massachusetts home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Massachusetts mortgage lender license",
        text: "United Fidelity Funding Corp. holds a Massachusetts Mortgage Lender License issued by the Massachusetts Division of Banks.",
      },
      { icon: "stamp", title: "Deeds excise", text: "Massachusetts imposes a deeds excise on many conveyances of real estate." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "MassHousing mortgage and down payment assistance programs." },
    ],
    license: hubLicenseCard("MA"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "MassHousing mortgage loans",
        agency: "MassHousing",
        summary:
          "MassHousing offers conventional and FHA mortgage loans for eligible homebuyers purchasing a primary residence in Massachusetts, through its lending partners. Terms and eligibility are set by MassHousing.",
        href: "https://www.masshousing.com/buy-a-home/programs/",
        linkLabel: "Read about MassHousing programs",
      },
      {
        icon: "coins",
        name: "Down payment assistance",
        agency: "MassHousing",
        summary:
          "MassHousing offers down payment assistance for eligible first-time homebuyers, paired with a MassHousing mortgage. Terms and eligibility are set by MassHousing.",
        href: "https://www.masshousing.com/buy-a-home/programs/downpayment-assistance/",
        linkLabel: "Read about down payment assistance",
      },
      {
        icon: "key",
        name: "Buy a home with MassHousing",
        agency: "MassHousing",
        summary:
          "MassHousing publishes its homebuying steps and program overview on its official buy-a-home page. Terms and eligibility are set by MassHousing.",
        href: "https://www.masshousing.com/buy-a-home/",
        linkLabel: "Read about buying with MassHousing",
      },
      {
        icon: "search",
        name: "Find a MassHousing lender",
        agency: "MassHousing",
        summary:
          "MassHousing publishes a list of lending partners. Check MassHousing's official page for current lenders and program rules.",
        href: "https://www.masshousing.com/buy-a-home/masshousing-approved-lenders/",
        linkLabel: "Find a lending partner",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a MassHousing participating lender. Check MassHousing's official site for current rules and lending partners. Local city, town, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Massachusetts, the deeds excise, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Deeds excise",
          text: [
            text(
              "Massachusetts imposes a deeds excise on many conveyances of real estate. Who pays it is usually set by the purchase contract. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A closing attorney is commonly involved in a Massachusetts purchase, including title work and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text(
              "The deed and mortgage are recorded at the registry of deeds for the district where the property is located. Recording practices can vary by registry.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Massachusetts purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Massachusetts Mortgage Lender License issued by the Massachusetts Division of Banks. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Massachusetts FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#massachusetts", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Massachusetts loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Massachusetts",
        icon: "home",
        highlight: {
          text: "Many MassHousing programs are for first-time homebuyers, and MassHousing also publishes programs for people who have owned a home before. Down payment assistance is for eligible first-time homebuyers and must be paired with a MassHousing mortgage. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "MassHousing and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Massachusetts housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text("MassHousing offers mortgage loans and down payment assistance through lenders it has authorized."),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Massachusetts",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Massachusetts",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "A closing attorney is commonly involved in a Massachusetts residential purchase. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Massachusetts imposes a deeds excise on many deeds and other instruments that convey real estate. See ",
              ),
              external(
                "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIX/Chapter64D/Section1",
                "Massachusetts General Laws Chapter 64D, Section 1",
              ),
              text(
                ". The deed and mortgage are recorded at the registry of deeds for the district where the property is located. This page does not quote a fee amount. Your closing attorney can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Massachusetts purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold a Massachusetts mortgage lender license?",
        a: [
          text(
            "United Fidelity Funding Corp., powered by United Fidelity Funding Corp., NMLS #34381, Massachusetts Mortgage Lender License No. ML34381, issued by the Massachusetts Division of Banks. NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984. The consumer phone is (417) 524-3687. This page is general information only. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Massachusetts?",
        a: [
          text(
            "MassHousing publishes mortgage loans and down payment assistance on its official site. Eligibility and lending partners are set by MassHousing and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Massachusetts county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Massachusetts charge a deeds excise?",
        a: [
          text(
            "Yes. Massachusetts imposes a deeds excise on many deeds and other instruments that convey real estate. Ask your closing attorney, or use the Massachusetts General Laws Chapter 64D page, for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Massachusetts property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    // internal flag only; Missouri public copy is informational only and does not call an originator licensed in Missouri
    status: "licensed",
    live: true,
    slug: "missouri",
    code: "MO",
    name: "Missouri",
    title: "Missouri home loans",
    description:
      "Missouri mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/missouri",
    h1: "Missouri home loans with HomeLoanAgents",
    indexLabel: "Missouri home loans",
    indexSummary:
      "MHDC programs, loan-limit lookups, and closing customs. United Fidelity Funding Corp. holds a Missouri Mortgage Company License.",
    hero: {
      base: "/images/states/missouri-hero",
      alt: "Sunlit red-brown brick bungalow with a wide front porch and square brick piers on a tree-lined Midwestern street at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative Missouri neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a brick bungalow on a tree-lined street, a home in a college town, or a little more room outside the city. Wherever your Missouri home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Missouri mortgage company license",
        text: "United Fidelity Funding Corp. holds a Mortgage Company License issued by the Missouri Division of Finance.",
      },
      { icon: "stamp", title: "No state transfer tax", text: "Missouri does not impose a state real estate transfer tax." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "MHDC First Place and Next Step programs." },
    ],
    license: hubLicenseCard("MO"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "First Place",
        agency: "Missouri Housing Development Commission",
        summary:
          "An MHDC first-mortgage program for first-time homebuyers and qualified Veterans, with a cash assistance option for down payment and closing costs, offered through certified lenders. Terms and eligibility are set by MHDC.",
        href: "https://mhdc.com/services/homebuyer-programs/first-place",
        linkLabel: "Read about First Place",
      },
      {
        icon: "key",
        name: "Next Step",
        agency: "Missouri Housing Development Commission",
        summary:
          "An MHDC first-mortgage program for first-time and repeat homebuyers, with a cash assistance option for down payment and closing costs, offered through certified lenders. Terms and eligibility are set by MHDC.",
        href: "https://mhdc.com/services/homebuyer-programs/next-step",
        linkLabel: "Read about Next Step",
      },
      {
        icon: "coins",
        name: "MHDC homebuyer programs",
        agency: "Missouri Housing Development Commission",
        summary:
          "MHDC publishes its current first-mortgage programs, cash assistance option, and program rules on its official homebuyer programs page. Terms and eligibility are set by MHDC.",
        href: "https://mhdc.com/services/homebuyer-programs/",
        linkLabel: "Read about MHDC programs",
      },
      {
        icon: "search",
        name: "Find an MHDC lender",
        agency: "Missouri Housing Development Commission",
        summary:
          "MHDC publishes a locator for certified lenders. Check MHDC's official page for current lenders and program rules.",
        href: "https://lenders.mhdc.com/",
        linkLabel: "Find a certified lender",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be an MHDC participating lender. Check MHDC's official site for current rules and certified lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Missouri, county loan limits and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "No state transfer tax",
          text: [
            text(
              "Missouri does not impose a state real estate transfer tax. Recording fees may still apply and can vary by county. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A title company or closing agent usually handles a Missouri purchase, including title insurance and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text(
              "The deed and mortgage are recorded with the county recorder of deeds. Recording practices can vary by county.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Missouri purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Missouri Mortgage Company License issued by the Missouri Division of Finance. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Missouri FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#missouri", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Missouri loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Missouri",
        icon: "home",
        highlight: {
          text: "First Place is for first-time homebuyers and qualified Veterans. Next Step is available to first-time and repeat homebuyers. Confirm those definitions and current rules on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Missouri Housing Development Commission (MHDC) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Missouri housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Missouri Housing Development Commission (MHDC) offers first-mortgage programs, with a cash assistance option, through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Missouri",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Missouri",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Missouri purchases typically close with a title company or closing agent, rather than a required attorney closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Missouri does not impose a state real estate transfer tax. See ",
              ),
              external(
                "https://revisor.mo.gov/main/OneSection.aspx?section=X+++25",
                "Missouri Constitution Article X, Section 25",
              ),
              text(
                ". The deed and mortgage are recorded with the county recorder of deeds, and recording practices can vary by county. This page does not quote a fee amount. Your title company or closing agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Missouri purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold a Missouri mortgage company license?",
        a: [
          text(
            "United Fidelity Funding Corp., Mortgage Company License No. 34381, issued by the Missouri Division of Finance. NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984. The consumer phone is (417) 524-3687. This page is general information only. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Missouri?",
        a: [
          text(
            "The Missouri Housing Development Commission publishes first-mortgage programs, including First Place and Next Step, with a cash assistance option, on its official site. Eligibility and certified lenders are set by MHDC and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Missouri county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Missouri charge a real estate transfer tax?",
        a: [
          text(
            "Missouri does not impose a state real estate transfer tax. Recording fees may still apply and can vary by county. Ask your title company or closing agent, or use the Missouri Constitution Article X, Section 25 page, for the state rule. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Missouri property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "nevada",
    code: "NV",
    name: "Nevada",
    title: "Nevada home loans",
    description:
      "Licensed Nevada mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/nevada",
    h1: "Nevada home loans with HomeLoanAgents",
    indexLabel: "Nevada home loans",
    indexSummary:
      "Licensed in Nevada. Nevada Housing Division programs, loan-limit lookups, and real property transfer tax and closing customs.",
    hero: {
      base: "/images/states/nevada-hero",
      alt: "Sunlit desert-modern stucco home with a covered patio, native grasses, and mountain views at sunset",
      focal: { x: 70, y: 50 },
      credit: "Illustrative Nevada neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a desert-modern home with mountain views, a house in the valley, or a little more room at the edge of town. Wherever your Nevada home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      { icon: "shield", title: "Licensed in Nevada", text: "Mortgage Company License from the Nevada Division of Mortgage Lending." },
      { icon: "stamp", title: "Real property transfer tax", text: "Nevada collects it when many deeds are recorded." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "Home Is Possible and other Nevada Housing Division programs." },
    ],
    license: hubLicenseCard("NV"),
    programs: [
      {
        icon: "home",
        name: "Home Is Possible",
        agency: "Nevada Housing Division",
        summary:
          "A Nevada Housing Division first-mortgage program with down payment or closing cost assistance, offered statewide through participating lenders. First-time buyer status is not required. Terms and eligibility are set by the Division.",
        href: "https://www.homeispossiblenv.org/home-possible",
        linkLabel: "Read about Home Is Possible",
      },
      {
        icon: "key",
        name: "Home Is Possible for First-Time Homebuyers",
        agency: "Nevada Housing Division",
        summary:
          "A Nevada Housing Division program for eligible first-time buyers, with down payment assistance that can also be used for closing costs. Terms and eligibility are set by the Division.",
        href: "https://www.homeispossiblenv.org/home-possible-program",
        linkLabel: "Read about the first-time buyer program",
      },
      {
        icon: "coins",
        name: "Home First",
        agency: "Nevada Housing Division",
        summary:
          "A Nevada Housing Division first-time buyer program. Terms, residency rules, and eligibility are set by the Division and can change.",
        href: "https://www.homeispossiblenv.org/home-first-program",
        linkLabel: "Read about Home First",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a Nevada Housing Division participating lender. Check the Division's official Home Is Possible site for current rules, education requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Nevada, real property transfer tax, county loan limits, and closing customs each follow local and state rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Real property transfer tax",
          text: [
            text(
              "Nevada imposes this tax on transfers of real property, collected when the deed is recorded. The amount depends on the value and the county. This page does not quote a tax amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and escrow",
          text: [
            text("A title company or escrow agent usually handles a Nevada purchase, including title insurance and recording."),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text("The deed and mortgage are recorded with the county recorder. A Declaration of Value is typically required at recording."),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Nevada purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Nevada mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Nevada FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#nevada", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Nevada loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Nevada",
        icon: "home",
        highlight: {
          text: "Home Is Possible for First-Time Homebuyers and Home First generally treat you as a first-time buyer if you have not owned a primary residence in the last three years. Home Is Possible does not require first-time buyer status. Confirm those definitions, and any residency or education rules, on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Nevada Housing Division and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Nevada housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Nevada Housing Division offers first-mortgage and down payment assistance programs through lenders it has authorized, including its Home Is Possible programs.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Nevada",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Nevada",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Nevada purchases typically close in escrow with a title company or escrow agent, rather than a required attorney closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Nevada imposes a Real Property Transfer Tax on transfers of real property, collected by the county recorder when the deed is recorded. Under state law, the buyer and the seller are jointly and severally liable; who pays at closing is usually set by the contract. A Declaration of Value is typically required. See the ",
              ),
              external(
                "https://tax.nv.gov/tax-types/real-property-transfer-tax/",
                "Nevada Department of Taxation Real Property Transfer Tax page",
              ),
              text(
                ". This page does not quote a tax amount. Your escrow or closing agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Nevada purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in Nevada?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp. holds a Nevada Mortgage Company License issued by the Nevada Division of Mortgage Lending, NMLS #34381. The company's office of record on this page is 1300 NW Briarcliff Pkwy, Ste 275, Kansas City, MO 64150, and the consumer phone is (417) 524-3687. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Nevada?",
        a: [
          text(
            "The Nevada Housing Division publishes first-mortgage and down payment assistance programs, including Home Is Possible, Home Is Possible for First-Time Homebuyers, and Home First, on its official site. Eligibility, education requirements, and participating lenders are set by the Division and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Nevada county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Nevada charge a real property transfer tax?",
        a: [
          text(
            "Yes. Nevada imposes a Real Property Transfer Tax on transfers of real property, collected by the county recorder when the deed is recorded. The amount depends on the value and the county. Ask your escrow or closing agent, or use the Nevada Department of Taxation page, for what applies to your property. This page does not quote a tax amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Nevada property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    // internal flag only; public copy is informational only and does not call an originator licensed in this state
    status: "licensed",
    live: true,
    slug: "new-jersey",
    code: "NJ",
    name: "New Jersey",
    title: "New Jersey home loans",
    description:
      "New Jersey mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/new-jersey",
    h1: "New Jersey home loans with HomeLoanAgents",
    indexLabel: "New Jersey home loans",
    indexSummary:
      "NJHMFA programs, loan-limit lookups, and realty transfer fee and closing customs. United Fidelity Funding Corp. holds a Residential Mortgage Lender License.",
    hero: {
      base: "/images/states/new-jersey-hero",
      alt: "Sunlit stone and cream colonial-revival house with a columned front porch and dark shutters on a tree-lined suburban street at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative New Jersey neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a stone colonial with a front porch on a tree-lined street, a home in a shore town, or a little more room outside the city. Wherever your New Jersey home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "New Jersey residential mortgage lender license",
        text: "United Fidelity Funding Corp. holds a Residential Mortgage Lender License from the N.J. Department of Banking and Insurance.",
      },
      { icon: "stamp", title: "Realty transfer fee", text: "New Jersey imposes a realty transfer fee when many deeds are recorded." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "NJHMFA first-mortgage and down payment assistance programs." },
    ],
    license: hubLicenseCard("NJ"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "First-Time Homebuyer Mortgage Program",
        agency: "New Jersey Housing and Mortgage Finance Agency",
        summary:
          "An NJHMFA first-mortgage program for qualified first-time homebuyers purchasing a home in New Jersey, offered through participating lenders. Terms and eligibility are set by NJHMFA.",
        href: "https://www.nj.gov/dca/hmfa/homebuyers-and-renters/homebuyers/",
        linkLabel: "Read about NJHMFA programs",
      },
      {
        icon: "coins",
        name: "Down Payment Assistance",
        agency: "New Jersey Housing and Mortgage Finance Agency",
        summary:
          "An NJHMFA down payment and closing cost assistance option for qualified first-time homebuyers, paired with an NJHMFA first mortgage. Terms and eligibility are set by NJHMFA.",
        href: "https://www.nj.gov/dca/hmfa/homebuyers-and-renters/homebuyers/",
        linkLabel: "Read about NJHMFA programs",
      },
      {
        icon: "key",
        name: "First Generation Down Payment Assistance",
        agency: "New Jersey Housing and Mortgage Finance Agency",
        summary:
          "An NJHMFA down payment assistance option for qualified first-time homebuyers who are also first-generation homebuyers. Terms and eligibility are set by NJHMFA.",
        href: "https://www.nj.gov/dca/hmfa/homebuyers-and-renters/homebuyers/",
        linkLabel: "Read about NJHMFA programs",
      },
      {
        icon: "search",
        name: "Find an NJHMFA lender",
        agency: "New Jersey Housing and Mortgage Finance Agency",
        summary:
          "NJHMFA publishes a find-a-lender page for its mortgage programs. Check NJHMFA's official page for current lenders and program rules.",
        href: "https://www.nj.gov/dca/hmfa/homebuyers-and-renters/lender/",
        linkLabel: "Find a participating lender",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be an NJHMFA participating lender. Check NJHMFA's official site for current rules and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In New Jersey, the realty transfer fee, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Realty transfer fee",
          text: [
            text(
              "New Jersey imposes a realty transfer fee on the seller for recording a deed, unless an exemption applies. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "An attorney or a title company may handle a New Jersey purchase, depending on local custom, including title insurance and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text("The deed and mortgage are recorded with the county recording officer. Recording practices can vary by county."),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a New Jersey purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Residential Mortgage Lender License from the N.J. Department of Banking and Insurance. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "New Jersey FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#new-jersey", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a New Jersey loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in New Jersey",
        icon: "home",
        highlight: {
          text: "NJHMFA generally treats you as a first-time homebuyer if you have not owned a home within the previous three years, with published exceptions for some purchases in urban target areas and for qualified veterans. The First Generation Down Payment Assistance Program is for qualified first-time homebuyers who are also first-generation homebuyers. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The New Jersey Housing and Mortgage Finance Agency (NJHMFA) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "New Jersey housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The New Jersey Housing and Mortgage Finance Agency (NJHMFA) offers first-mortgage and down payment assistance programs through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in New Jersey",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in New Jersey",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "A New Jersey purchase may close with an attorney or a title company, depending on local custom. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. New Jersey imposes a realty transfer fee on the seller for recording a deed, unless an exemption applies. See the ",
              ),
              external(
                "https://nj.gov/treasury/taxation/realty.shtml",
                "New Jersey Division of Taxation realty transfer fee page",
              ),
              text(
                ". This page does not quote a fee amount. Your attorney or title company can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a New Jersey purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold a New Jersey residential mortgage lender license?",
        a: [
          text(
            "United Fidelity Funding Corp., Residential Mortgage Lender License, NMLS #34381. 1300 NW Briarcliff Pkwy, Ste 275, Kansas City, MO 64150 · (417) 524-3687. Licensed by the N.J. Department of Banking and Insurance. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in New Jersey?",
        a: [
          text(
            "The New Jersey Housing and Mortgage Finance Agency publishes first-mortgage and down payment assistance programs, including the First-Time Homebuyer Mortgage Program and First Generation Down Payment Assistance, on its official site. Eligibility and participating lenders are set by NJHMFA and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my New Jersey county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does New Jersey charge a realty transfer fee?",
        a: [
          text(
            "Yes. New Jersey imposes a realty transfer fee on the seller for recording a deed, unless an exemption applies. Ask your attorney or title company, or use the New Jersey Division of Taxation page, for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a New Jersey property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    // internal flag only; public copy is informational only and does not call an originator licensed in this state
    status: "licensed",
    live: true,
    slug: "new-mexico",
    code: "NM",
    name: "New Mexico",
    title: "New Mexico home loans",
    description:
      "New Mexico mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/new-mexico",
    h1: "New Mexico home loans with HomeLoanAgents",
    indexLabel: "New Mexico home loans",
    indexSummary:
      "Housing New Mexico programs, loan-limit lookups, and recording and transfer declaration customs. United Fidelity Funding Corp. holds a New Mexico Mortgage Loan Company License.",
    hero: {
      base: "/images/states/new-mexico-hero",
      alt: "Sunlit tan adobe-style home with a covered portal porch, wooden vigas, and a turquoise door, with mountains behind at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative New Mexico neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is an adobe-style home with a covered portal, a home near the mountains, or a little more room outside the city. Wherever your New Mexico home is, this guide walks you through the state programs, county loan limits, and recording customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "New Mexico mortgage loan company license",
        text: "United Fidelity Funding Corp. holds a Mortgage Loan Company License issued by the New Mexico Regulation and Licensing Department, Financial Institutions Division.",
      },
      {
        icon: "stamp",
        title: "County recording fees",
        text: "Deeds and mortgages are recorded with the county clerk, which collects recording fees set by state law.",
      },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      {
        icon: "sun",
        title: "State programs to explore",
        text: "Housing New Mexico mortgage and down payment assistance programs.",
      },
    ],
    license: hubLicenseCard("NM"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "First Home and First Down",
        agency: "Housing New Mexico",
        summary:
          "First Home is a Housing New Mexico mortgage program for first-time homebuyers, and First Down is a down payment and closing cost assistance second mortgage used with First Home. Terms and eligibility are set by Housing New Mexico.",
        href: "https://housingnm.org/individuals-and-families/homebuyers/mortgage-programs",
        linkLabel: "Read about Housing New Mexico programs",
      },
      {
        icon: "coins",
        name: "Home Forward",
        agency: "Housing New Mexico",
        summary:
          "A Housing New Mexico mortgage program for buyers who have owned a home in the past three years or who do not qualify for First Home, which may be used with down payment assistance. Terms and eligibility are set by Housing New Mexico.",
        href: "https://housingnm.org/individuals-and-families/homebuyers/mortgage-programs",
        linkLabel: "Read about Housing New Mexico programs",
      },
      {
        icon: "key",
        name: "Housing New Mexico homebuyers",
        agency: "Housing New Mexico",
        summary:
          "Housing New Mexico publishes its homebuyer resources, including homebuyer education and income and purchase price limits, on its official homebuyers page. Terms and eligibility are set by Housing New Mexico.",
        href: "https://housingnm.org/individuals-and-families/homebuyers",
        linkLabel: "Read about buying with Housing New Mexico",
      },
      {
        icon: "search",
        name: "Find a Housing New Mexico lender",
        agency: "Housing New Mexico",
        summary:
          "Housing New Mexico publishes a participating lender list for its mortgage programs. Check Housing New Mexico's official page for current lenders and program rules.",
        href: "https://housingnm.org/individuals-and-families/homebuyers/mfa-participating-lenders",
        linkLabel: "Find a participating lender",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a Housing New Mexico participating lender. Check Housing New Mexico's official site for current rules and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In New Mexico, county recording fees, county loan limits, and transfer paperwork each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "County recording fees",
          text: [
            text(
              "The county clerk collects recording fees set by state law when deeds and mortgages are recorded. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "Title work, settlement, and recording are handled by the title or closing professional named for your transaction.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and transfer declaration",
          text: [
            text(
              "The deed and mortgage are recorded with the county clerk. A Residential Property Transfer Declaration Affidavit is part of the paperwork for residential property transfers.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association charges, are common items on a New Mexico purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Loan Company License issued by the New Mexico Regulation and Licensing Department, Financial Institutions Division. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "New Mexico FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#new-mexico", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a New Mexico loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in New Mexico",
        icon: "home",
        highlight: {
          text: "Housing New Mexico's First Home program is for first-time homebuyers, and First Down is a down payment assistance second mortgage used with First Home. Home Forward is for buyers who have owned a home in the past three years or who do not qualify for First Home. All homebuyers must receive pre-purchase homebuyer counseling. Confirm those details on the official program pages, because rules can change.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Housing New Mexico (the New Mexico Mortgage Finance Authority) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "New Mexico housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Housing New Mexico (the New Mexico Mortgage Finance Authority) offers mortgage loans and down payment and closing cost assistance through its participating lenders.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in New Mexico",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in New Mexico",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Deeds and mortgages are recorded with the county clerk in the county where the property is located, and the county clerk collects recording fees set by state law. See the ",
              ),
              external(
                "https://www.donaana.gov/departments/elected_officials/clerks_office/recording_fees_schedule.php",
                "Doña Ana County Clerk recording fees page",
              ),
              text(
                ". For residential property transfers, New Mexico law also calls for a Residential Property Transfer Declaration Affidavit. See the ",
              ),
              external(
                "https://www.tax.newmexico.gov/businesses/wp-content/uploads/sites/4/2023/12/Real-Property-Affidavit.pdf",
                "New Mexico Taxation and Revenue affidavit form",
              ),
              text(
                ". This page does not quote a fee amount. Your title or closing professional can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a New Mexico purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold a New Mexico mortgage loan company license?",
        a: [
          text(
            "United Fidelity Funding Corp., Mortgage Loan Company License, NMLS #34381, issued by the New Mexico Regulation and Licensing Department, Financial Institutions Division. Loan officer: Mark Ramirez, NMLS #1192984. The consumer phone is (417) 524-3687. This page is general information only. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in New Mexico?",
        a: [
          text(
            "Housing New Mexico publishes mortgage programs and down payment assistance, including First Home, First Down, and Home Forward, on its official site. Eligibility and participating lenders are set by Housing New Mexico and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my New Mexico county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Where are New Mexico deeds recorded?",
        a: [
          text(
            "Deeds and mortgages are recorded with the county clerk in the county where the property is located, and the county clerk collects recording fees set by state law. Residential property transfers also involve a Residential Property Transfer Declaration Affidavit. Ask your title or closing professional for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a New Mexico property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "oregon",
    code: "OR",
    name: "Oregon",
    title: "Oregon home loans",
    description:
      "Licensed Oregon mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/oregon",
    h1: "Oregon home loans with HomeLoanAgents",
    indexLabel: "Oregon home loans",
    indexSummary:
      "Licensed in Oregon. Oregon Housing and Community Services programs, loan-limit lookups, and transfer tax and closing customs.",
    hero: {
      base: "/images/states/oregon-hero",
      alt: "Sunlit cedar-shingle home with a covered porch, firs and ferns, and misty valley hills at golden hour",
      focal: { x: 68, y: 50 },
      credit: "Illustrative Oregon neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a cedar-shingle home with firs and a misty valley view, a house in town, or a little more room at the edge of the woods. Wherever your Oregon home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      { icon: "shield", title: "Licensed in Oregon", text: "Mortgage Lending License from the Oregon Division of Financial Regulation." },
      { icon: "stamp", title: "Transfer taxes", text: "Oregon does not impose a statewide transfer tax. Washington County may." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "OHCS Flex Lending, including FirstHome and NextStep." },
    ],
    license: hubLicenseCard("OR"),
    programs: [
      {
        icon: "home",
        name: "FirstHome",
        agency: "Oregon Housing and Community Services",
        summary:
          "An OHCS Flex Lending first-mortgage program for first-time buyers, with published exceptions for veterans and targeted-area purchases, and a down payment assistance option. Terms and eligibility are set by OHCS.",
        href: "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/flex-lending.aspx",
        linkLabel: "Read about Flex Lending",
      },
      {
        icon: "key",
        name: "NextStep",
        agency: "Oregon Housing and Community Services",
        summary:
          "An OHCS Flex Lending first-mortgage program that does not require first-time buyer status, with a down payment assistance option. Terms and eligibility are set by OHCS.",
        href: "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/flex-lending.aspx",
        linkLabel: "Read about Flex Lending",
      },
      {
        icon: "coins",
        name: "Down payment assistance",
        agency: "Oregon Housing and Community Services",
        summary:
          "OHCS publishes down payment assistance that can be paired with a Flex Lending first mortgage. Terms, availability, and repayment rules are set by OHCS.",
        href: "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/down-payment-assistance.aspx",
        linkLabel: "Read about down payment assistance",
      },
      {
        icon: "sun",
        name: "Housing counseling and education",
        agency: "Oregon Housing and Community Services",
        summary:
          "OHCS partners with homeownership centers for housing counseling and homebuyer education. Some OHCS programs require education before closing. Confirm current class and certificate rules on the official page.",
        href: "https://www.oregon.gov/ohcs/homeownership/homebuyers/Pages/housing-counseling.aspx",
        linkLabel: "Find housing counseling",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be an Oregon Housing and Community Services participating lender. Check the official OHCS Flex Lending site for current rules, education requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Oregon, local transfer taxes, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Transfer taxes",
          text: [
            text(
              "Oregon does not impose a statewide transfer tax. Washington County imposes a real property transfer tax on many transfers in that county. This page does not quote a tax amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and escrow",
          text: [
            text("A title company or escrow agent usually handles an Oregon purchase, including title insurance and recording."),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text("The deed and mortgage are recorded with the county recording official. Recording practices can vary by county."),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on an Oregon purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Oregon mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Oregon FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#oregon", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How an Oregon loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Oregon",
        icon: "home",
        highlight: {
          text: "FirstHome generally treats you as a first-time buyer if you have not owned a primary residence in the last three years, with published exceptions for veterans and for purchases in targeted areas. NextStep does not require first-time buyer status. OHCS also requires homebuyer education for borrowers who have not owned a primary residence in the past three years. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Oregon Housing and Community Services (OHCS) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Oregon housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Oregon Housing and Community Services, through its Flex Lending programs, offers first-mortgage and down payment assistance options through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Oregon",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Oregon",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Oregon purchases typically close in escrow with a title company or escrow agent, rather than a required attorney closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Oregon does not impose a statewide real estate transfer tax. Washington County imposes a real property transfer tax on many transfers of real property in that county. See the ",
              ),
              external(
                "https://www.washingtoncountyor.gov/at/recording/transfer-tax-exemption",
                "Washington County transfer tax page",
              ),
              text(
                ". This page does not quote a tax amount. Your escrow or closing agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss an Oregon purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in Oregon?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp. holds an Oregon Mortgage Lending License issued by the Oregon Division of Financial Regulation, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. Oregon issues no separate MLO license number; the NMLS ID is the identifier. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Oregon?",
        a: [
          text(
            "Oregon Housing and Community Services publishes first-mortgage and down payment assistance programs, including FirstHome and NextStep, on its official Flex Lending site. Eligibility, education requirements, and participating lenders are set by OHCS and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Oregon county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Oregon charge a transfer tax?",
        a: [
          text(
            "Oregon does not impose a statewide real estate transfer tax. Washington County imposes a real property transfer tax on many transfers of real property in that county. The amount depends on the sale and the location. Ask your escrow or closing agent, or use the Washington County transfer tax page, for what applies to your property. This page does not quote a tax amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about an Oregon property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "south-dakota",
    code: "SD",
    name: "South Dakota",
    title: "South Dakota home loans",
    description:
      "South Dakota mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/south-dakota",
    h1: "South Dakota home loans with HomeLoanAgents",
    indexLabel: "South Dakota home loans",
    indexSummary:
      "South Dakota Housing programs, loan-limit lookups, and real estate transfer fee and closing customs. United Fidelity Funding Corp. holds a South Dakota Mortgage Lender License.",
    hero: {
      base: "/images/states/south-dakota-hero",
      alt: "Sunlit cream clapboard prairie farmhouse with a wraparound porch and white columns, with open rolling prairie behind, at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative South Dakota neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a prairie farmhouse with a wraparound porch, a home in a small town, or a little more room outside the city. Wherever your South Dakota home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "South Dakota mortgage lender license",
        text: "United Fidelity Funding Corp. holds a Mortgage Lender License issued by the South Dakota Division of Banking.",
      },
      {
        icon: "stamp",
        title: "Real estate transfer fee",
        text: "South Dakota imposes a real estate transfer fee on the grantor when title to real property is transferred.",
      },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      {
        icon: "sun",
        title: "State programs to explore",
        text: "South Dakota Housing first-time, repeat, and down payment assistance programs.",
      },
    ],
    license: hubLicenseCard("SD"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "First-Time Homebuyer Program",
        agency: "South Dakota Housing Development Authority",
        summary:
          "A South Dakota Housing mortgage program for eligible first-time homebuyers purchasing a home in South Dakota, offered through participating lenders. Terms and eligibility are set by South Dakota Housing.",
        href: "https://www.sdhousing.org/ready-to-buy/first-time-homebuyer",
        linkLabel: "Read about the First-Time Homebuyer Program",
      },
      {
        icon: "coins",
        name: "Downpayment assistance",
        agency: "South Dakota Housing Development Authority",
        summary:
          "South Dakota Housing down payment assistance helps eligible homebuyers with down payment and closing costs through its Fixed Rate Plus option, provided as a second mortgage. Terms and eligibility are set by South Dakota Housing.",
        href: "https://www.sdhousing.org/ready-to-buy/available-programs/downpayment-assistance",
        linkLabel: "Read about downpayment assistance",
      },
      {
        icon: "key",
        name: "South Dakota Housing homebuyer programs",
        agency: "South Dakota Housing Development Authority",
        summary:
          "South Dakota Housing publishes its first-time, repeat, and down payment assistance programs on its official programs page. Terms and eligibility are set by South Dakota Housing.",
        href: "https://www.sdhousing.org/ready-to-buy/available-homebuyer-programs",
        linkLabel: "Read about South Dakota Housing programs",
      },
      {
        icon: "search",
        name: "Find a South Dakota Housing lender",
        agency: "South Dakota Housing Development Authority",
        summary:
          "South Dakota Housing publishes a find-a-lender page for its mortgage programs. Check South Dakota Housing's official page for current lenders and program rules.",
        href: "https://www.sdhousing.org/ready-to-buy/find-a-lender",
        linkLabel: "Find a participating lender",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a South Dakota Housing participating lender. Check South Dakota Housing's official site for current rules and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In South Dakota, the real estate transfer fee, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Real estate transfer fee",
          text: [
            text(
              "South Dakota imposes a real estate transfer fee on the grantor when title to real property is transferred. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A title company commonly handles a South Dakota purchase, including title insurance and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text(
              "The deed and mortgage are recorded with the county register of deeds where the property is located. Recording practices can vary by county.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association charges, are common items on a South Dakota purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Lender License issued by the South Dakota Division of Banking. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "South Dakota FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#south-dakota", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a South Dakota loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in South Dakota",
        icon: "home",
        highlight: {
          text: "South Dakota Housing generally treats you as a first-time homebuyer if you have not owned a home in the past three years, and it also publishes a Repeat Homebuyer Program. Down payment assistance may be available as a second mortgage paired with a South Dakota Housing first mortgage. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The South Dakota Housing Development Authority (South Dakota Housing) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "South Dakota housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The South Dakota Housing Development Authority (South Dakota Housing) offers first-time and repeat homebuyer loans and down payment assistance through its participating lenders.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in South Dakota",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in South Dakota",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "A title company commonly handles a South Dakota residential closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. South Dakota imposes a real estate transfer fee, paid by the grantor, on the privilege of transferring title to real property. See ",
              ),
              external(
                "https://sdlegislature.gov/Statutes/43-4-21",
                "South Dakota Codified Law 43-4-21",
              ),
              text(
                ". The deed and mortgage are recorded with the register of deeds in the county where the property is located. This page does not quote a fee amount. Your title company can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a South Dakota purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold a South Dakota mortgage lender license?",
        a: [
          text(
            "United Fidelity Funding Corp., Mortgage Lender License No. 34381.ML, issued by the South Dakota Division of Banking. NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984. The consumer phone is (417) 524-3687. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in South Dakota?",
        a: [
          text(
            "South Dakota Housing publishes first-time and repeat homebuyer programs and down payment assistance on its official site. Eligibility and participating lenders are set by South Dakota Housing and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my South Dakota county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does South Dakota charge a real estate transfer fee?",
        a: [
          text(
            "Yes. South Dakota imposes a real estate transfer fee on the grantor when title to real property is transferred. Ask your title company, or use the South Dakota Codified Law 43-4-21 page, for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a South Dakota property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "texas",
    code: "TX",
    name: "Texas",
    title: "Texas home loans",
    description:
      "Texas mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/texas",
    h1: "Texas home loans with HomeLoanAgents",
    indexLabel: "Texas home loans",
    indexSummary:
      "Mortgage banker registration in Texas, with the required consumer complaint notice. TDHCA and TSAHC programs, loan-limit lookups, and Texas closing customs.",
    hero: {
      base: "/images/states/texas-hero",
      alt: "Limestone ranch house with a covered porch under a live oak in the Texas Hill Country at golden hour",
      focal: { x: 60, y: 55 },
      credit: "Illustrative Texas neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a limestone ranch under a live oak, a brick home in a growing suburb, or a little land outside town. Wherever your Texas home is, this guide walks you through state programs, county loan limits, and Texas closing customs.",
    highlights: [
      { icon: "shield", title: "Registered in Texas", text: "Mortgage banker registration with Texas SML." },
      { icon: "key", title: "No state transfer tax", text: "Texas does not impose a state deed transfer tax." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "TDHCA and TSAHC homebuyer and down payment help." },
    ],
    license: hubLicenseCard("TX"),
    programs: [
      {
        icon: "home",
        name: "My First Texas Home",
        agency: "TDHCA",
        summary: "A TDHCA first-mortgage program. Terms and eligibility are set by TDHCA.",
        href: "https://welcomehome.tdhca.texas.gov/programs",
        linkLabel: "Read about My First Texas Home",
      },
      {
        icon: "key",
        name: "My Choice Texas Home",
        agency: "TDHCA",
        summary: "A TDHCA homebuyer program. Terms and eligibility are set by TDHCA.",
        href: "https://welcomehome.tdhca.texas.gov/programs",
        linkLabel: "Read about My Choice Texas Home",
      },
      {
        icon: "home",
        name: "Home Sweet Texas Home Loan Program",
        agency: "TSAHC",
        summary: "A TSAHC loan and down payment assistance program. Terms are set by TSAHC.",
        href: "https://www.tsahc.org/homebuyers-renters/loans-and-down-payment-assistance/",
        linkLabel: "Read about Home Sweet Texas",
      },
      {
        icon: "shield",
        name: "Homes for Texas Heroes Program",
        agency: "TSAHC",
        summary: "A TSAHC program for eligible Texas heroes. Terms are set by TSAHC.",
        href: "https://www.tsahc.org/homebuyers-renters/loans-and-down-payment-assistance/",
        linkLabel: "Read about Texas Heroes",
      },
      {
        icon: "doc",
        name: "Mortgage Credit Certificates",
        agency: "TSAHC",
        summary: "A TSAHC program for first-time buyers who meet its rules, when available.",
        href: "https://www.tsahc.org/homebuyers-renters/loans-and-down-payment-assistance/",
        linkLabel: "Read about Mortgage Credit Certificates",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a participating lender for these programs. Check the official sites for current rules and participating lenders.",
    pullQuote:
      "In Texas, title premiums, county loan limits, and closing customs each follow local and state rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "No state transfer tax",
          text: [
            text(
              "Texas does not have a state real estate transfer tax on a transaction that conveys fee simple title to real property. After January 1, 2016, the Texas Constitution bars new laws that impose that kind of transfer tax (",
            ),
            external("https://statutes.capitol.texas.gov/Docs/CN/htm/CN.8.htm", "Article VIII, Section 29"),
            text(")."),
          ],
        },
        {
          icon: "shield",
          title: "Title insurance",
          text: [
            text(
              "Title insurance is not required by Texas law, but a lender often requires a loan title policy. The Texas Department of Insurance promulgates the basic title insurance premium. This page does not quote a premium. See ",
            ),
            external(
              "https://www.tdi.texas.gov/title/titlerates2026.html",
              "current promulgated basic premiums (effective March 1, 2026)",
            ),
            text(" and "),
            external("https://tdi.texas.gov/title/titlefaqs.html", "TDI's title FAQs"),
            text("."),
          ],
        },
        {
          icon: "doc",
          title: "Other closing items",
          text: [
            text(
              "Other common items include title endorsements, survey charges when needed, recording charges, prepaid items, and any homeowners association transfer charges. Who pays which item is set by the contract and local custom.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Texas home-equity rules",
          text: [
            text(
              "If you are considering a Texas home-equity loan, often a cash-out refinance secured by a homestead, Article XVI, Section 50(a)(6) of the Texas Constitution sets special rules that do not apply to an ordinary purchase-money mortgage.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the loan officer for Texas. Texas does not issue a separate mortgage loan originator license number; the NMLS ID is the identifier. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(
        " page. We do not promise a live conversation on that call, and we do not promise a callback.",
      ),
    ],
    faqTitle: "Texas FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "notice",
            text: "TEXAS RESIDENTS: CONSUMERS WISHING TO FILE A COMPLAINT AGAINST A MORTGAGE BANKER OR RESIDENTIAL MORTGAGE LOAN ORIGINATOR LICENSED IN TEXAS SHOULD SEND A COMPLETED COMPLAINT FORM TO THE DEPARTMENT OF SAVINGS AND MORTGAGE LENDING (SML): 2601 N. LAMAR BLVD., SUITE 201, AUSTIN, TEXAS 78705; TEL: 1-877-276-5550. INFORMATION AND FORMS ARE AVAILABLE ON SML'S WEBSITE: SML.TEXAS.GOV.",
          },
          {
            kind: "p",
            parts: [
              text("The same notice also appears on our "),
              internal("/licensing#texas", "Licensing and disclosures"),
              text(" page. Review "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" for company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(" and individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(", or visit "),
              external("https://www.sml.texas.gov/", "the Department of Savings and Mortgage Lending"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Texas loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help organize the file. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular product before your file is reviewed.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Texas",
        icon: "home",
        highlight: {
          text: "Many programs treat you as a first-time buyer if you have not owned and occupied a primary residence in the last three years. Some make exceptions for veterans who meet the program rules, and for homes in targeted areas. Confirm the definition on the official program page.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Texas has official first-time buyer programs that may be offered through participating lenders. Eligibility is set by the program, the loan type, and underwriting, not by this page. For a general purchase overview, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Texas housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Texas Department of Housing and Community Affairs (TDHCA) and the Texas State Affordable Housing Corporation (TSAHC) offer official homebuyer and down payment assistance programs. Terms are set by those agencies and can change.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Texas",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "FHFA sets annual conforming limits. For 2026, the baseline for a one-unit property in most of the United States is $832,750, and the high-cost ceiling is $1,249,125. Some Texas counties use the baseline; some may be higher. For loans the Enterprises acquire in 2027, FHFA has announced a baseline of $855,400 and a high-cost ceiling of $1,283,100. Look up the property county on FHFA's official list rather than assuming a number.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
          {
            kind: "p",
            parts: [
              text("FHA limits are set by HUD and also vary by county. Use "),
              external(HUD_LOOKUP, "HUD's official lookup"),
              text(
                ". A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Texas",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Texas does not have a state real estate transfer tax on a transaction that conveys fee simple title to real property. After January 1, 2016, the Texas Constitution bars new laws that impose that kind of transfer tax (",
              ),
              external("https://statutes.capitol.texas.gov/Docs/CN/htm/CN.8.htm", "Article VIII, Section 29"),
              text("."),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "Title insurance is not required by Texas law, but a lender often requires a loan title policy. The Texas Department of Insurance promulgates the basic title insurance premium, so the basic premium is the same at title companies that use that schedule. TDI publishes the ",
              ),
              external(
                "https://www.tdi.texas.gov/title/titlerates2026.html",
                "current promulgated basic premiums (effective March 1, 2026)",
              ),
              text(". This page does not quote a premium. See also "),
              external("https://tdi.texas.gov/title/titlefaqs.html", "TDI's title FAQs"),
              text("."),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "Other common items include title endorsements, survey charges when needed, recording charges, prepaid items, and any homeowners association transfer charges. Who pays which item is set by the contract and local custom.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text("This page is general information, not a Closing Disclosure or a quote."),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "If you are considering a Texas home-equity loan, often a cash-out refinance secured by a homestead, Article XVI, Section 50(a)(6) of the Texas Constitution sets special rules that do not apply to an ordinary purchase-money mortgage. Review ",
              ),
              external(
                "https://statutes.capitol.texas.gov/GetStatute.aspx?Code=CN&Value=16.50",
                "the official statute",
              ),
              text(" and talk with a licensed loan officer before you rely on a summary."),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Texas purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents authorized to originate mortgages in Texas?",
        a: [
          text(
            "United Fidelity Funding Corp., NMLS #34381, holds a Mortgage Banker Registration with the Texas Department of Savings and Mortgage Lending. Mark Ramirez, NMLS #1192984, is the loan officer. The required complaint notice is on this page and on our Licensing and disclosures page.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Texas?",
        a: [
          text(
            "TDHCA publishes My First Texas Home and My Choice Texas Home. TSAHC publishes Home Sweet Texas, Homes for Texas Heroes, and Mortgage Credit Certificates. Eligibility and participating lenders are set by those agencies and can change.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Texas county?",
        a: [
          text(
            "Use FHFA's official county list for conventional limits and HUD's FHA lookup for FHA limits. Enter the property county. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Texas charge a state transfer tax, and how are title premiums set?",
        a: [
          text(
            "Texas does not impose a state transfer tax on a deed that conveys fee simple title. Title insurance is not required by Texas law, but lenders often require a loan title policy. TDI promulgates the basic title insurance premium. Ask the title company or use TDI's official page for the amount that applies.",
          ),
        ],
      },
      {
        q: "Do Texas home-equity loans have special rules?",
        a: [
          text(
            "Yes. Article XVI, Section 50(a)(6) of the Texas Constitution sets special rules for many homestead-secured home-equity loans, separate from an ordinary purchase-money mortgage. Read the official statute and talk with a licensed loan officer before you rely on a summary.",
          ),
        ],
      },
    ],
  },
  {
    // internal flag only; public copy is informational only and does not call an originator licensed in this state
    status: "licensed",
    live: true,
    slug: "virginia",
    code: "VA",
    name: "Virginia",
    title: "Virginia home loans",
    description:
      "Virginia mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/virginia",
    h1: "Virginia home loans with HomeLoanAgents",
    indexLabel: "Virginia home loans",
    indexSummary:
      "Virginia Housing programs, loan-limit lookups, and grantor's tax, recordation tax, and closing customs. United Fidelity Funding Corp. holds a Virginia Lender License.",
    hero: {
      base: "/images/states/virginia-hero",
      alt: "Sunlit red-brick colonial with white trim, black shutters, and a white columned portico on a tree-lined residential street at golden hour",
      focal: { x: 66, y: 50 },
      credit: "Illustrative Virginia neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a red-brick colonial with a white portico on a tree-lined street, a home near the coast, or a little more room in the countryside. Wherever your Virginia home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Virginia lender license",
        text: "United Fidelity Funding Corp. holds a Virginia Lender License from the Virginia State Corporation Commission.",
      },
      {
        icon: "stamp",
        title: "Grantor's tax and recordation tax",
        text: "Virginia imposes a grantor's tax and a state recordation tax on many recorded deeds.",
      },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "Virginia Housing mortgage and down payment assistance programs." },
    ],
    license: hubLicenseCard("VA"),
    steps: [
      { title: "You share your goals", text: "Tell us about the home and what matters to you." },
      { title: "We organize the file", text: "AI tools help with organizing and routine steps." },
      { title: "A loan officer reviews", text: "Your options are reviewed by a person." },
      { title: "A human underwriter decides", text: "People remain responsible for lending decisions." },
    ],
    programs: [
      {
        icon: "home",
        name: "Virginia Housing home loans",
        agency: "Virginia Housing",
        summary:
          "Virginia Housing offers conventional, FHA, VA, and USDA mortgage options for eligible homebuyers purchasing a home in Virginia, through its lending partners. Terms and eligibility are set by Virginia Housing.",
        href: "https://www.virginiahousing.com/homebuyers/home-loans",
        linkLabel: "Read about Virginia Housing loans",
      },
      {
        icon: "coins",
        name: "Down Payment Assistance Grant",
        agency: "Virginia Housing",
        summary:
          "A Virginia Housing grant that helps eligible homebuyers with the down payment, used with an eligible Virginia Housing loan. Terms and eligibility are set by Virginia Housing.",
        href: "https://www.virginiahousing.com/homebuyers/down-payment-assistance-grant",
        linkLabel: "Read about the Down Payment Assistance Grant",
      },
      {
        icon: "key",
        name: "Virginia Housing homebuyers",
        agency: "Virginia Housing",
        summary:
          "Virginia Housing publishes its homebuying overview and program information on its official homebuyers page. Terms and eligibility are set by Virginia Housing.",
        href: "https://www.virginiahousing.com/homebuyers",
        linkLabel: "Read about buying with Virginia Housing",
      },
      {
        icon: "search",
        name: "Find a Virginia Housing lender",
        agency: "Virginia Housing",
        summary:
          "Virginia Housing publishes a find-a-lender page for its mortgage programs. Check Virginia Housing's official page for current lenders and program rules.",
        href: "https://www.virginiahousing.com/homebuyers/find-lender",
        linkLabel: "Find a lending partner",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a Virginia Housing participating lender. Check Virginia Housing's official site for current rules and lending partners. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Virginia, the grantor's tax and recordation tax, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Grantor's tax and recordation tax",
          text: [
            text(
              "Virginia imposes a grantor's tax, paid by the grantor unless the parties arrange otherwise, and a state recordation tax on many recorded deeds. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A settlement agent, which may be a title company or an attorney, commonly handles a Virginia purchase, including title work and recording. The buyer may choose the settlement agent.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text(
              "The deed and deed of trust are recorded with the clerk of the circuit court where the property is located. Recording practices can vary by locality.",
            ),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Virginia purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Virginia Lender License from the Virginia State Corporation Commission. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Virginia FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#virginia", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Virginia loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Virginia",
        icon: "home",
        highlight: {
          text: "Virginia Housing's Down Payment Assistance Grant is for qualified first-time homebuyers, and also for repeat buyers purchasing in an Area of Economic Opportunity. It is used with an eligible Virginia Housing loan. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Virginia Housing and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Virginia housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text("Virginia Housing offers mortgage loans and down payment assistance through its lending partners."),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Virginia",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Virginia",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "A Virginia residential purchase is commonly closed by a settlement agent, which may be a title company or an attorney, and the buyer may choose the settlement agent. Who pays which charge is set by the purchase contract and local custom, and it can vary by locality. Virginia imposes a grantor's tax on many deeds that convey real estate that is sold; see ",
              ),
              external(
                "https://law.lis.virginia.gov/vacode/title58.1/chapter31/section58.1-802/",
                "Code of Virginia § 58.1-802",
              ),
              text(
                ". Virginia also levies a state recordation tax on deeds admitted to record, unless an exemption applies; see ",
              ),
              external(
                "https://law.lis.virginia.gov/vacode/title58.1/chapter8/section58.1-801/",
                "Code of Virginia § 58.1-801",
              ),
              text(
                ". The deed and deed of trust are recorded with the clerk of the circuit court where the property is located. This page does not quote a fee amount. Your settlement agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Virginia purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A loan officer is available to confirm anything you read here. This page is general information only. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does United Fidelity Funding Corp. hold a Virginia lender license?",
        a: [
          text(
            "United Fidelity Funding Corp., NMLS ID # 34381 (www.nmlsconsumeraccess.org), Virginia Lender License No. MC-7052, licensed by the Virginia State Corporation Commission. Loan officer: Mark Ramirez, NMLS #1192984. This page is general information only. The full company license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Virginia?",
        a: [
          text(
            "Virginia Housing publishes mortgage loans and down payment assistance, including the Down Payment Assistance Grant, on its official site. Eligibility and lending partners are set by Virginia Housing and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Virginia county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Virginia charge a grantor's tax or recordation tax?",
        a: [
          text(
            "Yes. Virginia imposes a grantor's tax on many deeds that convey real estate that is sold, and a state recordation tax on deeds admitted to record, unless an exemption applies. Ask your settlement agent, or use the Code of Virginia pages, for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Virginia property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "washington",
    code: "WA",
    name: "Washington",
    title: "Washington home loans",
    description:
      "Licensed Washington mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/washington",
    h1: "Washington home loans with HomeLoanAgents",
    indexLabel: "Washington home loans",
    indexSummary:
      "Licensed in Washington. Washington State Housing Finance Commission programs, loan-limit lookups, and real estate excise tax and closing customs.",
    hero: {
      base: "/images/states/washington-hero",
      alt: "Sunlit forest-green Craftsman home with a front porch, evergreens, and a glimpse of water at golden hour",
      focal: { x: 68, y: 50 },
      credit: "Illustrative Washington neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a Craftsman with evergreens out front, a condo near the water, or a little more room inland. Wherever your Washington home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      { icon: "shield", title: "Licensed in Washington", text: "Consumer Loan Company License from the Washington Department of Financial Institutions." },
      { icon: "stamp", title: "Real estate excise tax", text: "Washington imposes it on many transfers of real property." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "Home Advantage, House Key Opportunity, and Commission down payment help." },
    ],
    license: hubLicenseCard("WA"),
    programs: [
      {
        icon: "home",
        name: "Home Advantage",
        agency: "Washington State Housing Finance Commission",
        summary:
          "A Commission first-mortgage program available through participating lenders, with down payment assistance options. First-time buyer status is not required. Terms and eligibility are set by the Commission.",
        href: "https://heretohome.org/loans/home-advantage/",
        linkLabel: "Read about Home Advantage",
      },
      {
        icon: "key",
        name: "House Key Opportunity",
        agency: "Washington State Housing Finance Commission",
        summary:
          "A Commission first-mortgage program generally aimed at first-time buyers, with published exceptions for Target Area purchases and honorably discharged veterans. Terms and eligibility are set by the Commission.",
        href: "https://heretohome.org/loans/house-key-opportunity/",
        linkLabel: "Read about House Key Opportunity",
      },
      {
        icon: "coins",
        name: "Commission down payment assistance",
        agency: "Washington State Housing Finance Commission",
        summary:
          "The Commission publishes down payment assistance options that are used with its first-mortgage programs. Terms, availability, and repayment rules are set by the Commission.",
        href: "https://heretohome.org/downpayment-assistance/",
        linkLabel: "Read about down payment assistance",
      },
      {
        icon: "sun",
        name: "Homebuyer education",
        agency: "Washington State Housing Finance Commission",
        summary:
          "Commission-sponsored homebuyer education is required to use Commission home loan programs. Confirm current class and certificate rules on the official page.",
        href: "https://heretohome.org/homebuyer-education-class-info/",
        linkLabel: "Find homebuyer education",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a Washington State Housing Finance Commission participating lender. Check the Commission's official Here to Home site for current rules, education requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Washington, real estate excise tax, county loan limits, and closing customs each follow local and state rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Real estate excise tax",
          text: [
            text(
              "Washington imposes this tax on many transfers of real property. The amount depends on the sale and the location. This page does not quote a tax amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and escrow",
          text: [
            text("A title company or escrow agent usually handles a Washington purchase, including title insurance and recording."),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text("The deed and mortgage are recorded with the county recording official. Recording practices can vary by county."),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Washington purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez (MLO-1192984), NMLS #1192984, is the Washington mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Washington FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#washington", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Washington loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Washington",
        icon: "home",
        highlight: {
          text: "House Key Opportunity generally treats you as a first-time buyer if you have not owned and occupied a primary residence in the last three years, with published exceptions for Target Area purchases and honorably discharged veterans. Home Advantage does not require first-time buyer status. Confirm those definitions on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Washington State Housing Finance Commission and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Washington housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Washington State Housing Finance Commission, through its Here to Home programs, offers first-mortgage and down payment assistance options through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Washington",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Washington",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Washington purchases typically close in escrow with a title company or escrow agent, rather than a required attorney closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Washington imposes a real estate excise tax on many transfers of real property. See the ",
              ),
              external(
                "https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax",
                "Washington Department of Revenue real estate excise tax page",
              ),
              text(
                ". This page does not quote a tax amount. The tax is generally payable to the county treasurer, and a real estate excise tax affidavit is typically filed with the conveyance. Your escrow or closing agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Washington purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez (MLO-1192984), NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in Washington?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp. d/b/a UFF West Funding Corp., powered by United Fidelity Funding Corp., NMLS #34381, holds a Consumer Loan Company License issued by the Washington Department of Financial Institutions. Mark Ramirez (MLO-1192984), NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Washington?",
        a: [
          text(
            "The Washington State Housing Finance Commission publishes first-mortgage and down payment assistance programs, including Home Advantage and House Key Opportunity, on its official Here to Home site. Eligibility, education requirements, and participating lenders are set by the Commission and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Washington county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Washington charge a real estate excise tax?",
        a: [
          text(
            "Yes. Washington imposes a real estate excise tax on many transfers of real property. The amount depends on the sale and the location. Ask your escrow or closing agent, or use the Washington Department of Revenue page, for what applies to your property. This page does not quote a tax amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Washington property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
  {
    status: "licensed",
    live: true,
    slug: "wisconsin",
    code: "WI",
    name: "Wisconsin",
    title: "Wisconsin home loans",
    description:
      "Licensed Wisconsin mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    canonicalPath: "/mortgage/wisconsin",
    h1: "Wisconsin home loans with HomeLoanAgents",
    indexLabel: "Wisconsin home loans",
    indexSummary:
      "Licensed in Wisconsin. Wisconsin Housing and Economic Development Authority programs, loan-limit lookups, and transfer fee and closing customs.",
    hero: {
      base: "/images/states/wisconsin-hero",
      alt: "Sunlit cream-brick craftsman with a wide front porch and white columns, maple trees, and a distant lake at golden hour",
      focal: { x: 64, y: 50 },
      credit: "Illustrative Wisconsin neighborhood. AI-generated image.",
      source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    },
    intro:
      "Maybe it is a cream-brick house with a front porch and maple trees, a home near the lake, or a little more room outside the city. Wherever your Wisconsin home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    highlights: [
      {
        icon: "shield",
        title: "Licensed in Wisconsin",
        text: "Mortgage Banker License from the Wisconsin Department of Financial Institutions.",
      },
      { icon: "stamp", title: "Real estate transfer fee", text: "Wisconsin imposes it when many conveyances are recorded." },
      { icon: "map", title: "Loan limits vary by county", text: "Look up the property county before you shop." },
      { icon: "sun", title: "State programs to explore", text: "WHEDA Advantage and Easy Close programs." },
    ],
    license: hubLicenseCard("WI"),
    programs: [
      {
        icon: "home",
        name: "Advantage Conventional",
        agency: "Wisconsin Housing and Economic Development Authority",
        summary:
          "A WHEDA first-mortgage program for a home in Wisconsin. First-time buyer status is not required. Terms and eligibility are set by WHEDA.",
        href: "https://www.wheda.com/homeownership-and-renters/home-buyers/available-programs",
        linkLabel: "Read about WHEDA programs",
      },
      {
        icon: "key",
        name: "Advantage FHA",
        agency: "Wisconsin Housing and Economic Development Authority",
        summary:
          "A WHEDA first-mortgage program that uses FHA financing for a home in Wisconsin. First-time buyer status is not required. Terms and eligibility are set by WHEDA.",
        href: "https://www.wheda.com/homeownership-and-renters/home-buyers/available-programs",
        linkLabel: "Read about WHEDA programs",
      },
      {
        icon: "coins",
        name: "Easy Close",
        agency: "Wisconsin Housing and Economic Development Authority",
        summary:
          "A WHEDA down payment assistance option that is used with a WHEDA first mortgage. Terms and eligibility are set by WHEDA.",
        href: "https://www.wheda.com/homeownership-and-renters/home-buyers/available-programs",
        linkLabel: "Read about WHEDA programs",
      },
      {
        icon: "search",
        name: "Find a WHEDA lender",
        agency: "Wisconsin Housing and Economic Development Authority",
        summary:
          "WHEDA publishes a list of lenders for its mortgage programs. Check WHEDA's official page for current lenders and program rules.",
        href: "https://www.wheda.com/home-buyers/find-a-wheda-lender/",
        linkLabel: "Find a participating lender",
      },
    ],
    programsNote:
      "HomeLoanAgents does not claim on this page to be a WHEDA participating lender. Check WHEDA's official site for current rules, education requirements, and participating lenders. Local city, county, and nonprofit programs may also exist; this page does not list every one.",
    pullQuote:
      "In Wisconsin, the real estate transfer fee, county loan limits, and closing customs each follow state and local rules. Knowing how they work early makes the road ahead easier to plan.",
    closingCosts: {
      items: [
        {
          icon: "stamp",
          title: "Real estate transfer fee",
          text: [
            text(
              "Wisconsin imposes this fee when many conveyances are recorded, and a transfer return is typically filed. Who pays it is usually set by the purchase contract. This page does not quote a fee amount.",
            ),
          ],
        },
        {
          icon: "key",
          title: "Title and closing",
          text: [
            text(
              "A title company or closing agent usually handles a Wisconsin purchase, including title insurance and recording.",
            ),
          ],
        },
        {
          icon: "doc",
          title: "Recording and official records",
          text: [
            text("The deed and mortgage are recorded with the register of deeds. Recording practices can vary by county."),
          ],
        },
        {
          icon: "calendar",
          title: "Prepaids and HOA",
          text: [
            text(
              "Prepaid taxes and insurance, plus any homeowners association or transfer charges, are common items on a Wisconsin purchase.",
            ),
          ],
        },
      ],
    },
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Wisconsin mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal(APPLY_URL, "Get started"),
      text(" page. We do not promise a live conversation on that call, and we do not promise a callback."),
    ],
    faqTitle: "Wisconsin FAQs",
    sections: [
      {
        id: "working-with",
        heading: "Who you are working with",
        icon: "shield",
        blocks: [
          {
            kind: "p",
            parts: [
              text("The full company license block is on our "),
              internal("/licensing#wisconsin", "Licensing and disclosures"),
              text(" page. You can also review the company and individual records on "),
              external(NMLS_COMPANY, "NMLS Consumer Access"),
              text(" (company "),
              external(NMLS_COMPANY, "NMLS #34381"),
              text(", individual "),
              external(NMLS_INDIVIDUAL, "NMLS #1192984"),
              text(")."),
            ],
          },
        ],
      },
      {
        id: "how",
        heading: "How a Wisconsin loan works with us",
        icon: "handshake",
        blocks: [
          { kind: "steps" },
          {
            kind: "p",
            parts: [
              text(
                "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. AI tools help with organizing and routine steps. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
              ),
            ],
          },
        ],
      },
      {
        id: "first-time",
        heading: "First-time buyers in Wisconsin",
        icon: "home",
        highlight: {
          text: "Advantage Conventional and Advantage FHA do not require first-time buyer status. WHEDA requires first-time buyers to complete homebuyer education. Confirm those rules on the official program pages, because exceptions can apply.",
        },
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Wisconsin Housing and Economic Development Authority (WHEDA) and other official programs may be offered through lenders they have authorized. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "A licensed loan officer can walk through budget, documents, any required homebuyer education, and the loan limit for the property county. For a general overview of the purchase process, see our ",
              ),
              internal("/buy/first-time-homebuyers", "first-time buyer guide"),
              text(" and our "),
              internal("/learn/mortgage-process", "mortgage process guide"),
              text("."),
            ],
          },
        ],
      },
      {
        id: "programs",
        heading: "Wisconsin housing finance programs",
        icon: "key",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Wisconsin Housing and Economic Development Authority (WHEDA) offers first-mortgage and down payment assistance programs through lenders it has authorized.",
              ),
            ],
          },
          { kind: "programs" },
        ],
      },
      {
        id: "limits",
        heading: "FHA and conforming loan limits in Wisconsin",
        icon: "map",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Loan limits cap how large certain loan types can be in a county. They are not a promise that a loan of that size will be available to you. FHFA sets annual conforming limits, and those limits vary by county. Look up the property county on FHFA's official list rather than assuming a number. FHA limits are set by HUD and also vary by county. A loan above the applicable conforming limit may be treated as a jumbo loan, which follows different guidelines.",
              ),
            ],
          },
          loanLimitLinks,
          { kind: "lookups" },
        ],
      },
      {
        id: "closing",
        heading: "Closing costs and customs in Wisconsin",
        icon: "doc",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Wisconsin purchases typically close with a title company or closing agent, rather than a required attorney closing. Who pays which charge is set by the purchase contract and local custom, and it can vary by county. Wisconsin imposes a real estate transfer fee when many conveyances are recorded, and a Real Estate Transfer Return is typically filed. See the ",
              ),
              external(
                "https://www.revenue.wi.gov/Pages/RETr/Home.aspx",
                "Wisconsin Department of Revenue Real Estate Transfer Return page",
              ),
              text(
                ". This page does not quote a fee amount. Your title company or closing agent can confirm what applies to a specific property.",
              ),
            ],
          },
          { kind: "costCards" },
          {
            kind: "p",
            parts: [
              text(
                "All of these items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        id: "talk",
        heading: "Talk with HomeLoanAgents",
        icon: "chat",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Wisconsin purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal(APPLY_URL, "Get started"),
              text(
                " page. A licensed loan officer is available to confirm anything you read here. This page is general information. It is not a loan approval, a commitment to lend, or a promise of a closing date.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Loan officer: Mark Ramirez, NMLS #1192984.",
              ),
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HomeLoanAgents licensed to originate mortgages in Wisconsin?",
        a: [
          text(
            "Yes. United Fidelity Funding Corp., NMLS #34381, holds a Mortgage Banker License issued by the Wisconsin Department of Financial Institutions. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
          ),
        ],
      },
      {
        q: "What first-time buyer programs are available in Wisconsin?",
        a: [
          text(
            "The Wisconsin Housing and Economic Development Authority publishes first-mortgage and down payment assistance programs, including Advantage Conventional, Advantage FHA, and Easy Close, on its official site. Eligibility, education requirements, and participating lenders are set by WHEDA and can change. This page does not promise that any program will be available on your loan.",
          ),
        ],
      },
      {
        q: "How do I find the loan limit for my Wisconsin county?",
        a: [
          text(
            "Use FHFA's conforming loan limit county list for conventional limits, and HUD's FHA mortgage limits lookup for FHA limits. Enter the county where the property is located. Limits change by year and by county.",
          ),
        ],
      },
      {
        q: "Does Wisconsin charge a real estate transfer fee?",
        a: [
          text(
            "Yes. Wisconsin imposes a real estate transfer fee when many conveyances are recorded, and a Real Estate Transfer Return is typically filed. Ask your title company or closing agent, or use the Wisconsin Department of Revenue page, for what applies to your property. This page does not quote a fee amount.",
          ),
        ],
      },
      {
        q: "Can I call with questions about a Wisconsin property?",
        a: [
          text(
            "Yes. Call (417) 524-3687 anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
          ),
        ],
      },
    ],
  },
];

export function filterLiveStateHubs<T extends { live: boolean }>(hubs: readonly T[]): T[] {
  return hubs.filter((hub) => hub.live);
}

export function getLiveStateHubs(): StateHub[] {
  return filterLiveStateHubs(stateHubs);
}

export function liveStateSlugs(): string[] {
  return getLiveStateHubs().map((hub) => hub.slug);
}

export function getStateHub(slug: string): StateHub | undefined {
  return getLiveStateHubs().find((hub) => hub.slug === slug);
}

export const MORTGAGE_INDEX_PATH = "/mortgage";
