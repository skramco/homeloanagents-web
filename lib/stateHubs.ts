export type StateHubStatus = "licensed" | "ta" | "not_accepting";

export type RichPart =
  | { kind: "text"; text: string }
  | { kind: "internal"; href: string; label: string }
  | { kind: "external"; href: string; label: string }
  | { kind: "phone" };

export type RichBlock =
  | { kind: "p"; parts: RichPart[] }
  | { kind: "ul"; items: RichPart[][] }
  | { kind: "notice"; text: string };

export type HubSection = {
  heading: string;
  blocks: RichBlock[];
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
};

const NMLS_COMPANY = "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/34381";
const NMLS_INDIVIDUAL = "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/1192984";
const FHFA_2026 =
  "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026";
const FHFA_2027 =
  "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027";
const FHFA_COUNTY = "https://www.fhfa.gov/data/conforming-loan-limit";
const FHFA_CLL = "https://www.fhfa.gov/CLL";
const HUD_LOOKUP = "https://entp.hud.gov/idapp/html/hicostlook.cfm";

function text(value: string): RichPart {
  return { kind: "text", text: value };
}

function external(href: string, label = href): RichPart {
  return { kind: "external", href, label };
}

function internal(href: string, label: string): RichPart {
  return { kind: "internal", href, label };
}

const phone: RichPart = { kind: "phone" };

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
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the California mortgage loan originator. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal("/get-started", "Get started"),
      text(
        " page. We do not promise a live conversation on that call, and we do not promise a callback.",
      ),
    ],
    faqTitle: "California FAQs",
    sections: [
      {
        heading: "Who you are working with",
        blocks: [
          { kind: "p", parts: [text("United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.")] },
          {
            kind: "p",
            parts: [text("Loans made or arranged pursuant to a California Financing Law license.")],
          },
          {
            kind: "p",
            parts: [
              text(
                "Loan officer: Mark Ramirez, NMLS #1192984, CA Mortgage Loan Originator License (DFPI) No. CA-DBO1192984.",
              ),
            ],
          },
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
        heading: "How a California loan works with us",
        blocks: [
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
        heading: "First-time buyers in California",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "California has official first-time buyer programs that may be offered through lenders the state has authorized. Many programs treat you as a first-time buyer if you have not owned and occupied a primary residence in the last three years. Confirm that definition on the official program page, because exceptions can apply. Eligibility is set by the program, the loan type, and underwriting, not by this page.",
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
        heading: "California housing finance programs",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The California Housing Finance Agency (CalHFA) offers first-mortgage and down payment assistance programs through lenders it has authorized. HomeLoanAgents does not claim on this page to be a CalHFA-authorized lender. Check CalHFA's official site for current rules, education requirements, and participating lenders. Program names to review (terms are set by CalHFA and can change):",
              ),
            ],
          },
          {
            kind: "ul",
            items: [
              [
                external(
                  "https://www.calhfa.ca.gov/homebuyer/programs/index.htm",
                  "CalHFA homebuyer loan programs (program index)",
                ),
              ],
              [
                external(
                  "https://www.calhfa.ca.gov/homebuyer/programs/myhome.htm",
                  "MyHome Assistance Program",
                ),
              ],
              [external("https://www.calhfa.ca.gov/dream/", "California Dream For All")],
            ],
          },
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
        heading: "FHA and conforming loan limits in California",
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
        heading: "Closing costs and customs in California",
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
          {
            kind: "p",
            parts: [
              text(
                "Other common items include title insurance, recording charges, prepaid taxes and insurance, and any homeowners association or transfer charges. Those items appear on your Closing Disclosure. This page is general information, not a Closing Disclosure or a quote.",
              ),
            ],
          },
        ],
      },
      {
        heading: "Talk with HomeLoanAgents",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a California purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal("/get-started", "Get started"),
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
    lead: [
      text(
        "HomeLoanAgents is the name United Fidelity Funding Corp. uses for this site. The company NMLS ID is 34381. Mark Ramirez, NMLS #1192984, is the loan officer for Texas. Texas does not issue a separate mortgage loan originator license number; the NMLS ID is the identifier. If you are buying a home, refinancing, or looking at first-time buyer programs, you can call ",
      ),
      phone,
      text(" anytime, send a text or email, or start on our "),
      internal("/get-started", "Get started"),
      text(
        " page. We do not promise a live conversation on that call, and we do not promise a callback.",
      ),
    ],
    faqTitle: "Texas FAQs",
    sections: [
      {
        heading: "Who you are working with",
        blocks: [
          { kind: "p", parts: [text("United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.")] },
          {
            kind: "p",
            parts: [
              text(
                "Texas: United Fidelity Funding Corp., NMLS #34381, Mortgage Banker Registration with the Texas Department of Savings and Mortgage Lending. Website: homeloanagents.com.",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "Loan officer: Mark Ramirez, NMLS #1192984 (Texas issues no separate MLO license number; the NMLS ID is the identifier).",
              ),
            ],
          },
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
        heading: "How a Texas loan works with us",
        blocks: [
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
        heading: "First-time buyers in Texas",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "Texas has official first-time buyer programs that may be offered through participating lenders. Many programs treat you as a first-time buyer if you have not owned and occupied a primary residence in the last three years. Some make exceptions for veterans who meet the program rules, and for homes in targeted areas. Confirm the definition on the official program page. Eligibility is set by the program, the loan type, and underwriting, not by this page. For a general purchase overview, see our ",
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
        heading: "Texas housing finance programs",
        blocks: [
          {
            kind: "p",
            parts: [
              text(
                "The Texas Department of Housing and Community Affairs (TDHCA) offers statewide programs through The Texas Homebuyers Program. Names to review on the official site (terms are set by TDHCA and can change):",
              ),
            ],
          },
          {
            kind: "ul",
            items: [[text("My First Texas Home")], [text("My Choice Texas Home")]],
          },
          {
            kind: "p",
            parts: [
              external("https://welcomehome.tdhca.texas.gov/programs", "Official TDHCA program page"),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "The Texas State Affordable Housing Corporation (TSAHC), a nonprofit created by the Texas Legislature, also offers loans and down payment assistance. Names to review on TSAHC's official site:",
              ),
            ],
          },
          {
            kind: "ul",
            items: [
              [text("Home Sweet Texas Home Loan Program")],
              [text("Homes for Texas Heroes Program")],
              [
                text(
                  "Mortgage Credit Certificates, when available, for first-time buyers who meet program rules",
                ),
              ],
            ],
          },
          {
            kind: "p",
            parts: [
              external(
                "https://www.tsahc.org/homebuyers-renters/loans-and-down-payment-assistance/",
                "Official TSAHC page",
              ),
            ],
          },
          {
            kind: "p",
            parts: [
              text(
                "HomeLoanAgents does not claim on this page to be a participating lender for these programs. Check the official sites for current rules and participating lenders.",
              ),
            ],
          },
        ],
      },
      {
        heading: "FHA and conforming loan limits in Texas",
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
        heading: "Closing costs and customs in Texas",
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
                "Other common items include title endorsements, survey charges when needed, recording charges, prepaid items, and any homeowners association transfer charges. Who pays which item is set by the contract and local custom. This page is general information, not a Closing Disclosure or a quote.",
              ),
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
        heading: "Talk with HomeLoanAgents",
        blocks: [
          {
            kind: "p",
            parts: [
              text("If you want to discuss a Texas purchase or refinance, call "),
              phone,
              text(" anytime, or send a text or email. You can also start on our "),
              internal("/get-started", "Get started"),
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
