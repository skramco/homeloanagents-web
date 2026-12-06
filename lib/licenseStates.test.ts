import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { AI_DISCLOSURE, HLA_CONSUMER_PHONE_TEL } from "./constants";
import { licensingPageHeader, stateLicenseBlocks, TEXAS_SML_NOTICE } from "./licenseStates";

const IDS = [
  "alabama",
  "arizona",
  "california",
  "colorado",
  "florida",
  "idaho",
  "illinois",
  "indiana",
  "kentucky",
  "massachusetts",
  "missouri",
  "nevada",
  "new-jersey",
  "new-mexico",
  "oregon",
  "south-dakota",
  "texas",
  "virginia",
  "washington",
  "wisconsin",
] as const;

const TA = ["AL", "CO", "KY", "MA", "MO", "NJ", "NM"] as const;
const SHORT_LO = "Loan officer: Mark Ramirez, NMLS #1192984.";
const OFFICE = "1300 NW Briarcliff Pkwy, Ste 275, Kansas City, MO 64150";
const POWERED = "powered by United Fidelity Funding Corp., NMLS #34381";

const EXPECTED_LINES: Record<(typeof IDS)[number], string> = {
  alabama:
    "Alabama: United Fidelity Funding Corp., Consumer Credit License No. 23184, issued by the Alabama State Banking Department. NMLS #34381.",
  arizona: `Arizona: United Fidelity Funding Corp., ${POWERED}, Arizona Mortgage Banker License No. BK-2015110, issued by the Arizona Department of Insurance and Financial Institutions. NMLS #34381.`,
  california:
    "California: United Fidelity Funding Corp., licensed by the Department of Financial Protection and Innovation (DFPI), California Financing Law License No. 603J733. Loans made or arranged pursuant to a California Financing Law license.",
  colorado:
    "Colorado: United Fidelity Funding Corp., Mortgage Company Registration, NMLS #34381. Regulated by the Division of Real Estate.",
  florida:
    "Florida: United Fidelity Funding Corp., Mortgage Lender License No. MLD506, issued by the Florida Office of Financial Regulation. NMLS #34381.",
  idaho:
    "Idaho: United Fidelity Funding Corp., Mortgage Broker/Lender License No. MBL-2080034381, issued by the Idaho Department of Finance. NMLS #34381.",
  illinois:
    "Illinois: United Fidelity Funding Corp., Illinois Residential Mortgage License No. MB.6760568, issued by the Illinois Department of Financial and Professional Regulation. NMLS #34381. For licensing information, go to: www.nmlsconsumeraccess.org.",
  indiana:
    "Indiana: United Fidelity Funding Corp., Mortgage Lending License No. 11139 (NMLS regulator: Indiana-DFI), issued by the Indiana Department of Financial Institutions. NMLS #34381.",
  kentucky:
    "Kentucky: United Fidelity Funding Corp., Mortgage Company License No. MC23287, issued by the Kentucky Department of Financial Institutions. NMLS #34381.",
  massachusetts: `Massachusetts: United Fidelity Funding Corp., ${POWERED}, Massachusetts Mortgage Lender License No. ML34381, issued by the Massachusetts Division of Banks. NMLS #34381.`,
  missouri:
    "Missouri: United Fidelity Funding Corp., Mortgage Company License No. 34381, issued by the Missouri Division of Finance. NMLS #34381.",
  nevada: `Nevada: United Fidelity Funding Corp., Nevada Mortgage Company License No. NMC-1197589, issued by the Nevada Division of Mortgage Lending. NMLS #34381. ${OFFICE} · (417) 524-3687.`,
  "new-jersey": `New Jersey: United Fidelity Funding Corp., Residential Mortgage Lender License, NMLS #34381. ${OFFICE} · (417) 524-3687. Licensed by the N.J. Department of Banking and Insurance.`,
  "new-mexico":
    "New Mexico: United Fidelity Funding Corp., Mortgage Loan Company License, NMLS #34381, issued by the New Mexico Regulation and Licensing Department, Financial Institutions Division.",
  oregon:
    "Oregon: United Fidelity Funding Corp., Oregon Mortgage Lending License No. 34381, issued by the Oregon Division of Financial Regulation. NMLS #34381.",
  "south-dakota":
    "South Dakota: United Fidelity Funding Corp., Mortgage Lender License No. 34381.ML, issued by the South Dakota Division of Banking. NMLS #34381.",
  texas:
    "Texas: United Fidelity Funding Corp., NMLS #34381, Mortgage Banker Registration with the Texas Department of Savings and Mortgage Lending. Website: homeloanagents.com.",
  virginia:
    "Virginia: United Fidelity Funding Corp., NMLS ID # 34381 (www.nmlsconsumeraccess.org), Virginia Lender License No. MC-7052, licensed by the Virginia State Corporation Commission.",
  washington: `Washington: United Fidelity Funding Corp. d/b/a UFF West Funding Corp., ${POWERED}, Consumer Loan Company License No. CL-34381, issued by the Washington Department of Financial Institutions. NMLS #34381`,
  wisconsin:
    "Wisconsin: United Fidelity Funding Corp., Mortgage Banker License No. 34381BA, issued by the Wisconsin Department of Financial Institutions. NMLS #34381.",
};

const EXPECTED_LO: Record<(typeof IDS)[number], string> = {
  alabama: SHORT_LO,
  arizona: "Loan officer: Mark Ramirez, NMLS #1192984, AZ Loan Originator License No. LO-1034683.",
  california:
    "Loan officer: Mark Ramirez, NMLS #1192984, CA Mortgage Loan Originator License (DFPI) No. CA-DBO1192984.",
  colorado: SHORT_LO,
  florida: "Loan officer: Mark Ramirez, NMLS #1192984, FL Mortgage Loan Originator License No. LO105507.",
  idaho: "Loan officer: Mark Ramirez, NMLS #1192984, ID Mortgage Loan Originator License No. MLO-2081192984.",
  illinois: "Loan officer: Mark Ramirez, NMLS #1192984, IL Mortgage Loan Originator License No. 031.0096925.",
  indiana:
    "Loan officer: Mark Ramirez, NMLS #1192984, IN Mortgage Loan Originator License (Indiana-DFI) No. 71837.",
  kentucky: SHORT_LO,
  massachusetts: SHORT_LO,
  missouri: SHORT_LO,
  nevada: "Loan officer: Mark Ramirez, NMLS #1192984, NV Mortgage Loan Originator License No. NMLO-101021.",
  "new-jersey": SHORT_LO,
  "new-mexico": SHORT_LO,
  oregon:
    "Loan officer: Mark Ramirez, NMLS #1192984 (Oregon issues no separate MLO license number; the NMLS ID is the identifier).",
  "south-dakota": "Loan officer: Mark Ramirez, NMLS #1192984, SD Mortgage Loan Originator License No. 1192984.MLO.",
  texas:
    "Loan officer: Mark Ramirez, NMLS #1192984 (Texas issues no separate MLO license number; the NMLS ID is the identifier).",
  virginia:
    "Loan officer: Mark Ramirez, NMLS #1192984, VA Mortgage Loan Originator License No. MLO-81360VA.",
  washington: "Loan officer: Mark Ramirez, NMLS #1192984, WA Mortgage Loan Originator License No. MLO-1192984.",
  wisconsin: "Loan officer: Mark Ramirez, NMLS #1192984, WI Mortgage Loan Originator License No. 1192984.",
};

describe("license states", () => {
  it("keeps the company header and Texas SML notice", () => {
    assert.equal(licensingPageHeader.company, "United Fidelity Funding Corp. d/b/a HomeLoanAgents");
    assert.equal(licensingPageHeader.address, OFFICE);
    assert.equal(licensingPageHeader.loName, "Mark Ramirez");
    assert.equal(licensingPageHeader.loNmls, "1192984");
    assert.equal(licensingPageHeader.footerPhrase, "For licensing information, go to: www.nmlsconsumeraccess.org.");
    assert.match(licensingPageHeader.originatorNote, /licensed or authorized/);
    assert.equal(
      TEXAS_SML_NOTICE,
      "TEXAS RESIDENTS: CONSUMERS WISHING TO FILE A COMPLAINT AGAINST A MORTGAGE BANKER OR RESIDENTIAL MORTGAGE LOAN ORIGINATOR LICENSED IN TEXAS SHOULD SEND A COMPLETED COMPLAINT FORM TO THE DEPARTMENT OF SAVINGS AND MORTGAGE LENDING (SML): 2601 N. LAMAR BLVD., SUITE 201, AUSTIN, TEXAS 78705; TEL: 1-877-276-5550. INFORMATION AND FORMS ARE AVAILABLE ON SML'S WEBSITE: SML.TEXAS.GOV.",
    );
    assert.match(TEXAS_SML_NOTICE, /SML\.TEXAS\.GOV/);
  });

  it("lists all 20 states with approved license and loan-officer lines", () => {
    const blocks = stateLicenseBlocks();
    assert.equal(blocks.length, 20);
    assert.deepEqual(
      blocks.map((block) => block.id),
      [...IDS],
    );
    for (const block of blocks) {
      const id = block.id as (typeof IDS)[number];
      assert.deepEqual(block.licenseLines, [EXPECTED_LINES[id]]);
      assert.equal(block.loanOfficerLine, EXPECTED_LO[id]);
      assert.match(block.loanOfficerLine, /NMLS #1192984/);
    }
    const joined = blocks.map((block) => block.licenseLines.join(" ")).join("\n");
    assert.match(joined, /NMLS #34381/);
    const california = blocks.find((block) => block.id === "california");
    assert.match(california?.licenseLines[0] ?? "", /603J733/);
    assert.match(california?.licenseLines[0] ?? "", /California Financing Law license/);
    const texas = blocks.find((block) => block.id === "texas");
    assert.deepEqual(texas?.publicVerbatim, [TEXAS_SML_NOTICE]);
    assert.equal(blocks.find((block) => block.id === "washington")?.washingtonNmlsLink, true);
    for (const code of TA) {
      const block = blocks.find((item) => item.stateCode === code);
      assert.equal(block?.loanOfficerLine, SHORT_LO);
    }
  });

  it("keeps the licensing page rendering approved strings without new status language", () => {
    const pageRaw = readFileSync(new URL("../app/licensing/page.tsx", import.meta.url), "utf8");
    const page = pageRaw.replace(/\s+/g, " ");
    const data = readFileSync(new URL("./licenseStates.ts", import.meta.url), "utf8");
    for (const token of [
      "licenseLines",
      "loanOfficerLine",
      "publicVerbatim",
      "washingtonNmlsLink",
      "withUffPhoneLinks",
      "AI_DISCLOSURE",
      "Information on this site is for general education about our model. It does not constitute a commitment to",
      "id={state.id}",
      "href={`#${state.id}`}",
      'title: "Licensing & disclosures"',
      "export const metadata",
      "Licensing & disclosures",
      "State licenses",
      "AI-assisted workflow disclosure",
      "Educational content",
      "View NMLS record",
      "NMLS Consumer Access",
      "California home loans guide",
      "Texas home loans guide",
      "NMLS #34381",
      "Principal office:",
      "Loan officer: {header.loName}, MLO, NMLS #{header.loNmls}",
      "HomeLoanAgents uses AI agents for portions of the loan workflow, supervised by people. Licensed staff remain responsible for supervised lending activities.",
      "Get in touch",
      "Call {HLA_CONSUMER_PHONE} or start an application online.",
      "HLA_CONSUMER_PHONE_TEL",
    ]) {
      assert.equal(page.includes(token), true, token);
    }
    assert.equal(page.includes("description:"), false);
    assert.equal(page.includes("alternates"), false);
    assert.equal(page.includes("robots"), false);
    assert.equal(data.includes("603J733"), true);
    assert.equal(data.includes('id: "texas"'), true);
    assert.equal(AI_DISCLOSURE, "You'll be working with AI agents, supervised by people.");
    assert.equal(HLA_CONSUMER_PHONE_TEL, "tel:+14175243687");
    const banned = ["\u2014", "Plain English", "in plain language", "temporary authority", "not yet accepting"];
    for (const phrase of banned) {
      assert.equal(page.includes(phrase), false, phrase);
    }
  });
});
