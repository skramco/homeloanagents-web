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
const MICRON_ID = "https://www.micron.com/us-expansion/id";
const BOISE_MARKET =
  "https://www.boirealtors.com/wp-content/uploads/2026/12/Market-Report-November-2026-Ada-County.pdf";
const BOISE_NEIGHBORHOODS =
  "https://www.cityofboise.org/programs/energize/neighborhood-associations/";
const ADA_CITIES =
  "https://adacounty.id.gov/clerk/wp-content/uploads/sites/9/2023/02/AdaCities.pdf";
const BOISE_HCD =
  "https://www.cityofboise.org/departments/planning-and-development-services/housing-and-community-development/";
const BOISE_HOP =
  "https://www.cityofboise.org/media/18029/homeownership-opportunity-program-policy-2025-revision.pdf";
const ADA_RECORDS = "https://adacounty.id.gov/clerk/property-records/";
const IDAHO_3205 =
  "https://legislature.idaho.gov/statutesrules/idstat/Title31/T31CH32/SECT31-3205/";
const UA_HUB =
  "https://news.arizona.edu/news/arizona-taiwan-partnership-opens-tucson-semiconductor-hub";
const PIMA_HUB =
  "https://www.pima.gov/content/news/pima-county-helps-launch-international-semiconductor-hub-in-downtown-tucson";
const TUCSON_MARKET = "https://www.tucsonrealtors.org/wp-content/uploads/MLSSAZ-TAR-Nov-2026.pdf";
const PIMA_AREAS = "https://www.pima.gov/incorporated-areas";
const TUCSON_DPA =
  "https://www.tucsonaz.gov/Departments/Housing-and-Community-Development/Housing-Assistance/Down-Payment-Assistance-Program";
const CIC_DPA = "https://cictucson.org/downpayment-assistance/";
const PIMA_OWNER = "https://www.pima.gov/home-owner-resources";
const SOLSTICE_RELEASE =
  "https://www.solstice.com/us/en/news-events/press-releases/2025/12/solstice-advanced-materials-spokane-expansion-semiconductor-innovation";
const SPOKANE_MARKET = "https://www.spokanerealtors.com/Market%20Activity/market-activity-1226.pdf";
const WA_HOME_ADVANTAGE = "https://heretohome.org/loans/home-advantage/";
const WA_DPA = "https://heretohome.org/downpayment-assistance/";
const RCW_3618010 = "https://app.leg.wa.gov/RCW/default.aspx?cite=36.18.010";
const RCW_8245 = "https://app.leg.wa.gov/RCW/default.aspx?cite=82.45";
const WA_REET = "https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax";
const CHAMBER_SCHWAN =
  "https://siouxfallschamber.com/sioux-falls-facility-takes-shape-as-cj-schwans-builds-for-the-future/";
const RASE_MARKET = "https://rase-inc.org/market-data-news";
const SD_FIRST_TIME = "https://www.sdhousing.org/ready-to-buy/first-time-homebuyer";
const SD_DPA = "https://www.sdhousing.org/ready-to-buy/available-programs/downpayment-assistance";
const SD_FIND_LENDER = "https://www.sdhousing.org/ready-to-buy/find-a-lender";
const SIOUX_FALLS_HOUSING = "https://www.siouxfalls.gov/housing";
const SD_43_4_21 = "https://sdlegislature.gov/Statutes/43-4-21";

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

/** Shared refinance copy. The heading uses the city name. */
export function refinanceSection(
  cityName: string,
  extra: HubSection["blocks"] = [],
): HubSection {
  return {
    id: "refinance",
    heading: `Refinancing a ${cityName} home`,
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
      ...extra,
    ],
  };
}

/** Shared origination-fee section. */
export function costSection(): HubSection {
  return {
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
  };
}

/** Shared process section. The heading uses the city name. */
export function howSection(cityName: string): HubSection {
  return {
    id: "how",
    heading: `How a ${cityName} loan works with us`,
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
  };
}

const LIMIT_2026 =
  "2026: one unit $832,750, two units $1,066,250, three units $1,288,800, four units $1,601,750.";
const LIMIT_2027 =
  "2027: one unit $855,400, two units $1,095,250, three units $1,323,900, four units $1,645,350.";

function countyLimitBlocks(intro: string): HubSection["blocks"] {
  return [
    { kind: "p", parts: [text(intro)] },
    {
      kind: "ul",
      items: [[text(LIMIT_2026)], [text(LIMIT_2027)]],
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
  ];
}

function feeFaq(): RichPart[] {
  return [
    text(
      `We charge one flat lender origination fee of ${flatFeeAmountLabel} that covers underwriting, processing, and the credit report. Third-party costs such as the appraisal, title, and escrow are separate. See our pricing page for the full fee disclosure.`,
    ),
  ];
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
        ...countyLimitBlocks(
          "Phoenix is the county seat of Maricopa County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Maricopa County:",
        ).slice(1),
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
    refinanceSection("Phoenix"),
    costSection(),
    howSection("Phoenix"),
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
      a: feeFaq(),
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

const boise: CityHub = {
  live: true,
  slug: "boise",
  stateSlug: "idaho",
  stateCode: "ID",
  stateName: "Idaho",
  name: "Boise",
  title: "Boise, Idaho home loans",
  description:
    "Boise, ID home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Ada County loan limits and local context.",
  canonicalPath: cityHubPath("idaho", "boise"),
  h1: "Boise home loans with HomeLoanAgents",
  eyebrow: "Boise, Idaho city guide",
  indexLabel: "Boise home loans",
  indexSummary:
    "Micron's Boise fabs, Ada County loan limits, City of Boise program links, and closing customs for Boise buyers and homeowners.",
  intro:
    "Maybe you are moving to the Boise area for a new job, buying a first home near the foothills, or thinking about a refinance after years in the same house. This guide covers what is happening in Boise, how Ada County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Broker/Lender License issued by the Idaho Department of Finance. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Boise area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/boise-hero",
    focal: { x: 60, y: 50 },
    credit: "Illustrative Boise neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Brick and wood bungalow with a covered porch and warmly lit windows on a tree-lined street with autumn maples, and snow-dusted foothills behind at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Idaho mortgage broker/lender license",
      text: "United Fidelity Funding Corp. holds a Mortgage Broker/Lender License issued by the Idaho Department of Finance.",
    },
    {
      icon: "calendar",
      title: "Micron in Boise",
      text: "Micron says DRAM output at its first Idaho fab is scheduled to begin in 2027.",
    },
    {
      icon: "map",
      title: "Ada County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Boise-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("ID"),
  faqTitle: "Boise FAQs",
  sections: [
    workingWithSection("Idaho", "idaho"),
    {
      id: "micron",
      heading: "Micron and Boise: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Micron Technology says it plans to invest in two leading-edge, high-volume memory fabs in Boise, Idaho, and expects the plans to create over 17,000 new jobs, according to ",
            ),
            external(MICRON_ID, "Micron's Idaho expansion page"),
            text(
              ". Micron says it has already achieved key construction milestones on its first Idaho fab, with DRAM output scheduled to begin in 2027.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Micron says locating the two Idaho fabs with its Idaho research and development operations will drive faster time to market for leading-edge products, including High Bandwidth Memory, which Micron calls essential to the AI market. Every job figure and date here is Micron's own projection or schedule, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A buildout like this can bring new residents to the Boise area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Boise area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle escrow. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Boise neighborhoods, nearby cities, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The City of Boise lists more than 30 neighborhood associations in its Energize Our Neighborhoods program, according to the City's ",
            ),
            external(BOISE_NEIGHBORHOODS, "Neighborhood Associations page"),
            text(
              ". Association names show up in listings and in conversation, including Barber Valley, Central Bench, Downtown Boise, East End, Hillcrest, North End, Warm Springs Mesa, West Bench, and West End. This is a sample of names, not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text("Boise sits in Ada County. The Ada County Clerk's "),
            external(ADA_CITIES, "map of Ada County cities"),
            text(
              " shows Boise, Eagle, Garden City, Kuna, Meridian, and Star as separate cities. A listing with a Boise mailing address can fall in a different city or in unincorporated county land, which can change which services, taxes, and rules apply. FHFA's county list also groups Ada, Boise, Canyon, Gem, and Owyhee counties in one Boise City metro area, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Boise-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Boise area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Boise Regional REALTORS reported inventory of 1,827 single-family homes in Ada County in November 2026, with days on market of 41 (",
            ),
            external(
              BOISE_MARKET,
              "Boise Regional REALTORS, Ada County November 2026 market statistics",
            ),
            text(
              ", Intermountain MLS data as of Dec. 9, 2026). That is one source's snapshot of one month for one county, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Ada County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Boise is in Ada County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Ada County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Boise area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Boise purchase usually moves through the same steps as elsewhere in Idaho: a purchase contract, an escrow opened with a title company, a loan application and underwriting, an appraisal, and closing. Our ",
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
              "Idaho Housing and Finance Association offers mortgage loans and down payment and closing cost assistance through its lending partners. HomeLoanAgents does not claim on this page to be an Idaho Housing participating lender. See the ",
            ),
            internal("/mortgage/idaho#programs", "Idaho programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City of Boise also publishes a Homeownership Opportunity Program policy. It describes assistance, in the form of a mortgage, toward the down payment or closing costs for qualified buyers purchasing a home within Boise city limits, supported by the City's federal housing grant funding, with income and property rules set by the City. See the City's ",
            ),
            external(BOISE_HCD, "Housing and Community Development page"),
            text(" and the "),
            external(BOISE_HOP, "program policy"),
            text(
              " (revised Feb. 20, 2025). Rules change, so confirm them with the City. We are not connected to the program.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Boise from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Boise"),
    costSection(),
    howSection("Boise"),
    {
      id: "closing",
      heading: "Closing and recording in Ada County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A title company commonly handles an Idaho purchase, including escrow, title insurance, and recording. After closing, the deed and deed of trust are recorded with the Ada County Recorder, whose office is part of the ",
            ),
            external(ADA_RECORDS, "Ada County Clerk's property records"),
            text(". The county recorder's fees are set by "),
            external(IDAHO_3205, "Idaho Code § 31-3205"),
            text(
              ", and this page does not quote a fee. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/idaho#closing", "Idaho state guide"),
            text(
              ". Your title company or the county recorder can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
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
              "The facts above about Micron, Boise, housing inventory, and loan limits come from these sources, read on Dec. 12, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                MICRON_ID,
                "Micron Technology, Micron's plans to bring leading-edge memory manufacturing to Idaho",
              ),
            ],
            [
              external(
                BOISE_MARKET,
                "Boise Regional REALTORS, Ada County November 2026 market statistics",
              ),
            ],
            [external(BOISE_NEIGHBORHOODS, "City of Boise, Neighborhood Associations")],
            [external(ADA_CITIES, "Ada County Clerk, map of Ada County cities")],
            [external(BOISE_HCD, "City of Boise, Housing and Community Development")],
            [external(BOISE_HOP, "City of Boise, Homeownership Opportunity Program policy")],
            [external(ADA_RECORDS, "Ada County Clerk, Property Records")],
            [external(IDAHO_3205, "Idaho Code 31-3205")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Boise"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Boise?",
      a: [
        text(
          "Yes, in Idaho. United Fidelity Funding Corp. holds an Idaho Mortgage Broker/Lender License, No. MBL-2080034381, issued by the Idaho Department of Finance, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Boise?",
      a: [
        text(
          "Boise is in Ada County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does Micron's expansion change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Boise area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Boise property?",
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

const tucson: CityHub = {
  live: true,
  slug: "tucson",
  stateSlug: "arizona",
  stateCode: "AZ",
  stateName: "Arizona",
  name: "Tucson",
  title: "Tucson, Arizona home loans",
  description:
    "Tucson, AZ home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Pima County loan limits and local context.",
  canonicalPath: cityHubPath("arizona", "tucson"),
  h1: "Tucson home loans with HomeLoanAgents",
  eyebrow: "Tucson, Arizona city guide",
  indexLabel: "Tucson home loans",
  indexSummary:
    "Downtown Tucson's new Talent and Innovation Hub, Pima County loan limits, local assistance links, and closing customs for Tucson buyers and homeowners.",
  intro:
    "Maybe you are moving to Tucson for work or school, buying a first home with mountains on the horizon, or thinking about a refinance after years in the same house. This guide covers what is happening in downtown Tucson, how Pima County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Arizona mortgage loan originator. If you are buying a home in the Tucson area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/tucson-hero",
    focal: { x: 52, y: 50 },
    credit: "Illustrative Tucson neighborhood. AI-generated image.",
    source: { kind: "generated", license: "Generated for HomeLoanAgents" },
    alt: "Southwestern adobe-style home with terracotta stucco walls, a shaded wooden portal and large lit windows, a tall saguaro, agave, prickly pear and a mesquite tree, and snow-dusted mountains behind at golden hour",
  },
  highlights: [
    {
      icon: "shield",
      title: "Licensed in Arizona",
      text: "Mortgage banker license No. BK-2015110 from Arizona DIFI.",
    },
    {
      icon: "calendar",
      title: "Talent hub in downtown Tucson",
      text: "The Talent and Innovation Hub opened at the Roy Place Building on Nov. 13, 2026.",
    },
    {
      icon: "map",
      title: "Pima County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Tucson-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("AZ"),
  faqTitle: "Tucson FAQs",
  sections: [
    workingWithSection("Arizona", "arizona"),
    {
      id: "talent-hub",
      heading: "Downtown Tucson's Talent and Innovation Hub: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "On Nov. 13, 2026, the University of Arizona, Pima County, and Taiwan's National Yang Ming Chiao Tung University opened the Talent and Innovation Hub in the historic Pima County Roy Place Building in downtown Tucson, according to ",
            ),
            external(PIMA_HUB, "Pima County"),
            text(" and "),
            external(UA_HUB, "University of Arizona News"),
            text("."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The university says university and community college students will have access to hands-on training, academic programs and advisors, student exchanges, and employers recruiting prospective talent, and Pima County says the hub is meant to prepare students and workers for careers in the semiconductor industry and other emerging technologies. Those are the partners' stated goals, not results we can measure or forecast.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A workforce and training project downtown may be one more reason people consider living in or moving to the Tucson area, and steady local work may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer or program.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Moving to Southern Arizona?",
        text: "Buyers new to Tucson often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and who will hold escrow. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Tucson, nearby towns, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text("Tucson is in Pima County. Pima County's "),
            external(PIMA_AREAS, "Incorporated Areas page"),
            text(
              " lists the City of South Tucson, the City of Tucson, the Town of Marana, and the Town of Oro Valley, each with its own local government. A listing with a Tucson mailing address can fall in a neighboring jurisdiction or in unincorporated Pima County land, which can change which services, taxes, and rules apply. Confirm the jurisdiction, the county, and any homeowners association with your agent and your escrow officer before you rely on a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Tucson-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Tucson-area housing includes single-family homes, townhouses, condominiums, and manufactured homes, and some loan programs treat those property types differently. Tell your loan officer early which type you are looking at.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Tucson housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Tucson Association of REALTORS reported 5,135 active listings and 1,369 new listings in November 2026, with a median of 32 days on market (",
            ),
            external(
              TUCSON_MARKET,
              "Tucson Association of REALTORS, Market Activity and Pricing, November 2026",
            ),
            text(
              ", MLSSAZ data, snapshot taken Dec. 7, 2026). That is one source's snapshot of one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Pima County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Tucson is in Pima County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Pima County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Tucson area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Tucson purchase usually moves through the same steps as elsewhere in Arizona: a purchase contract, an escrow opened with a title company, a loan application and underwriting, an appraisal, and closing. Our ",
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
            text("The City of Tucson also runs a "),
            external(TUCSON_DPA, "Down Payment Assistance Program"),
            text(
              " for homebuyers purchasing in the City of Tucson and Pima County, excluding Tribal lands, and ",
            ),
            external(CIC_DPA, "CIC Tucson"),
            text(
              " administers down payment assistance programs in Pima County. Income limits, homebuyer counseling, and other rules are set by each program and can change, so read the official pages and confirm them yourself. We do not claim to be a participating lender or connected to either program.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Tucson from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Tucson", [
      {
        kind: "p",
        parts: [
          text(
            "If you are having trouble with a mortgage payment, Pima County lists foreclosure prevention resources and HUD-certified housing counseling agencies on its ",
          ),
          external(PIMA_OWNER, "Home Owner Resources page"),
          text(". Those resources are separate from HomeLoanAgents."),
        ],
      },
    ]),
    costSection(),
    howSection("Tucson"),
    {
      id: "closing",
      heading: "Closing and recording in Pima County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Arizona purchases typically close through a licensed escrow agent, often a title company. After closing, the deed is recorded with the Pima County Recorder. Arizona law requires an affidavit of legal value to be appended to a deed that evidences a transfer of title at the time of recording, unless an exemption applies (",
            ),
            external(ARS_1133, "A.R.S. 11-1133"),
            text("). Recording fees are set by statute ("),
            external(ARS_475, "A.R.S. 11-475"),
            text(
              "), and the Pima County Recorder publishes its own fee schedule, so this page does not quote a fee. Arizona does not impose a state real estate transfer tax; see the ",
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
              "The facts above about Tucson, housing inventory, and loan limits come from these sources, read on Dec. 12, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                UA_HUB,
                "University of Arizona News, Arizona-Taiwan partnership opens Tucson semiconductor hub, Nov. 16, 2026",
              ),
            ],
            [
              external(
                PIMA_HUB,
                "Pima County, Pima County helps launch international semiconductor hub in downtown Tucson, Nov. 24, 2026",
              ),
            ],
            [
              external(
                TUCSON_MARKET,
                "Tucson Association of REALTORS, Market Activity and Pricing, November 2026",
              ),
            ],
            [external(PIMA_AREAS, "Pima County, Incorporated Areas")],
            [external(TUCSON_DPA, "City of Tucson, Down Payment Assistance Program")],
            [external(CIC_DPA, "CIC Tucson, Down Payment Assistance")],
            [external(PIMA_OWNER, "Pima County, Home Owner Resources")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
            [external(ARS_1133, "A.R.S. 11-1133")],
            [external(ARS_475, "A.R.S. 11-475")],
          ],
        },
      ],
    },
    talkSection("Tucson"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Tucson?",
      a: [
        text(
          "Yes, in Arizona. United Fidelity Funding Corp. holds an Arizona Mortgage Banker License, No. BK-2015110, issued by the Arizona Department of Insurance and Financial Institutions, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Tucson?",
      a: [
        text(
          "Tucson is in Pima County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the Talent and Innovation Hub change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about a training project or an employer does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Tucson for work or school. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Tucson property?",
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

const spokane: CityHub = {
  live: true,
  slug: "spokane",
  stateSlug: "washington",
  stateCode: "WA",
  stateName: "Washington",
  name: "Spokane",
  title: "Spokane, Washington home loans",
  description:
    "Spokane, WA home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Spokane County loan limits and local context.",
  canonicalPath: cityHubPath("washington", "spokane"),
  h1: "Spokane home loans with HomeLoanAgents",
  eyebrow: "Spokane, Washington city guide",
  indexLabel: "Spokane home loans",
  indexSummary:
    "Solstice's Spokane Valley expansion, Spokane County loan limits, Washington program links, and closing customs for Spokane buyers and homeowners.",
  intro:
    "Maybe you are moving to the Spokane area for a new job, buying a first home near the river, or thinking about a refinance after years in the same house. This guide covers what is happening in Spokane Valley, how Spokane County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the Washington mortgage loan originator. If you are buying a home in the Spokane area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/spokane-hero",
    focal: { x: 40, y: 50 },
    credit:
      "Downtown Spokane from the air. Photo by Quintin Soloviev, CC BY 4.0, via Wikimedia Commons. Cropped, resized and retouched to blur commercial lettering.",
    source: {
      kind: "wikimedia",
      url: "https://commons.wikimedia.org/wiki/File:Spokane,_Washington_skyline.jpg",
      author: "Quintin Soloviev",
      license: "CC BY 4.0",
    },
    alt: "Aerial view of downtown Spokane in daylight, with a concrete arch bridge over the Spokane River, brick and glass buildings, and hills under a cloudy sky in the distance",
  },
  highlights: [
    {
      icon: "shield",
      title: "Washington consumer loan company license",
      text: "United Fidelity Funding Corp. holds a Consumer Loan Company License issued by the Washington Department of Financial Institutions.",
    },
    {
      icon: "calendar",
      title: "Solstice in Spokane Valley",
      text: "Solstice says its Spokane Valley expansion is expected to double sputtering target capacity by the end of 2029.",
    },
    {
      icon: "map",
      title: "Spokane County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Spokane-area borrowers buy a home or refinance one.",
    },
  ],
  // State hub keeps the Washington MLO number via HUB_LO_OVERRIDE. City pages stay NMLS-only.
  license: hubLicenseCard("WA").map((row) =>
    row.label === "Loan officer" ? { ...row, value: "Mark Ramirez, NMLS #1192984." } : row,
  ),
  faqTitle: "Spokane FAQs",
  sections: [
    workingWithSection("Washington", "washington"),
    {
      id: "solstice",
      heading: "Solstice and Spokane Valley: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Solstice Advanced Materials said on Dec. 2, 2025 that it had broken ground on an expansion of its electronic materials facility in Spokane Valley, Washington, according to its ",
            ),
            external(SOLSTICE_RELEASE, "Solstice press release"),
            text(
              ". Solstice says the facility's current production capacity for sputtering targets is expected to double by the end of 2029, and that it plans to add over 80 new positions.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Solstice describes sputtering targets as vital for producing the interconnects in advanced logic and memory chips, and says the project includes investments to upskill technicians. Every figure and date here is Solstice's own projection or schedule, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? An expansion like this can bring new residents to the Spokane area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Spokane area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which escrow or title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Spokane areas, nearby cities, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Spokane REALTORS groups Spokane County sales into regions in its monthly residential report, including Downtown, North, South, Valley, and West Plains, according to its ",
            ),
            external(SPOKANE_MARKET, "November 2026 residential report"),
            text(
              ". These are the association's reporting regions, not official neighborhood boundaries, and this is not a ranking or a description of any area.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Spokane is in Spokane County. A listing with a Spokane mailing address can fall in a different city, in a nearby community such as Spokane Valley, or in unincorporated county land, which can change which services, taxes, and rules apply. FHFA's county list also places Spokane County and Stevens County in one metro area, so confirm the property county before you rely on a loan limit or a quote.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Spokane-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Spokane area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Spokane REALTORS reported 357 closed sales of single-family homes on less than one acre, including condominiums, in November 2026, with 1,387 properties for sale at the end of the month and 3.9 months of supply (",
            ),
            external(SPOKANE_MARKET, "Spokane REALTORS, November 2026 residential report"),
            text(
              ", closed sales reported through Dec. 6, 2026). That is one source's snapshot of one month for one county, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Spokane County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Spokane is in Spokane County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Spokane County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Spokane area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Spokane purchase usually moves through the same steps as elsewhere in Washington: a purchase contract, an escrow opened with a title or escrow company, a loan application and underwriting, an appraisal, and closing. Our ",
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
              "The Washington State Housing Finance Commission offers first-mortgage programs such as ",
            ),
            external(WA_HOME_ADVANTAGE, "Home Advantage"),
            text(" and House Key Opportunity, and "),
            external(WA_DPA, "down payment assistance"),
            text(
              " options, through lenders it has authorized. HomeLoanAgents does not claim on this page to be a Commission participating lender. See the ",
            ),
            internal("/mortgage/washington#programs", "Washington programs section"),
            text(" for the official links, and check each program's rules and lender list yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Local city, county, and nonprofit programs may also exist in Spokane County. This page does not list them, and we are not connected to any of them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Spokane from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Spokane"),
    costSection(),
    howSection("Spokane"),
    {
      id: "closing",
      heading: "Closing and recording in Spokane County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Washington purchases typically close in escrow with a title company or escrow agent. After closing, the deed and deed of trust are recorded with the county auditor, the county recording officer, who for Spokane County is the Spokane County Auditor. County auditor fees are set by ",
            ),
            external(RCW_3618010, "RCW 36.18.010"),
            text(", and the real estate excise tax is imposed under "),
            external(RCW_8245, "chapter 82.45 RCW"),
            text(" and described on the "),
            external(WA_REET, "Washington Department of Revenue real estate excise tax page"),
            text(
              ". This page does not quote a fee or a tax amount. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/washington#closing", "Washington state guide"),
            text(
              ". Your escrow or closing agent can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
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
              "The facts above about Solstice, Spokane County housing activity, and loan limits come from these sources, read on Dec. 13, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                SOLSTICE_RELEASE,
                "Solstice Advanced Materials, press release on breaking ground on its Spokane Valley expansion",
              ),
            ],
            [external(SPOKANE_MARKET, "Spokane REALTORS, November 2026 residential report")],
            [external(WA_HOME_ADVANTAGE, "Washington State Housing Finance Commission, Home Advantage")],
            [
              external(
                WA_DPA,
                "Washington State Housing Finance Commission, down payment assistance",
              ),
            ],
            [external(RCW_3618010, "RCW 36.18.010")],
            [external(RCW_8245, "Chapter 82.45 RCW")],
            [external(WA_REET, "Washington Department of Revenue, real estate excise tax")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Spokane"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Spokane?",
      a: [
        text(
          "Yes, in Washington. United Fidelity Funding Corp. d/b/a UFF West Funding Corp., powered by United Fidelity Funding Corp., NMLS #34381, holds a Consumer Loan Company License, No. CL-34381, issued by the Washington Department of Financial Institutions. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Spokane?",
      a: [
        text(
          "Spokane is in Spokane County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does Solstice's expansion change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to the Spokane area for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Spokane property?",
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

const siouxFalls: CityHub = {
  live: true,
  slug: "sioux-falls",
  stateSlug: "south-dakota",
  stateCode: "SD",
  stateName: "South Dakota",
  name: "Sioux Falls",
  title: "Sioux Falls, South Dakota home loans",
  description:
    "Sioux Falls, SD home loan guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Minnehaha County loan limits and local context.",
  canonicalPath: cityHubPath("south-dakota", "sioux-falls"),
  h1: "Sioux Falls home loans with HomeLoanAgents",
  eyebrow: "Sioux Falls, South Dakota city guide",
  indexLabel: "Sioux Falls home loans",
  indexSummary:
    "CJ Schwan's Foundation Park plant, Minnehaha County loan limits, South Dakota Housing program links, and closing customs for Sioux Falls buyers and homeowners.",
  intro:
    "Maybe you are moving to Sioux Falls for a new job, buying a first home near the falls, or thinking about a refinance after years in the same house. This guide covers what is happening in northwest Sioux Falls, how Minnehaha County loan limits work, and what to confirm before you start.",
  lead: [
    text(
      "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. United Fidelity Funding Corp. holds a Mortgage Lender License issued by the South Dakota Division of Banking. Loan officer: Mark Ramirez, NMLS #1192984. If you are buying a home in the Sioux Falls area or refinancing one, you can call ",
    ),
    phone,
    text(" anytime, send a text or email, or start on our "),
    internal(APPLY_URL, "Get started"),
    text(` page. ${CALLBACK_MICROCOPY}`),
  ],
  hero: {
    base: "/images/cities/siouxfalls-hero",
    focal: { x: 50, y: 60 },
    credit:
      "Falls Park and downtown Sioux Falls in March 2023. Photo by Maxpower2727, CC BY-SA 4.0, via Wikimedia Commons. Cropped and resized.",
    source: {
      kind: "wikimedia",
      url: "https://commons.wikimedia.org/wiki/File:Sioux_Falls_Skyline_and_Falls_Park_03-20-23.jpg",
      author: "Maxpower2727",
      license: "CC BY-SA 4.0",
    },
    alt: "Snow and ice on the pink quartzite falls of the Big Sioux River in Falls Park, with downtown buildings and construction cranes behind under a clear blue sky",
  },
  highlights: [
    {
      icon: "shield",
      title: "South Dakota mortgage lender license",
      text: "United Fidelity Funding Corp. holds a Mortgage Lender License issued by the South Dakota Division of Banking.",
    },
    {
      icon: "calendar",
      title: "CJ Schwan's in Sioux Falls",
      text: "The Chamber says a nearly 400,000-square-foot plant is moving toward a 2027 opening in Foundation Park.",
    },
    {
      icon: "map",
      title: "Minnehaha County loan limits",
      text: "Limits follow the property county. See the FHFA figures below.",
    },
    {
      icon: "key",
      title: "Purchase and refinance",
      text: "We help Sioux Falls-area borrowers buy a home or refinance one.",
    },
  ],
  license: hubLicenseCard("SD"),
  faqTitle: "Sioux Falls FAQs",
  sections: [
    workingWithSection("South Dakota", "south-dakota"),
    {
      id: "foundation-park",
      heading: "CJ Schwan's and Foundation Park: what is happening",
      icon: "calendar",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The Greater Sioux Falls Chamber of Commerce reported on Nov. 11, 2026 that CJ Schwan's is moving toward the opening of a nearly 400,000-square-foot production facility in Foundation Park in northwest Sioux Falls in 2027, according to the Chamber's ",
            ),
            external(CHAMBER_SCHWAN, "article"),
            text(
              ". The Chamber says that once operational the facility is expected to employ approximately 650 people in positions spanning production, engineering, maintenance, automation and other skilled manufacturing roles.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The Chamber says the plant will produce egg rolls and dumplings, that construction should be largely completed by year's end, and that commissioning and testing will follow. Every job figure and date here is the Chamber's report of the company's plans, and plans can change. We are not forecasting them.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "What can that mean for a home loan? A project like this can bring new residents to the Sioux Falls area, and steady work nearby may lead some people who already live here to think about a first purchase, a move-up, or a refinance. It does not tell you what any home will cost, what a lender will offer you, or how long a loan will take. We do not predict home prices, interest rates, or availability, and this page is not an endorsement of any employer.",
            ),
          ],
        },
      ],
      highlight: {
        label: "Relocating for work?",
        text: "Buyers moving to the Sioux Falls area often start with the basics: documents for a new job or a move between states, the property county that sets the loan limit, and which title company will handle the closing. A licensed loan officer can walk through these with you. We do not promise an approval or a closing date.",
      },
    },
    {
      id: "neighborhoods",
      heading: "Sioux Falls, nearby counties, and what to confirm",
      icon: "map",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "Sioux Falls is in Minnehaha County. FHFA's county list places Minnehaha, Lincoln, McCook, and Turner counties in South Dakota in one metro area with the same conforming limits, so confirm the property county before you rely on a loan limit or a quote. A listing with a Sioux Falls mailing address can fall in a different city or in unincorporated county land, which can change which services, taxes, and rules apply.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "Many Sioux Falls-area communities have homeowners associations. Dues and rules, and for condominiums and some townhomes the association's financial and insurance documents, can affect your monthly cost and which loans are available, so ask for the HOA documents early.",
            ),
          ],
        },
      ],
    },
    {
      id: "market",
      heading: "Sioux Falls area housing snapshot",
      icon: "coins",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "The REALTOR\u00ae Association of the Sioux Empire reported 430 new listings and inventory of 1,661 in November 2026, with days on market of 98 (",
            ),
            external(RASE_MARKET, "REALTOR\u00ae Association of the Sioux Empire, November 2026 housing market statistics"),
            text(
              ", report dated Dec. 4, 2026). That is one source's snapshot of one month, and the numbers change. We do not predict prices, and this page cannot tell you whether it is a good time to buy or refinance. Your agent can show you current listings, and a loan officer can walk through what a payment might look like on a specific home.",
            ),
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "Minnehaha County loan limits",
      icon: "map",
      blocks: countyLimitBlocks(
        "Sioux Falls is in Minnehaha County. FHFA sets conforming loan limits by county for loans that Fannie Mae and Freddie Mac acquire in a given calendar year. FHFA's county lists show these limits for Minnehaha County:",
      ),
    },
    {
      id: "buying",
      heading: "Buying a home in the Sioux Falls area",
      icon: "key",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A Sioux Falls purchase usually moves through the same steps as elsewhere in South Dakota: a purchase contract, a title company handling the closing, a loan application and underwriting, an appraisal, and closing. Our ",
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
            text("The South Dakota Housing Development Authority (South Dakota Housing) offers a "),
            external(SD_FIRST_TIME, "First-Time Homebuyer Program"),
            text(" and "),
            external(SD_DPA, "downpayment assistance"),
            text(
              " through participating lenders. HomeLoanAgents does not claim on this page to be a South Dakota Housing participating lender. See the ",
            ),
            internal("/mortgage/south-dakota#programs", "South Dakota programs section"),
            text(" and South Dakota Housing's "),
            external(SD_FIND_LENDER, "find a lender page"),
            text(", and check each program's rules yourself."),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "The City of Sioux Falls Housing division, part of Planning and Development Services, lists income-based housing programs on its ",
            ),
            external(SIOUX_FALLS_HOUSING, "Housing Programs page"),
            text(
              ". Eligibility is set by the City and requires income verification. Rules change, so confirm them with the City. We are not connected to those programs.",
            ),
          ],
        },
        {
          kind: "p",
          parts: [
            text(
              "If you are moving to Sioux Falls from another state, you can start from anywhere. Call or use Get started, and a licensed loan officer can walk through what a purchase usually needs.",
            ),
          ],
        },
      ],
    },
    refinanceSection("Sioux Falls"),
    costSection(),
    howSection("Sioux Falls"),
    {
      id: "closing",
      heading: "Closing and recording in Minnehaha County",
      icon: "stamp",
      blocks: [
        {
          kind: "p",
          parts: [
            text(
              "A title company commonly handles a South Dakota purchase, including title insurance and recording. After closing, the deed and mortgage are recorded with the register of deeds in the county where the property is located. South Dakota imposes a real estate transfer fee, paid by the grantor, under ",
            ),
            external(SD_43_4_21, "South Dakota Codified Law 43-4-21"),
            text(
              ", and this page does not quote a fee. Who pays which charge is set by the purchase contract and local custom; see the ",
            ),
            internal("/mortgage/south-dakota#closing", "South Dakota state guide"),
            text(
              ". Your title company or the county register of deeds can confirm what applies to a specific property, and your Closing Disclosure lists the charges for your loan.",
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
              "The facts above about CJ Schwan's, Sioux Falls housing activity, and loan limits come from these sources, read on Dec. 13, 2026. They can change, and they are not a promise or a prediction by HomeLoanAgents.",
            ),
          ],
        },
        {
          kind: "ul",
          items: [
            [
              external(
                CHAMBER_SCHWAN,
                "Greater Sioux Falls Chamber of Commerce, Sioux Falls facility takes shape as CJ Schwan's builds for the future",
              ),
            ],
            [external(RASE_MARKET, "REALTOR Association of the Sioux Empire, market data and news")],
            [external(SD_FIRST_TIME, "South Dakota Housing, First-Time Homebuyer Program")],
            [external(SD_DPA, "South Dakota Housing, downpayment assistance")],
            [external(SD_FIND_LENDER, "South Dakota Housing, find a lender")],
            [external(SIOUX_FALLS_HOUSING, "City of Sioux Falls, Housing Programs")],
            [external(SD_43_4_21, "South Dakota Codified Law 43-4-21")],
            [external(FHFA_COUNTY, "FHFA county loan limit lists")],
          ],
        },
      ],
    },
    talkSection("Sioux Falls"),
  ],
  faqs: [
    {
      q: "Is HomeLoanAgents licensed to originate mortgages in Sioux Falls?",
      a: [
        text(
          "Yes, in South Dakota. United Fidelity Funding Corp. holds a South Dakota Mortgage Lender License, No. 34381.ML, issued by the South Dakota Division of Banking, NMLS #34381. Mark Ramirez, NMLS #1192984, is the loan officer. The full license block is on our Licensing and disclosures page. Confirm records on NMLS Consumer Access.",
        ),
      ],
    },
    {
      q: "What is the conforming loan limit in Sioux Falls?",
      a: [
        text(
          "Sioux Falls is in Minnehaha County. FHFA's county lists show a one-unit limit of $832,750 for 2026 and $855,400 for 2027, with higher limits for two to four units, and Lincoln County shows the same figures. Limits follow the property county and change by year, and a loan limit is not a promise that a loan is available to you.",
        ),
      ],
    },
    {
      q: "Does the CJ Schwan's plant change what I can borrow?",
      a: [
        text(
          "No. What you can borrow and the terms you are offered depend on your income, assets, credit, the property, and underwriting. News about an employer or a construction project does not change your file, and we do not promise an approval.",
        ),
      ],
    },
    {
      q: "I am relocating to Sioux Falls for a job. Can I start before I arrive?",
      a: [
        text(
          "You can call or use the Get started page from anywhere. A licensed loan officer can walk through what a purchase usually needs, such as income documents for a new role. Timing and approval are not promised.",
        ),
      ],
    },
    { q: "What does HomeLoanAgents charge?", a: feeFaq() },
    {
      q: "Can I call with questions about a Sioux Falls property?",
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

const cityHubs: CityHub[] = [phoenix, tucson, boise, spokane, siouxFalls];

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
