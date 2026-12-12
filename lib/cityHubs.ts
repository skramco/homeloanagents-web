import { APPLY_URL } from "./constants";
import { flatFeeAmountLabel } from "./pricingCopy";
import type { LicensedStateCode } from "./licensedStates";
import {
  CALLBACK_MICROCOPY,
  FHFA_COUNTY,
  NMLS_COMPANY,
  NMLS_INDIVIDUAL,
  external,
  hubLicenseCard,
  internal,
  text,
  type HubFaq,
  type HubHighlight,
  type HubImage,
  type HubSection,
  type RichPart,
} from "./stateHubs";

const FHFA_2026 =
  "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026";
const FHFA_2027 =
  "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027";
const FHFA_2026_XLSX =
  "https://www.fhfa.gov/document/d/cll/fullcountyloanlimitlist2026_hera-based_final_flat.xlsx";
const FHFA_2027_XLSX =
  "https://www.fhfa.gov/document/d/cll/fullcountyloanlimitlist2027_hera-based_final_flat.xlsx";
const TSMC_RELEASE = "https://pr.tsmc.com/english/news/3358";
const TSMC_ARIZONA = "https://www.tsmc.com/static/abouttsmcaz/index.htm";
const PHOENIX_TSMC =
  "https://www.phoenix.gov/newsroom/ced-news/city-of-phoenix-celebrates-tsmc-arizona-s-continued-expansion.html";
const PHOENIX_VILLAGES =
  "https://www.phoenix.gov/administration/departments/pdd/planning-zoning/villages.html";
const REALTOR_PHOENIX =
  "https://www.realtor.com/news/local/phoenix-az/real-estate-market-phoenix-az-november-2026/";
const ARS_1133 = "https://www.azleg.gov/ars/11/01133.htm";
const ARS_475 = "https://www.azleg.gov/ars/11/00475.htm";

const phone: RichPart = { kind: "phone" };

export type CityHub = {
  live: boolean;
  slug: string;
  stateSlug: string;
  stateCode: LicensedStateCode;
  stateName: string;
  name: string;
  title: string;
  description: string;
  canonicalPath: string;
  h1: string;
  eyebrow: string;
  intro: string;
  lead: RichPart[];
  hero: HubImage;
  highlights: HubHighlight[];
  license: { label: string; value: string }[];
  sections: HubSection[];
  faqs: HubFaq[];
  faqTitle: string;
  indexLabel: string;
  indexSummary: string;
  steps?: { title: string; text: string }[];
};

export function cityHubPath(stateSlug: string, citySlug: string): string {
  return `/mortgage/${stateSlug}/${citySlug}`;
}

/** Shared on every city page. Names are the only words that change. */
export function workingWithSection(stateName: string, stateSlug: string): HubSection {
  return {
    id: "working-with",
    heading: "Who you are working with",
    icon: "shield",
    blocks: [
      {
        kind: "p",
        parts: [
          text("The full company license block is on our "),
          internal(`/licensing#${stateSlug}`, "Licensing and disclosures"),
          text(" page. You can also review the company and individual records on "),
          external(NMLS_COMPANY, "NMLS Consumer Access"),
          text(" (company "),
          external(NMLS_COMPANY, "NMLS #34381"),
          text(", individual "),
          external(NMLS_INDIVIDUAL, "NMLS #1192984"),
          text("). This guide sits under our "),
          internal(`/mortgage/${stateSlug}`, `${stateName} state guide`),
          text(
            `, which covers ${stateName} programs, county loan limits, and closing customs for the whole state.`,
          ),
        ],
      },
    ],
  };
}

/** Shared closing CTA. The second paragraph is hidden by the hub renderer. */
export function talkSection(cityName: string): HubSection {
  return {
    id: "talk",
    heading: "Talk with HomeLoanAgents",
    icon: "chat",
    blocks: [
      {
        kind: "p",
        parts: [
          text(`If you want to discuss a ${cityName} purchase or refinance, call `),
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
  };
}

const phoenix: CityHub = {
  live: true,
  slug: "phoenix",
  stateSlug: "arizona",
  stateCode: "AZ",
  stateName: "Arizona",
  name: "Phoenix",
  title: "Phoenix, Arizona home loans",
  description:
    "Phoenix, AZ home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Maricopa County loan limits and local context.",
  canonicalPath: cityHubPath("arizona", "phoenix"),
  h1: "Phoenix home loans with HomeLoanAgents",
  eyebrow: "Phoenix, Arizona city guide",
  indexLabel: "Phoenix home loans",
  indexSummary:
    "TSMC and North Phoenix context, Maricopa County loan limits, and closing customs for Phoenix buyers and homeowners.",
  intro:
    "Maybe you are moving to Phoenix for a new job, buying a first home near the desert foothills, or thinking about a refinance after years in the same house. This guide covers what is happening in the Valley, how Maricopa County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Arizona mortgage loan originator. If you are buying a home in the Phoenix area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/phoenix-hero",
    focal: { x: 62, y: 50 },
    credit: "Illustrative Phoenix neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Modern single-story desert home with warm stucco walls and large lit windows, a saguaro, barrel cactus and ocotillo in the yard, and a red rock desert mountain behind at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Licensed in Arizona",
      text: "Mortgage banker license No. BK-2015110 from Arizona DIFI.",
    },
    {
      icon: "calendar",
      title: "TSMC in North Phoenix",
      text: "TSMC broke ground on its fifth Arizona fab on Dec. 4, 2026.",
    },
    {
      icon: "map",
      title: "Maricopa County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Phoenix-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("AZ"),
  faqTitle: "Phoenix FAQs",
  sections: [
    workingWithSection("Arizona", "arizona"),
    {
      id: "tsmc",
      heading: "TSMC and North Phoenix: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "On Dec. 4, 2026, TSMC broke ground on its fifth advanced semiconductor fab in Arizona and dedicated its expanded South Campus in Phoenix, according to ",
            ),
            external(TSMC_RELEASE, "TSMC's press release"),
            text(" and the "),
            external(PHOENIX_TSMC, "City of Phoenix"),
            text(". TSMC says its North and South campuses span a unified 2,000-acre footprint."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "TSMC's first Arizona fab began high-volume production in the fourth quarter of 2024, and TSMC targets volume production at its second fab in the second half of 2027, according to ",
            ),
            external(TSMC_ARIZONA, "TSMC Arizona"),
            text(
              ". TSMC says that over the multi-year buildout the project is projected to create more than 40,000 construction jobs, support over 18,000 on-site employees, and generate over 20,000 indirect jobs. The City of Phoenix describes different job counts for the latest phase, so read each figure as a projection from its own source, not as something we are forecasting.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A buildout this size can bring new residents to the Phoenix area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Valley often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and who will hold escrow. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Phoenix villages, neighboring cities, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Phoenix organizes itself into 15 urban villages, each with a Village Planning Committee that advises the city on planning and zoning, according to the City's ",
            ),
            external(PHOENIX_VILLAGES, "Planning and Development Department"),
            text(
              ". Village names show up in listings and in conversation: Ahwatukee Foothills, Alhambra, Camelback East, Central City, Deer Valley, Desert View, Encanto, Estrella, Laveen, Maryvale, North Gateway, North Mountain, Paradise Valley, Rio Vista, and South Mountain.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Phoenix sits inside a larger Valley of separate cities. Scottsdale, Tempe, Mesa, Chandler, and Glendale are their own municipalities, and they are also in Maricopa County. A listing with a Phoenix mailing address can fall in a different city or in unincorporated county land, which can change which services, taxes, and rules apply. Confirm the city, the county, and any homeowners association with your agent and your escrow officer before you rely on a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Phoenix-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Phoenix metro housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Realtor.com reported 21,304 active listings in the Phoenix metro area in November 2026, with a median of 66 days on market (",
            ),
            external(REALTOR_PHOENIX, "Realtor.com, Dec. 4, 2026"),
            text(
              "). That is one source's snapshot of one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Maricopa County loan limits",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Phoenix is the county seat of Maricopa County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Maricopa County:",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              text(
                "2026: one unit $832,750, two units $1,066,250, three units $1,288,800, four units $1,601,750.",
              ),
            ],
            [
              text(
                "2027: one unit $855,400, two units $1,095,250, three units $1,323,900, four units $1,645,350.",
              ),
            ],
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "A loan limit is a cap, not a promise that a loan of that size is available to you. A loan above the applicable conforming limit may be a jumbo loan, which follows different guidelines. FHA limits are set by HUD and also vary by county. Check the property's county, not just its mailing address, and confirm the current figures with FHFA before you rely on them.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [external(FHFA_2026, "FHFA 2026 announcement")],
            [external(FHFA_2026_XLSX, "2026 county list (Excel)")],
            [external(FHFA_2027, "FHFA 2027 announcement")],
            [external(FHFA_2027_XLSX, "2027 county list (Excel)")],
            [external(FHFA_COUNTY, "County lists and map")],
          ],
        },
        { kind: "lookups" },
      ],
    },
    {
      id: "buying",
      heading: "Buying a home in the Phoenix area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Phoenix purchase usually moves through the same steps as elsewhere in Arizona: a purchase contract, an escrow opened with a title company, a loan application and underwriting, an appraisal, and closing. Our ",
            ),
            internal("/buy/pre-approval", "pre-approval guide"),
            text(" and "),
            internal("/learn/mortgage-process", "mortgage process guide"),
            text(" explain each step, and first-time buyers can start with the "),
            internal("/buy/first-time-homebuyers", "first-time buyer guide"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Arizona has official down payment assistance programs, including HOME+Plus from the Arizona IDA, offered through participating lenders. HomeLoanAgents does not claim on this page to be a participating lender. See the ",
            ),
            internal("/mortgage/arizona#programs", "Arizona programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Phoenix from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    {
      id: "refinance",
      heading: "Refinancing a Phoenix home",
      icon: "doc",
      blocks: [
        {
          kind: "p",
          parts: [
            text("Homeowners refinance for many reasons, such as changing a loan term, adding or removing a borrower, or using home equity. Read about a "),
            internal("/refinance/rate-and-term", "rate-and-term refinance"),
            text(" and a "),
            internal("/refinance/cash-out", "cash-out refinance"),
            text(" before you decide."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "A refinance has its own closing costs, and whether it makes sense depends on your current loan, your balance, how long you expect to stay, and your goals. We do not promise that a refinance will lower your payment or your rate, and we do not promise an approval or a timeline.",
            ),
          ],
        },
      ],
    },
    {
      id: "cost",
      heading: "What working with HomeLoanAgents costs",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              `We charge one flat lender origination fee of ${flatFeeAmountLabel} that covers underwriting, processing, and the credit report. It is the same on every loan program we originate and does not change with the loan amount. Third-party costs such as the appraisal, title, escrow, government fees, and prepaids are separate and appear on your Loan Estimate. See our `,
            ),
            internal("/pricing", "pricing page"),
            text(" for the full fee disclosure and our "),
            internal("/learn/how-a-flat-origination-fee-works", "flat origination fee guide"),
            text("."),
          ],
        },
      ],
    },
    {
      id: "how",
      heading: "How a Phoenix loan works with us",
      icon: "handshake",
      blocks: [
        { kind: "steps" },
        {
          kind: "p",
          parts: [
            text(
              "You share your goals, we help organize the file, a licensed loan officer reviews your options, and a human underwriter makes the credit decision. Our AI agents help process loans by organizing documents and flagging what is missing, and human mortgage professionals and underwriters supervise the work. People remain responsible for lending decisions. We do not promise an approval, a timeline to close, or a particular loan product before your file is reviewed. Not all products are available in all states or for every property.",
            ),
          ],
        },
      ],
    },
    {
      id: "closing",
      heading: "Closing and recording in Maricopa County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Arizona purchases typically close through a licensed escrow agent, often a title company. After closing, the deed is recorded with the Maricopa County Recorder. Arizona law requires an affidavit of legal value to be appended to a deed that evidences a transfer of title at the time of recording, unless an exemption applies (",
            ),
            external(ARS_1133, "A.R.S. 11-1133"),
            text("). Recording fees are set by statute ("),
            external(ARS_475, "A.R.S. 11-475"),
            text(
              "), and this page does not quote a fee. Arizona does not impose a state real estate transfer tax; see the ",
            ),
            internal("/mortgage/arizona#closing", "Arizona state guide"),
            text(
              ". Your escrow officer or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
            ),
          ],
        },
      ],
    },
    {
      id: "sources",
      heading: "Sources and dates",
      icon: "search",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The facts above about TSMC, Phoenix, housing inventory, and loan limits come from these sources, read on Dec. 11, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [external(TSMC_RELEASE, "TSMC, TSMC Celebrates Continued U.S. Expansion, Dec. 4, 2026")],
            [external(TSMC_ARIZONA, "TSMC Arizona")],
            [
              external(
                PHOENIX_TSMC,
                "City of Phoenix, City of Phoenix Celebrates TSMC Arizona's Continued Expansion, Dec. 7, 2026",
              ),
            ],
            [
              external(
                REALTOR_PHOENIX,
                "Realtor.com, Phoenix Buyers Hold the Edge as Inventory Outpaces the Nation, Dec. 4, 2026",
              ),
            ],
            [external(PHOENIX_VILLAGES, "City of Phoenix urban villages")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
            [external(ARS_1133, "A.R.S. 11-1133")],
            [external(ARS_475, "A.R.S. 11-475")],
          ],
        },
      ],
    },
    talkSection("Phoenix"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Phoenix?",
      a: [
        text(
          "Yes, in Arizona. United Fidelity Funding Corp. holds an Arizona Mortgage Banker License, No. BK-2015110, issued by the Arizona Department of Insurance and Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Phoenix?",
      a: [
        text(
          "Phoenix is in Maricopa County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the TSMC expansion change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a campus does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Phoenix for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    {
      q: "What does HomeLoanAgents charge?",
      a: [
        text(
          `We charge one flat lender origination fee of ${flatFeeAmountLabel} that covers underwriting, processing, and the credit report. Third-party costs such as the appraisal, title, and escrow are separate. See our pricing page for the full fee disclosure.`,
        ),
      ],
    },
    {
      q: "Can I call with questions about a Phoenix property?",
      a: [
        text("Yes. Call "),
        phone,
        text(
          " anytime, or text or email, or use the Get started page. We do not promise a live conversation or a callback on a set timeline.",
        ),
      ],
    },
  ],
};

const cityHubs: CityHub[] = [phoenix];

export function getLiveCityHubs(): CityHub[] {
  return cityHubs.filter((city) => city.live);
}

export function getCityHub(stateSlug: string, citySlug: string): CityHub | undefined {
  return getLiveCityHubs().find((city) => city.stateSlug === stateSlug && city.slug === citySlug);
}

export function getLiveCityHubsForState(stateSlug: string): CityHub[] {
  return getLiveCityHubs().filter((city) => city.stateSlug === stateSlug);
}

export function cityStaticParams(): { state: string; city: string }[] {
  return getLiveCityHubs().map((city) => ({ state: city.stateSlug, city: city.slug }));
}

/** Static paths plus the mortgage index, live state hubs, and live city hubs. */
export function sitemapPathsWithCities(
  staticPaths: readonly string[],
  mortgageIndex: string,
  statePaths: readonly string[],
): string[] {
  return [
    ...staticPaths,
    mortgageIndex,
    ...statePaths,
    ...getLiveCityHubs().map((city) => city.canonicalPath),
  ];
}
