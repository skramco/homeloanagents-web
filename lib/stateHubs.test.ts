import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { existsSync } from "node:fs";
import { TEXAS_SML_NOTICE } from "./licenseStates";
import { indexStatusTag } from "../components/StateHubArticle";
import {
  filterLiveStateHubs,
  getLiveStateHubs,
  getStateHub,
  hubLicenseCard,
  liveStateSlugs,
  MORTGAGE_INDEX_PATH,
  type RichBlock,
  type RichPart,
  type StateHub,
} from "./stateHubs";

describe("state hubs", () => {
  it("returns only live hubs", () => {
    const hubs = filterLiveStateHubs([
      { slug: "california", live: true },
      { slug: "texas", live: true },
      { slug: "florida", live: false },
    ]);
    assert.deepEqual(
      hubs.map((hub) => hub.slug),
      ["california", "texas"],
    );
    assert.equal(
      getLiveStateHubs().every((hub) => hub.live),
      true,
    );
  });

  it("includes Alabama, Arizona, California, Colorado, Florida, Idaho, Illinois, Indiana, Kentucky, Massachusetts, Missouri, Nevada, New Jersey, New Mexico, Oregon, South Dakota, Texas, Virginia, Washington, and Wisconsin as live licensed hubs", () => {
    const slugs = liveStateSlugs();
    assert.deepEqual(slugs, [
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
    ]);
    for (const slug of slugs) {
      const hub = getStateHub(slug);
      assert.equal(hub?.status, "licensed");
      assert.equal(hub?.live, true);
    }
  });

  it("excludes a not-live slug", () => {
    assert.equal(getStateHub("georgia"), undefined);
    assert.equal(liveStateSlugs().includes("georgia"), false);
  });

  it("labels every live external link", () => {
    const parts: RichPart[] = [];
    const collect = (value: RichPart) => {
      parts.push(value);
    };
    for (const hub of getLiveStateHubs()) {
      hub.lead.forEach(collect);
      for (const section of hub.sections) {
        for (const block of section.blocks) {
          if (block.kind === "p") block.parts.forEach(collect);
          if (block.kind === "ul") block.items.forEach((item) => item.forEach(collect));
        }
      }
      hub.closingCosts?.items.forEach((item) => item.text.forEach(collect));
      hub.faqs.forEach((faq) => faq.a.forEach(collect));
    }
    const externals = parts.filter((part) => part.kind === "external");
    assert.ok(externals.length > 0);
    for (const part of externals) {
      if (part.kind !== "external") continue;
      assert.equal(part.label.startsWith("http"), false, part.href);
      assert.equal(part.label.includes("https://"), false, part.href);
    }
  });

  it("uses production canonical paths", () => {
    assert.equal(MORTGAGE_INDEX_PATH, "/mortgage");
    for (const hub of getLiveStateHubs()) {
      assert.equal(hub.canonicalPath, `/mortgage/${hub.slug}`);
      assert.equal(hub.canonicalPath.includes("netlify.app"), false);
      assert.equal(hub.canonicalPath.startsWith("http"), false);
    }
  });

  it("keeps California and Texas metadata", () => {
    const california = getStateHub("california");
    const texas = getStateHub("texas");
    assert.equal(california?.title, "California home loans");
    assert.equal(
      california?.description,
      "Licensed California mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(california?.canonicalPath, "/mortgage/california");
    assert.equal(california?.h1, "California home loans with HomeLoanAgents");
    assert.equal(texas?.title, "Texas home loans");
    assert.equal(
      texas?.description,
      "Texas mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(texas?.canonicalPath, "/mortgage/texas");
    assert.equal(texas?.h1, "Texas home loans with HomeLoanAgents");
  });

  it("matches the signed-off California intro and CalHFA summaries", () => {
    const california = getStateHub("california");
    assert.equal(
      california?.intro,
      "Maybe it is a bungalow with a lemon tree out back, a condo close to the coast, or a little more room inland. Wherever your California home is, this guide walks you through the state programs, county loan limits, and escrow customs that shape a purchase here.",
    );
    const summaries = california?.programs?.map((program) => program.summary);
    assert.deepEqual(summaries, [
      "The official index of CalHFA first-mortgage programs and their rules.",
      "A CalHFA down payment assistance program. Terms and eligibility are set by CalHFA.",
      "A CalHFA down payment assistance program for first-time buyers who meet its rules.",
    ]);
  });

  it("keeps the Texas SML notice and does not use a recovery fund notice", () => {
    const texas = getStateHub("texas");
    const notices = texas?.sections.flatMap((section) =>
      section.blocks.filter((block) => block.kind === "notice").map((block) => block.text),
    );
    assert.deepEqual(notices, [TEXAS_SML_NOTICE]);
    const source = JSON.stringify(getLiveStateHubs());
    assert.equal(source.includes("RECOVERY FUND"), false);
  });

  it("exercises the shared block kinds and public image files", () => {
    const kinds = new Set<RichBlock["kind"]>();
    for (const hub of getLiveStateHubs()) {
      assert.ok(hub.hero);
      assert.equal(existsSync(`public/images/states/${hub.slug}-og.jpg`), true);
      assert.equal(existsSync(`public${hub.hero.base}-wide-1280.avif`), true);
      assert.equal(existsSync(`public${hub.hero.base}-tall-800.webp`), true);
      assert.equal(existsSync(`public${hub.hero.base}-card-720.avif`), true);
      for (const section of hub.sections) {
        assert.ok(section.id);
        for (const block of section.blocks) kinds.add(block.kind);
      }
      const license = hub.license?.map((row) => row.value).join(" ");
      assert.match(license ?? "", /NMLS #34381/);
      assert.match(license ?? "", /NMLS #1192984/);
    }
    for (const kind of ["programs", "costCards", "lookups", "steps", "notice", "p"] as const) {
      assert.equal(kinds.has(kind), true, kind);
    }
    const california = getStateHub("california")?.license?.map((row) => row.value).join(" ");
    assert.match(california ?? "", /603J733/);
    assert.match(california ?? "", /Loans made or arranged pursuant to a California Financing Law license/);
    const texas = getStateHub("texas")?.license?.map((row) => row.value).join(" ");
    assert.match(texas ?? "", /Mortgage Banker Registration/);
    assert.match(texas ?? "", /Website: homeloanagents.com/);
  });

  it("avoids banned phrases in hub copy", () => {
    const source = JSON.stringify(getLiveStateHubs());
    assert.equal(source.includes("\u2014"), false);
    assert.equal(source.includes("\u2013"), false);
    assert.equal(/Plain English/i.test(source), false);
    assert.equal(/in plain language/i.test(source), false);
  });

  it("builds license cards and keeps short loan-officer lines on hub cards", () => {
    for (const code of ["AL", "CO", "KY", "NJ", "NM", "MA", "MO", "VA", "ID", "SD"] as const) {
      const card = hubLicenseCard(code);
      const officer = card.find((row) => row.label === "Loan officer");
      assert.equal(officer?.value, "Mark Ramirez, NMLS #1192984.");
    }
    const colorado = hubLicenseCard("CO");
    assert.equal(colorado.some((row) => row.value === "(417) 524-3687"), true);
    const washington = hubLicenseCard("WA").map((row) => row.value).join(" ");
    assert.match(washington, /d\/b\/a UFF West Funding Corp/);
    assert.match(washington, /Mark Ramirez \(MLO-1192984\), NMLS #1192984/);
    assert.equal(hubLicenseCard("CA").length, 3);
  });

  it("matches Florida and Arizona metadata, intros, and program summaries", () => {
    const florida = getStateHub("florida");
    const arizona = getStateHub("arizona");
    assert.equal(florida?.title, "Florida home loans");
    assert.equal(
      florida?.description,
      "Licensed Florida mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(florida?.canonicalPath, "/mortgage/florida");
    assert.equal(florida?.h1, "Florida home loans with HomeLoanAgents");
    assert.equal(
      florida?.intro,
      "Maybe it is a pastel bungalow with palms out front, a condo near the water, or a little more room inland. Wherever your Florida home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      florida?.programs?.map((program) => program.summary),
      [
        "The official Florida Housing first-mortgage program for eligible first-time buyers, offered through participating lenders.",
        "A Florida Housing down payment and closing cost assistance program used with a Florida Housing first mortgage. Terms and eligibility are set by Florida Housing.",
        "A Florida Housing down payment and closing cost assistance second mortgage. Terms and eligibility are set by Florida Housing.",
        "A Florida Housing program for eligible Florida workforce occupations, servicemembers, and veterans. Terms and eligibility are set by Florida Housing.",
      ],
    );
    assert.equal(arizona?.title, "Arizona home loans");
    assert.equal(
      arizona?.description,
      "Licensed Arizona mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(arizona?.canonicalPath, "/mortgage/arizona");
    assert.equal(arizona?.h1, "Arizona home loans with HomeLoanAgents");
    assert.equal(
      arizona?.intro,
      "Maybe it is an adobe home with a saguaro in the yard, a stucco house in a growing suburb, or a little more room at the edge of town. Wherever your Arizona home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      arizona?.programs?.map((program) => program.summary),
      [
        "An Arizona IDA down payment and closing cost assistance program, offered statewide through participating lenders. Terms and eligibility are set by the Arizona IDA.",
        "Official homebuyer program information published by the Arizona Department of Housing. Terms and availability are set by the agency and can change.",
      ],
    );
  });

  it("keeps state MLO numbers off Florida and Arizona hub cards", () => {
    for (const slug of ["florida", "arizona"] as const) {
      const license = getStateHub(slug)?.license?.map((row) => `${row.label}: ${row.value}`).join("\n");
      assert.match(license ?? "", /NMLS #34381/);
      assert.match(license ?? "", /NMLS #1192984/);
      const officer = getStateHub(slug)?.license?.find((row) => row.label === "Loan officer");
      assert.equal(officer?.value, "Mark Ramirez, NMLS #1192984.");
      assert.equal((officer?.value ?? "").includes("LO105507"), false);
      assert.equal((officer?.value ?? "").includes("LO-1034683"), false);
    }
    const florida = getStateHub("florida")?.license?.map((row) => row.value).join(" ");
    const arizona = getStateHub("arizona")?.license?.map((row) => row.value).join(" ");
    assert.match(florida ?? "", /MLD506/);
    assert.match(arizona ?? "", /BK-2015110/);
  });

  it("keeps dollar amounts and rate figures out of Florida and Arizona program and limit copy", () => {
    for (const slug of ["florida", "arizona"] as const) {
      const hub = getStateHub(slug);
      const limits = hub?.sections.find((section) => section.id === "limits");
      const copy = JSON.stringify({
        limits,
        programs: hub?.programs,
        programsNote: hub?.programsNote,
        closing: hub?.closingCosts,
      });
      assert.equal(copy.includes("$"), false, slug);
      assert.equal(copy.includes("%"), false, slug);
      assert.equal(/\bAPR\b/.test(copy), false, slug);
      assert.equal(copy.includes("832,750"), false, slug);
      assert.equal(copy.includes("Arizona Is Home"), false, slug);
    }
  });

  it("matches Washington and Nevada metadata, intros, and program summaries", () => {
    const washington = getStateHub("washington");
    const nevada = getStateHub("nevada");
    assert.equal(washington?.live, true);
    assert.equal(washington?.status, "licensed");
    assert.equal(washington?.title, "Washington home loans");
    assert.equal(
      washington?.description,
      "Licensed Washington mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(washington?.canonicalPath, "/mortgage/washington");
    assert.equal(washington?.h1, "Washington home loans with HomeLoanAgents");
    assert.equal(
      washington?.intro,
      "Maybe it is a Craftsman with evergreens out front, a condo near the water, or a little more room inland. Wherever your Washington home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      washington?.programs?.map((program) => program.summary),
      [
        "A Commission first-mortgage program available through participating lenders, with down payment assistance options. First-time buyer status is not required. Terms and eligibility are set by the Commission.",
        "A Commission first-mortgage program generally aimed at first-time buyers, with published exceptions for Target Area purchases and honorably discharged veterans. Terms and eligibility are set by the Commission.",
        "The Commission publishes down payment assistance options that are used with its first-mortgage programs. Terms, availability, and repayment rules are set by the Commission.",
        "Commission-sponsored homebuyer education is required to use Commission home loan programs. Confirm current class and certificate rules on the official page.",
      ],
    );
    assert.equal(nevada?.live, true);
    assert.equal(nevada?.status, "licensed");
    assert.equal(nevada?.title, "Nevada home loans");
    assert.equal(
      nevada?.description,
      "Licensed Nevada mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(nevada?.canonicalPath, "/mortgage/nevada");
    assert.equal(nevada?.h1, "Nevada home loans with HomeLoanAgents");
    assert.equal(
      nevada?.intro,
      "Maybe it is a desert-modern home with mountain views, a house in the valley, or a little more room at the edge of town. Wherever your Nevada home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      nevada?.programs?.map((program) => program.summary),
      [
        "A Nevada Housing Division first-mortgage program with down payment or closing cost assistance, offered statewide through participating lenders. First-time buyer status is not required. Terms and eligibility are set by the Division.",
        "A Nevada Housing Division program for eligible first-time buyers, with down payment assistance that can also be used for closing costs. Terms and eligibility are set by the Division.",
        "A Nevada Housing Division first-time buyer program. Terms, residency rules, and eligibility are set by the Division and can change.",
      ],
    );
  });

  it("builds Washington and Nevada license cards from the live helpers", () => {
    const washington = getStateHub("washington")?.license;
    const nevada = getStateHub("nevada")?.license;
    const wa = washington?.map((row) => row.value).join(" ") ?? "";
    const nv = nevada?.map((row) => row.value).join(" ") ?? "";
    assert.match(wa, /NMLS #34381/);
    assert.match(wa, /NMLS #1192984/);
    assert.match(wa, /CL-34381/);
    assert.match(wa, /UFF West Funding Corp/);
    assert.equal(
      washington?.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez (MLO-1192984), NMLS #1192984.",
    );
    assert.match(nv, /NMLS #34381/);
    assert.match(nv, /NMLS #1192984/);
    assert.match(nv, /NMC-1197589/);
    assert.match(nv, /1300 NW Briarcliff Pkwy, Ste 275, Kansas City, MO 64150/);
    assert.match(nv, /\(417\) 524-3687/);
    const officer = nevada?.find((row) => row.label === "Loan officer")?.value ?? "";
    assert.equal(officer, "Mark Ramirez, NMLS #1192984.");
    assert.equal(officer.includes("NMLO-101021"), false);
    assert.equal(nv.includes("NMLO-101021"), false);
    for (const slug of ["washington", "nevada", "illinois", "oregon"] as const) {
      assert.equal(existsSync(`public/images/states/${slug}-og.jpg`), true);
      assert.equal(existsSync(`public/images/states/${slug}-hero-wide-1280.avif`), true);
    }
  });

  it("matches Illinois and Oregon metadata, intros, program summaries, and license cards", () => {
    const illinois = getStateHub("illinois");
    const oregon = getStateHub("oregon");
    assert.equal(illinois?.title, "Illinois home loans");
    assert.equal(
      illinois?.description,
      "Licensed Illinois mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(illinois?.canonicalPath, "/mortgage/illinois");
    assert.equal(illinois?.h1, "Illinois home loans with HomeLoanAgents");
    assert.equal(
      illinois?.indexSummary,
      "Licensed in Illinois. Illinois Housing Development Authority programs, loan-limit lookups, and transfer tax and closing customs.",
    );
    assert.equal(
      illinois?.intro,
      "Maybe it is a limestone greystone on a tree-lined Chicago block, a suburban home with a little more yard, or a place downstate with room to grow. Wherever your Illinois home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      illinois?.programs?.map((program) => program.summary),
      [
        "An IHDA first-mortgage program with deferred down payment and closing cost assistance for first-time buyers, with published exceptions for eligible veterans and targeted-area purchases. Terms and eligibility are set by IHDA.",
        "IHDA down payment and closing cost assistance options that pair with an IHDA first mortgage and are open to first-time and repeat buyers. Each option uses a different repayment structure. Terms, availability, and eligibility are set by IHDA.",
        "IHDA lists pre-purchase counseling through its network of housing counseling agencies. Some IHDA programs require homeownership counseling before closing. Confirm current requirements with IHDA.",
        "IHDA publishes a way to find lenders for its mortgage programs. Check IHDA's official page for current lenders and program rules.",
      ],
    );
    const ilLicense = illinois?.license?.map((row) => `${row.label}: ${row.value}`).join("\n") ?? "";
    assert.match(ilLicense, /United Fidelity Funding Corp\. d\/b\/a HomeLoanAgents, NMLS #34381\./);
    assert.match(ilLicense, /MB\.6760568/);
    assert.match(ilLicense, /Illinois Department of Financial and Professional Regulation/);
    assert.match(ilLicense, /For licensing information, go to: www\.nmlsconsumeraccess\.org\./);
    assert.equal(
      illinois?.license?.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez, NMLS #1192984, IL Mortgage Loan Originator License No. 031.0096925.",
    );
    assert.equal(JSON.stringify(illinois).includes("temporary authority"), false);

    assert.equal(oregon?.title, "Oregon home loans");
    assert.equal(
      oregon?.description,
      "Licensed Oregon mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(oregon?.canonicalPath, "/mortgage/oregon");
    assert.equal(oregon?.h1, "Oregon home loans with HomeLoanAgents");
    assert.equal(
      oregon?.indexSummary,
      "Licensed in Oregon. Oregon Housing and Community Services programs, loan-limit lookups, and transfer tax and closing customs.",
    );
    assert.equal(
      oregon?.intro,
      "Maybe it is a cedar-shingle home with firs and a misty valley view, a house in town, or a little more room at the edge of the woods. Wherever your Oregon home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      oregon?.programs?.map((program) => program.summary),
      [
        "An OHCS Flex Lending first-mortgage program for first-time buyers, with published exceptions for veterans and targeted-area purchases, and a down payment assistance option. Terms and eligibility are set by OHCS.",
        "An OHCS Flex Lending first-mortgage program that does not require first-time buyer status, with a down payment assistance option. Terms and eligibility are set by OHCS.",
        "OHCS publishes down payment assistance that can be paired with a Flex Lending first mortgage. Terms, availability, and repayment rules are set by OHCS.",
        "OHCS partners with homeownership centers for housing counseling and homebuyer education. Some OHCS programs require education before closing. Confirm current class and certificate rules on the official page.",
      ],
    );
    const orLicense = oregon?.license?.map((row) => `${row.label}: ${row.value}`).join("\n") ?? "";
    assert.match(orLicense, /United Fidelity Funding Corp\. d\/b\/a HomeLoanAgents, NMLS #34381\./);
    assert.match(orLicense, /Oregon Mortgage Lending License No\. 34381/);
    assert.match(orLicense, /Oregon Division of Financial Regulation/);
    assert.equal(
      oregon?.license?.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez, NMLS #1192984 (Oregon issues no separate MLO license number; the NMLS ID is the identifier).",
    );
    assert.equal(JSON.stringify(oregon).includes("temporary authority"), false);
  });

  it("matches Colorado and Indiana metadata, intros, program summaries, and license cards", () => {
    const colorado = getStateHub("colorado");
    const indiana = getStateHub("indiana");
    assert.equal(colorado?.title, "Colorado home loans");
    assert.equal(
      colorado?.description,
      "Colorado mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. Regulated by the Division of Real Estate. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(colorado?.canonicalPath, "/mortgage/colorado");
    assert.equal(colorado?.h1, "Colorado home loans with HomeLoanAgents");
    assert.equal(
      colorado?.indexSummary,
      "CHFA programs, loan-limit lookups, and documentary fee and closing customs. Regulated by the Division of Real Estate.",
    );
    assert.equal(
      colorado?.intro,
      "Maybe it is a mountain-view home near the Front Range, a townhome in the city, or a little more room on the plains. Wherever your Colorado home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      colorado?.programs?.map((program) => program.summary),
      [
        "A CHFA first-mortgage program for first-time buyers, qualified veterans, and some repeat buyers purchasing in targeted areas, with a down payment assistance option. Terms, limits, and eligibility are set by CHFA.",
        "A CHFA first-mortgage program for first-generation homebuyers, with a down payment assistance option. All borrowers must be first-time buyers, and CHFA publishes the first-generation definition. Terms and eligibility are set by CHFA.",
        "CHFA publishes down payment and closing cost assistance options that are used with a CHFA first mortgage, offered as a grant or as a second mortgage depending on the option. Terms, availability, and repayment rules are set by CHFA.",
        "CHFA requires borrowers to complete CHFA homebuyer education before closing. Confirm current class and certificate rules on the official page.",
      ],
    );
    const coCard = colorado?.license ?? [];
    assert.equal(
      coCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(coCard.find((row) => row.label === "Colorado registration")?.value, "United Fidelity Funding Corp., Mortgage Company Registration, NMLS #34381. Regulated by the Division of Real Estate.");
    assert.equal(coCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(coCard.find((row) => row.label === "Phone")?.value, "(417) 524-3687");
    assert.equal(coCard.some((row) => /license/i.test(row.label)), false);
    assert.equal(coCard.some((row) => /MLO/i.test(row.value)), false);
    assert.equal(colorado?.steps?.[2]?.title, "A loan officer reviews");
    // status is the internal "licensed" flag and is never rendered. The banned-word scan covers every other field.
    const { status: coloradoStatus, ...coloradoPublic } = colorado as StateHub;
    assert.equal(coloradoStatus, "licensed");
    const coCopy = JSON.stringify(coloradoPublic);
    assert.equal(/licensed/i.test(coCopy), false);
    assert.equal(coCopy.includes("temporary authority"), false);
    assert.equal(coCopy.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(coCopy), false);
    assert.equal(
      coCopy.includes(
        "United Fidelity Funding Corp., Mortgage Company Registration, NMLS #34381. Regulated by the Division of Real Estate.",
      ),
      true,
    );
    assert.equal(coCopy.includes("This page is general information only."), true);
    for (const slug of ["arizona", "california", "florida", "illinois", "nevada", "oregon", "texas", "washington", "indiana", "wisconsin"] as const) {
      assert.equal(getStateHub(slug)?.steps, undefined, slug);
    }
    assert.equal(existsSync("public/images/states/colorado-og.jpg"), true);
    assert.equal(existsSync("public/images/states/colorado-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(colorado as StateHub), "Mortgage company registration");

    assert.equal(indiana?.title, "Indiana home loans");
    assert.equal(
      indiana?.description,
      "Licensed Indiana mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(indiana?.canonicalPath, "/mortgage/indiana");
    assert.equal(indiana?.h1, "Indiana home loans with HomeLoanAgents");
    assert.equal(
      indiana?.indexSummary,
      "Licensed in Indiana. Indiana Housing and Community Development Authority programs, loan-limit lookups, and sales disclosure and closing customs.",
    );
    assert.equal(
      indiana?.intro,
      "Maybe it is a brick house with a front porch on a tree-lined street, a home in a college town, or a little more room outside the city. Wherever your Indiana home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      indiana?.programs?.map((program) => program.summary),
      [
        "An IHCDA first-mortgage program for first-time buyers, with down payment assistance and published exceptions for targeted census tracts and eligible veterans. Terms and eligibility are set by IHCDA.",
        "An IHCDA first-mortgage program for first-time buyers, with published exceptions for targeted census tracts and eligible veterans. Terms and eligibility are set by IHCDA.",
        "An IHCDA first-mortgage program with down payment assistance. First-time buyer status is not required. Terms and eligibility are set by IHCDA.",
        "IHCDA publishes a list of lenders for its mortgage programs. Check IHCDA's official page for current lenders and program rules.",
      ],
    );
    const inCard = indiana?.license ?? [];
    const inValues = inCard.map((row) => row.value).join(" ");
    assert.equal(inCard.find((row) => row.label === "Indiana license")?.label, "Indiana license");
    assert.match(inValues, /11139/);
    assert.match(inValues, /Indiana-DFI/);
    assert.match(inValues, /Indiana Department of Financial Institutions/);
    assert.match(inValues, /NMLS #34381/);
    assert.equal(
      inCard.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez, NMLS #1192984, IN Mortgage Loan Originator License (Indiana-DFI) No. 71837.",
    );
    const inCopy = JSON.stringify(indiana);
    assert.equal(inCopy.includes("temporary authority"), false);
    assert.equal(/\bpending\b/i.test(inCopy), false);
    assert.equal(inCopy.includes("not yet accepting"), false);
    assert.equal(existsSync("public/images/states/indiana-og.jpg"), true);
    assert.equal(existsSync("public/images/states/indiana-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(indiana as StateHub), "Licensed");
  });

  it("matches Missouri and Wisconsin metadata, intros, program summaries, and license cards", () => {
    const missouri = getStateHub("missouri");
    const wisconsin = getStateHub("wisconsin");
    assert.equal(missouri?.title, "Missouri home loans");
    assert.equal(
      missouri?.description,
      "Missouri mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(missouri?.canonicalPath, "/mortgage/missouri");
    assert.equal(missouri?.h1, "Missouri home loans with HomeLoanAgents");
    assert.equal(
      missouri?.indexSummary,
      "MHDC programs, loan-limit lookups, and closing customs. United Fidelity Funding Corp. holds a Missouri Mortgage Company License.",
    );
    assert.equal(
      missouri?.intro,
      "Maybe it is a brick bungalow on a tree-lined street, a home in a college town, or a little more room outside the city. Wherever your Missouri home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      missouri?.programs?.map((program) => program.summary),
      [
        "An MHDC first-mortgage program for first-time homebuyers and qualified Veterans, with a cash assistance option for down payment and closing costs, offered through certified lenders. Terms and eligibility are set by MHDC.",
        "An MHDC first-mortgage program for first-time and repeat homebuyers, with a cash assistance option for down payment and closing costs, offered through certified lenders. Terms and eligibility are set by MHDC.",
        "MHDC publishes its current first-mortgage programs, cash assistance option, and program rules on its official homebuyer programs page. Terms and eligibility are set by MHDC.",
        "MHDC publishes a locator for certified lenders. Check MHDC's official page for current lenders and program rules.",
      ],
    );
    const moCard = missouri?.license ?? [];
    assert.equal(
      moCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(moCard.find((row) => row.label === "Missouri license")?.value, "United Fidelity Funding Corp., Mortgage Company License No. 34381, issued by the Missouri Division of Finance. NMLS #34381.");
    assert.equal(moCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(moCard.some((row) => /MLO/i.test(row.value)), false);
    assert.equal(missouri?.steps?.[2]?.title, "A loan officer reviews");
    const { status: missouriStatus, ...missouriPublic } = missouri as StateHub;
    assert.equal(missouriStatus, "licensed");
    const moCopy = JSON.stringify(missouriPublic);
    assert.equal(/\blicensed\b/i.test(moCopy), false);
    assert.equal(moCopy.includes("temporary authority"), false);
    assert.equal(moCopy.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(moCopy), false);
    assert.equal(
      moCopy.includes(
        "United Fidelity Funding Corp., Mortgage Company License No. 34381, issued by the Missouri Division of Finance. NMLS #34381.",
      ),
      true,
    );
    assert.equal(moCopy.includes("This page is general information only."), true);
    assert.equal(existsSync("public/images/states/missouri-og.jpg"), true);
    assert.equal(existsSync("public/images/states/missouri-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(missouri as StateHub), "Mortgage company license");

    assert.equal(wisconsin?.title, "Wisconsin home loans");
    assert.equal(
      wisconsin?.description,
      "Licensed Wisconsin mortgages from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(wisconsin?.canonicalPath, "/mortgage/wisconsin");
    assert.equal(wisconsin?.h1, "Wisconsin home loans with HomeLoanAgents");
    assert.equal(
      wisconsin?.indexSummary,
      "Licensed in Wisconsin. Wisconsin Housing and Economic Development Authority programs, loan-limit lookups, and transfer fee and closing customs.",
    );
    assert.equal(
      wisconsin?.intro,
      "Maybe it is a cream-brick house with a front porch and maple trees, a home near the lake, or a little more room outside the city. Wherever your Wisconsin home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      wisconsin?.programs?.map((program) => program.summary),
      [
        "A WHEDA first-mortgage program for a home in Wisconsin. First-time buyer status is not required. Terms and eligibility are set by WHEDA.",
        "A WHEDA first-mortgage program that uses FHA financing for a home in Wisconsin. First-time buyer status is not required. Terms and eligibility are set by WHEDA.",
        "A WHEDA down payment assistance option that is used with a WHEDA first mortgage. Terms and eligibility are set by WHEDA.",
        "WHEDA publishes a list of lenders for its mortgage programs. Check WHEDA's official page for current lenders and program rules.",
      ],
    );
    const wiCard = wisconsin?.license ?? [];
    const wiValues = wiCard.map((row) => row.value).join(" ");
    assert.equal(
      wiCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(wiCard.find((row) => row.label === "Wisconsin license")?.label, "Wisconsin license");
    assert.match(wiValues, /34381BA/);
    assert.match(wiValues, /Wisconsin Department of Financial Institutions/);
    assert.match(wiValues, /NMLS #34381/);
    assert.equal(
      wiCard.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez, NMLS #1192984, WI Mortgage Loan Originator License No. 1192984.",
    );
    const wiCopy = JSON.stringify(wisconsin);
    assert.equal(wiCopy.includes("temporary authority"), false);
    assert.equal(/\bpending\b/i.test(wiCopy), false);
    assert.equal(wiCopy.includes("not yet accepting"), false);
    assert.equal(existsSync("public/images/states/wisconsin-og.jpg"), true);
    assert.equal(existsSync("public/images/states/wisconsin-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(wisconsin as StateHub), "Licensed");
  });

  it("matches Massachusetts and New Jersey metadata, intros, program summaries, and license cards", () => {
    const massachusetts = getStateHub("massachusetts");
    const newJersey = getStateHub("new-jersey");
    const maLicense =
      "United Fidelity Funding Corp., powered by United Fidelity Funding Corp., NMLS #34381, Massachusetts Mortgage Lender License No. ML34381, issued by the Massachusetts Division of Banks. NMLS #34381.";
    const njLicense =
      "United Fidelity Funding Corp., Residential Mortgage Lender License, NMLS #34381. 1300 NW Briarcliff Pkwy, Ste 275, Kansas City, MO 64150 · (417) 524-3687. Licensed by the N.J. Department of Banking and Insurance.";

    assert.equal(massachusetts?.title, "Massachusetts home loans");
    assert.equal(
      massachusetts?.description,
      "Massachusetts mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(massachusetts?.canonicalPath, "/mortgage/massachusetts");
    assert.equal(massachusetts?.h1, "Massachusetts home loans with HomeLoanAgents");
    assert.equal(
      massachusetts?.indexSummary,
      "MassHousing programs, loan-limit lookups, and deeds excise and closing customs. United Fidelity Funding Corp. holds a Massachusetts Mortgage Lender License.",
    );
    assert.equal(
      massachusetts?.intro,
      "Maybe it is a white clapboard colonial on a tree-lined street, a home near the coast, or a little more room outside the city. Wherever your Massachusetts home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      massachusetts?.programs?.map((program) => program.summary),
      [
        "MassHousing offers conventional and FHA mortgage loans for eligible homebuyers purchasing a primary residence in Massachusetts, through its lending partners. Terms and eligibility are set by MassHousing.",
        "MassHousing offers down payment assistance for eligible first-time homebuyers, paired with a MassHousing mortgage. Terms and eligibility are set by MassHousing.",
        "MassHousing publishes its homebuying steps and program overview on its official buy-a-home page. Terms and eligibility are set by MassHousing.",
        "MassHousing publishes a list of lending partners. Check MassHousing's official page for current lenders and program rules.",
      ],
    );
    const maCard = massachusetts?.license ?? [];
    assert.equal(
      maCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(maCard.find((row) => row.label === "Massachusetts license")?.value, maLicense);
    assert.equal(maCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(/MLO/i.test(maCard.find((row) => row.label === "Loan officer")?.value ?? ""), false);
    assert.equal(massachusetts?.steps?.[2]?.title, "A loan officer reviews");
    const { status: massachusettsStatus, ...massachusettsPublic } = massachusetts as StateHub;
    assert.equal(massachusettsStatus, "licensed");
    const maCopy = JSON.stringify(massachusettsPublic);
    assert.equal(/\blicensed\b/i.test(maCopy), false);
    assert.equal(maCopy.includes("temporary authority"), false);
    assert.equal(maCopy.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(maCopy), false);
    assert.equal(maCopy.includes(maLicense), true);
    assert.equal(maCopy.includes("This page is general information only."), true);
    assert.equal(existsSync("public/images/states/massachusetts-og.jpg"), true);
    assert.equal(existsSync("public/images/states/massachusetts-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(massachusetts as StateHub), "Mortgage lender license");

    assert.equal(newJersey?.title, "New Jersey home loans");
    assert.equal(
      newJersey?.description,
      "New Jersey mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(newJersey?.canonicalPath, "/mortgage/new-jersey");
    assert.equal(newJersey?.h1, "New Jersey home loans with HomeLoanAgents");
    assert.equal(
      newJersey?.indexSummary,
      "NJHMFA programs, loan-limit lookups, and realty transfer fee and closing customs. United Fidelity Funding Corp. holds a Residential Mortgage Lender License.",
    );
    assert.equal(
      newJersey?.intro,
      "Maybe it is a stone colonial with a front porch on a tree-lined street, a home in a shore town, or a little more room outside the city. Wherever your New Jersey home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      newJersey?.programs?.map((program) => program.summary),
      [
        "An NJHMFA first-mortgage program for qualified first-time homebuyers purchasing a home in New Jersey, offered through participating lenders. Terms and eligibility are set by NJHMFA.",
        "An NJHMFA down payment and closing cost assistance option for qualified first-time homebuyers, paired with an NJHMFA first mortgage. Terms and eligibility are set by NJHMFA.",
        "An NJHMFA down payment assistance option for qualified first-time homebuyers who are also first-generation homebuyers. Terms and eligibility are set by NJHMFA.",
        "NJHMFA publishes a find-a-lender page for its mortgage programs. Check NJHMFA's official page for current lenders and program rules.",
      ],
    );
    const njCard = newJersey?.license ?? [];
    assert.equal(
      njCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(njCard.find((row) => row.label === "New Jersey license")?.value, njLicense);
    assert.equal(njCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(/MLO/i.test(njCard.find((row) => row.label === "Loan officer")?.value ?? ""), false);
    assert.equal(newJersey?.steps?.[2]?.title, "A loan officer reviews");
    const { status: newJerseyStatus, ...newJerseyPublic } = newJersey as StateHub;
    assert.equal(newJerseyStatus, "licensed");
    const njCopy = JSON.stringify(newJerseyPublic).replaceAll(
      "Licensed by the N.J. Department of Banking and Insurance.",
      "",
    );
    assert.equal(/\blicensed\b/i.test(njCopy), false);
    assert.equal(njCopy.includes("temporary authority"), false);
    assert.equal(njCopy.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(njCopy), false);
    assert.equal(existsSync("public/images/states/new-jersey-og.jpg"), true);
    assert.equal(existsSync("public/images/states/new-jersey-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(newJersey as StateHub), "Residential mortgage lender license");
  });

  it("matches Virginia and Kentucky metadata, intros, program summaries, and license cards", () => {
    const virginia = getStateHub("virginia");
    const kentucky = getStateHub("kentucky");
    const vaLicense =
      "United Fidelity Funding Corp., NMLS ID # 34381 (www.nmlsconsumeraccess.org), Virginia Lender License No. MC-7052, licensed by the Virginia State Corporation Commission.";
    const kyLicense =
      "United Fidelity Funding Corp., Mortgage Company License No. MC23287, issued by the Kentucky Department of Financial Institutions. NMLS #34381.";

    assert.equal(virginia?.title, "Virginia home loans");
    assert.equal(
      virginia?.description,
      "Virginia mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(virginia?.canonicalPath, "/mortgage/virginia");
    assert.equal(virginia?.h1, "Virginia home loans with HomeLoanAgents");
    assert.equal(
      virginia?.indexSummary,
      "Virginia Housing programs, loan-limit lookups, and grantor's tax, recordation tax, and closing customs. United Fidelity Funding Corp. holds a Virginia Lender License.",
    );
    assert.equal(
      virginia?.intro,
      "Maybe it is a red-brick colonial with a white portico on a tree-lined street, a home near the coast, or a little more room in the countryside. Wherever your Virginia home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      virginia?.programs?.map((program) => program.summary),
      [
        "Virginia Housing offers conventional, FHA, VA, and USDA mortgage options for eligible homebuyers purchasing a home in Virginia, through its lending partners. Terms and eligibility are set by Virginia Housing.",
        "A Virginia Housing grant that helps eligible homebuyers with the down payment, used with an eligible Virginia Housing loan. Terms and eligibility are set by Virginia Housing.",
        "Virginia Housing publishes its homebuying overview and program information on its official homebuyers page. Terms and eligibility are set by Virginia Housing.",
        "Virginia Housing publishes a find-a-lender page for its mortgage programs. Check Virginia Housing's official page for current lenders and program rules.",
      ],
    );
    const vaCard = virginia?.license ?? [];
    assert.equal(
      vaCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(vaCard.find((row) => row.label === "Virginia license")?.value, vaLicense);
    assert.equal(vaCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(/MLO/i.test(vaCard.find((row) => row.label === "Loan officer")?.value ?? ""), false);
    assert.equal(virginia?.steps?.[2]?.title, "A loan officer reviews");
    const { status: virginiaStatus, ...virginiaPublic } = virginia as StateHub;
    assert.equal(virginiaStatus, "licensed");
    const vaPublic = JSON.stringify(virginiaPublic);
    assert.equal(vaPublic.includes("MLO-81360VA"), false);
    const vaCopy = vaPublic.replaceAll("licensed by the Virginia State Corporation Commission.", "");
    assert.equal(/\blicensed\b/i.test(vaCopy), false);
    assert.equal(vaCopy.includes("temporary authority"), false);
    assert.equal(vaCopy.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(vaCopy), false);
    assert.equal(vaPublic.includes(vaLicense), true);
    assert.equal(vaPublic.includes("This page is general information only."), true);
    assert.equal(existsSync("public/images/states/virginia-og.jpg"), true);
    assert.equal(existsSync("public/images/states/virginia-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(virginia as StateHub), "Lender license");

    assert.equal(kentucky?.title, "Kentucky home loans");
    assert.equal(
      kentucky?.description,
      "Kentucky mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(kentucky?.canonicalPath, "/mortgage/kentucky");
    assert.equal(kentucky?.h1, "Kentucky home loans with HomeLoanAgents");
    assert.equal(
      kentucky?.indexSummary,
      "Kentucky Housing Corporation programs, loan-limit lookups, and real estate transfer tax and closing customs. United Fidelity Funding Corp. holds a Kentucky Mortgage Company License.",
    );
    assert.equal(
      kentucky?.intro,
      "Maybe it is a brick home with a wide front porch, a home on rolling hills, or a little more room outside the city. Wherever your Kentucky home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      kentucky?.programs?.map((program) => program.summary),
      [
        "KHC offers conventional, FHA, VA, and RHS mortgage options for eligible homebuyers purchasing a home in Kentucky, through its lending partners. Terms and eligibility are set by KHC.",
        "KHC down payment assistance helps eligible homebuyers with down payment and closing costs and is a secondary loan paired with a KHC first mortgage. Terms and eligibility are set by KHC.",
        "KHC publishes its homebuying overview, eligibility information, and program list on its official homebuyers page. Terms and eligibility are set by KHC.",
        "KHC publishes a lender directory for its mortgage programs. Check KHC's official page for current lenders and program rules.",
      ],
    );
    const kyCard = kentucky?.license ?? [];
    assert.equal(
      kyCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(kyCard.find((row) => row.label === "Kentucky license")?.value, kyLicense);
    assert.equal(kyCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(/MLO/i.test(kyCard.find((row) => row.label === "Loan officer")?.value ?? ""), false);
    assert.equal(kentucky?.steps?.[2]?.title, "A loan officer reviews");
    const { status: kentuckyStatus, ...kentuckyPublic } = kentucky as StateHub;
    assert.equal(kentuckyStatus, "licensed");
    const kyCopy = JSON.stringify(kentuckyPublic);
    assert.equal(/\blicensed\b/i.test(kyCopy), false);
    assert.equal(kyCopy.includes("temporary authority"), false);
    assert.equal(kyCopy.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(kyCopy), false);
    assert.equal(kyCopy.includes(kyLicense), true);
    assert.equal(kyCopy.includes("This page is general information only."), true);
    assert.equal(existsSync("public/images/states/kentucky-og.jpg"), true);
    assert.equal(existsSync("public/images/states/kentucky-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(kentucky as StateHub), "Mortgage company license");
    assert.equal(indexStatusTag(getStateHub("colorado") as StateHub), "Mortgage company registration");
    assert.equal(indexStatusTag(getStateHub("missouri") as StateHub), "Mortgage company license");
    assert.equal(indexStatusTag(getStateHub("massachusetts") as StateHub), "Mortgage lender license");
    assert.equal(indexStatusTag(getStateHub("new-jersey") as StateHub), "Residential mortgage lender license");
    assert.equal(indexStatusTag(getStateHub("indiana") as StateHub), "Licensed");
    assert.equal(indexStatusTag(getStateHub("wisconsin") as StateHub), "Licensed");
    assert.equal(indexStatusTag(getStateHub("idaho") as StateHub), "Licensed");
    assert.equal(indexStatusTag(getStateHub("south-dakota") as StateHub), "Licensed");
    assert.equal(indexStatusTag(getStateHub("alabama") as StateHub), "Consumer credit license");
    assert.equal(indexStatusTag(getStateHub("new-mexico") as StateHub), "Mortgage loan company license");
  });

  it("matches Idaho and South Dakota metadata, intros, program summaries, and license cards", () => {
    const idaho = getStateHub("idaho");
    const southDakota = getStateHub("south-dakota");
    const idLicense =
      "United Fidelity Funding Corp., Mortgage Broker/Lender License No. MBL-2080034381, issued by the Idaho Department of Finance. NMLS #34381.";
    const sdLicense =
      "United Fidelity Funding Corp., Mortgage Lender License No. 34381.ML, issued by the South Dakota Division of Banking. NMLS #34381.";

    assert.equal(idaho?.title, "Idaho home loans");
    assert.equal(
      idaho?.description,
      "Idaho mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(idaho?.canonicalPath, "/mortgage/idaho");
    assert.equal(idaho?.h1, "Idaho home loans with HomeLoanAgents");
    assert.equal(
      idaho?.indexSummary,
      "Idaho Housing programs, loan-limit lookups, and recording and closing customs. United Fidelity Funding Corp. holds an Idaho Mortgage Broker/Lender License.",
    );
    assert.equal(
      idaho?.intro,
      "Maybe it is a craftsman home with a stone porch in the foothills, a home in a mountain town, or a little more room outside the city. Wherever your Idaho home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      idaho?.programs?.map((program) => program.summary),
      [
        "Idaho Housing offers conventional, FHA, VA, and Rural Development mortgage options for eligible homebuyers purchasing a home in Idaho, through its lending partners. Terms and eligibility are set by Idaho Housing.",
        "Idaho Housing down payment assistance helps eligible homebuyers with down payment and closing costs and is provided as a second mortgage. Terms and eligibility are set by Idaho Housing.",
        "Idaho Housing publishes its homebuying steps and program overview on its official homebuyers page. Terms and eligibility are set by Idaho Housing.",
        "Idaho Housing publishes a find-a-lender page for its mortgage programs. Check Idaho Housing's official page for current lenders and program rules.",
      ],
    );
    const idCard = idaho?.license ?? [];
    assert.equal(
      idCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(idCard.find((row) => row.label === "Idaho license")?.value, idLicense);
    assert.equal(idCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(idaho?.steps?.[2]?.title, "A loan officer reviews");
    const { status: idahoStatus, ...idahoPublic } = idaho as StateHub;
    assert.equal(idahoStatus, "licensed");
    const idPublic = JSON.stringify(idahoPublic);
    assert.equal(idPublic.includes("MLO-2081192984"), false);
    assert.equal(idPublic.includes("1192984.MLO"), false);
    assert.equal(idPublic.includes("Licensed in Idaho"), false);
    assert.equal(idPublic.includes("Licensed Idaho"), false);
    assert.equal(idPublic.includes("licensed loan officer"), false);
    assert.equal(idPublic.includes("temporary authority"), false);
    assert.equal(idPublic.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(idPublic), false);
    assert.equal(idPublic.includes(idLicense), true);
    assert.equal(existsSync("public/images/states/idaho-og.jpg"), true);
    assert.equal(existsSync("public/images/states/idaho-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(idaho as StateHub), "Licensed");

    assert.equal(southDakota?.title, "South Dakota home loans");
    assert.equal(
      southDakota?.description,
      "South Dakota mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(southDakota?.canonicalPath, "/mortgage/south-dakota");
    assert.equal(southDakota?.h1, "South Dakota home loans with HomeLoanAgents");
    assert.equal(
      southDakota?.indexSummary,
      "South Dakota Housing programs, loan-limit lookups, and real estate transfer fee and closing customs. United Fidelity Funding Corp. holds a South Dakota Mortgage Lender License.",
    );
    assert.equal(
      southDakota?.intro,
      "Maybe it is a prairie farmhouse with a wraparound porch, a home in a small town, or a little more room outside the city. Wherever your South Dakota home is, this guide walks you through the state programs, county loan limits, and closing customs that shape a purchase here.",
    );
    assert.deepEqual(
      southDakota?.programs?.map((program) => program.summary),
      [
        "A South Dakota Housing mortgage program for eligible first-time homebuyers purchasing a home in South Dakota, offered through participating lenders. Terms and eligibility are set by South Dakota Housing.",
        "South Dakota Housing down payment assistance helps eligible homebuyers with down payment and closing costs through its Fixed Rate Plus option, provided as a second mortgage. Terms and eligibility are set by South Dakota Housing.",
        "South Dakota Housing publishes its first-time, repeat, and down payment assistance programs on its official programs page. Terms and eligibility are set by South Dakota Housing.",
        "South Dakota Housing publishes a find-a-lender page for its mortgage programs. Check South Dakota Housing's official page for current lenders and program rules.",
      ],
    );
    const sdCard = southDakota?.license ?? [];
    assert.equal(
      sdCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(sdCard.find((row) => row.label === "South Dakota license")?.value, sdLicense);
    assert.equal(sdCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(southDakota?.steps?.[2]?.title, "A loan officer reviews");
    const { status: southDakotaStatus, ...southDakotaPublic } = southDakota as StateHub;
    assert.equal(southDakotaStatus, "licensed");
    const sdPublic = JSON.stringify(southDakotaPublic);
    assert.equal(sdPublic.includes("MLO-2081192984"), false);
    assert.equal(sdPublic.includes("1192984.MLO"), false);
    assert.equal(sdPublic.includes("Licensed in South Dakota"), false);
    assert.equal(sdPublic.includes("Licensed South Dakota"), false);
    assert.equal(sdPublic.includes("licensed loan officer"), false);
    assert.equal(sdPublic.includes("temporary authority"), false);
    assert.equal(sdPublic.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(sdPublic), false);
    assert.equal(sdPublic.includes(sdLicense), true);
    assert.equal(existsSync("public/images/states/south-dakota-og.jpg"), true);
    assert.equal(existsSync("public/images/states/south-dakota-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(southDakota as StateHub), "Licensed");
  });

  it("matches Alabama and New Mexico metadata, intros, program summaries, and license cards", () => {
    const alabama = getStateHub("alabama");
    const newMexico = getStateHub("new-mexico");
    const alLicense =
      "United Fidelity Funding Corp., Consumer Credit License No. 23184, issued by the Alabama State Banking Department. NMLS #34381.";
    const nmLicense =
      "United Fidelity Funding Corp., Mortgage Loan Company License, NMLS #34381, issued by the New Mexico Regulation and Licensing Department, Financial Institutions Division.";

    assert.equal(alabama?.title, "Alabama home loans");
    assert.equal(
      alabama?.description,
      "Alabama mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(alabama?.canonicalPath, "/mortgage/alabama");
    assert.equal(alabama?.h1, "Alabama home loans with HomeLoanAgents");
    assert.equal(
      alabama?.indexSummary,
      "AHFA programs, loan-limit lookups, and deed tax, mortgage tax, and recording customs. United Fidelity Funding Corp. holds an Alabama Consumer Credit License.",
    );
    assert.equal(
      alabama?.intro,
      "Maybe it is a white Southern home with a deep front porch under tall pines, a home near the Gulf Coast, or a little more room outside the city. Wherever your Alabama home is, this guide walks you through the state programs, county loan limits, and recording customs that shape a purchase here.",
    );
    assert.deepEqual(
      alabama?.programs?.map((program) => program.summary),
      [
        "An AHFA mortgage program for first-time or repeat homebuyers purchasing a home in Alabama, offered through participating lenders, with down payment assistance secured by a second mortgage. Terms and eligibility are set by AHFA.",
        "An AHFA homeownership program for moderate-income home buyers who need help with the down payment, with assistance secured by a second mortgage. Terms and eligibility are set by AHFA.",
        "AHFA publishes its homebuyer programs, including First Step, Step Up, and the Affordable Income Subsidy Grant, on its official programs page. Terms and eligibility are set by AHFA.",
        "AHFA publishes a list of participating lenders on its how-do-I-apply page. Check AHFA's official page for current lenders and program rules.",
      ],
    );
    const alCard = alabama?.license ?? [];
    assert.equal(
      alCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(alCard.find((row) => row.label === "Alabama license")?.value, alLicense);
    assert.equal(alCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(alabama?.steps?.[2]?.title, "A loan officer reviews");
    const { status: alabamaStatus, ...alabamaPublic } = alabama as StateHub;
    assert.equal(alabamaStatus, "licensed");
    const alCopy = JSON.stringify(alabamaPublic);
    assert.equal(/\blicensed\b/i.test(alCopy), false);
    assert.equal(alCopy.includes("temporary authority"), false);
    assert.equal(alCopy.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(alCopy), false);
    assert.equal(alCopy.includes(alLicense), true);
    assert.equal(alCopy.includes("This page is general information only."), true);
    assert.equal(existsSync("public/images/states/alabama-og.jpg"), true);
    assert.equal(existsSync("public/images/states/alabama-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(alabama as StateHub), "Consumer credit license");

    assert.equal(newMexico?.title, "New Mexico home loans");
    assert.equal(
      newMexico?.description,
      "New Mexico mortgage guide from United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381. State programs, loan-limit lookups, and how to get started.",
    );
    assert.equal(newMexico?.canonicalPath, "/mortgage/new-mexico");
    assert.equal(newMexico?.h1, "New Mexico home loans with HomeLoanAgents");
    assert.equal(
      newMexico?.indexSummary,
      "Housing New Mexico programs, loan-limit lookups, and recording and transfer declaration customs. United Fidelity Funding Corp. holds a New Mexico Mortgage Loan Company License.",
    );
    assert.equal(
      newMexico?.intro,
      "Maybe it is an adobe-style home with a covered portal, a home near the mountains, or a little more room outside the city. Wherever your New Mexico home is, this guide walks you through the state programs, county loan limits, and recording customs that shape a purchase here.",
    );
    assert.deepEqual(
      newMexico?.programs?.map((program) => program.summary),
      [
        "First Home is a Housing New Mexico mortgage program for first-time homebuyers, and First Down is a down payment and closing cost assistance second mortgage used with First Home. Terms and eligibility are set by Housing New Mexico.",
        "A Housing New Mexico mortgage program for buyers who have owned a home in the past three years or who do not qualify for First Home, which may be used with down payment assistance. Terms and eligibility are set by Housing New Mexico.",
        "Housing New Mexico publishes its homebuyer resources, including homebuyer education and income and purchase price limits, on its official homebuyers page. Terms and eligibility are set by Housing New Mexico.",
        "Housing New Mexico publishes a participating lender list for its mortgage programs. Check Housing New Mexico's official page for current lenders and program rules.",
      ],
    );
    const nmCard = newMexico?.license ?? [];
    assert.equal(
      nmCard.find((row) => row.label === "Company")?.value,
      "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS #34381.",
    );
    assert.equal(nmCard.find((row) => row.label === "New Mexico license")?.value, nmLicense);
    assert.equal(nmCard.find((row) => row.label === "Loan officer")?.value, "Mark Ramirez, NMLS #1192984.");
    assert.equal(newMexico?.steps?.[2]?.title, "A loan officer reviews");
    const { status: newMexicoStatus, ...newMexicoPublic } = newMexico as StateHub;
    assert.equal(newMexicoStatus, "licensed");
    const nmCopy = JSON.stringify(newMexicoPublic);
    assert.equal(/\blicensed\b/i.test(nmCopy), false);
    assert.equal(nmCopy.includes("temporary authority"), false);
    assert.equal(nmCopy.includes("not yet accepting"), false);
    assert.equal(/\bpending\b/i.test(nmCopy), false);
    assert.equal(nmCopy.includes(nmLicense), true);
    assert.equal(nmCopy.includes("This page is general information only."), true);
    assert.equal(existsSync("public/images/states/new-mexico-og.jpg"), true);
    assert.equal(existsSync("public/images/states/new-mexico-hero-wide-1280.avif"), true);
    assert.equal(indexStatusTag(newMexico as StateHub), "Mortgage loan company license");
  });

  it("keeps amounts, rates, and temporary-authority wording off Washington, Nevada, Illinois, Oregon, Colorado, Indiana, Missouri, Wisconsin, Massachusetts, New Jersey, Virginia, Kentucky, Idaho, South Dakota, Alabama, and New Mexico hub copy", () => {
    for (const slug of ["washington", "nevada", "illinois", "oregon", "colorado", "indiana", "missouri", "wisconsin", "massachusetts", "new-jersey", "virginia", "kentucky", "idaho", "south-dakota", "alabama", "new-mexico"] as const) {
      const hub = getStateHub(slug);
      const source = JSON.stringify(hub);
      assert.equal(source.includes("temporary authority"), false, slug);
      const limits = hub?.sections.find((section) => section.id === "limits");
      const closingSection = hub?.sections.find((section) => section.id === "closing");
      const copy = JSON.stringify({
        limits,
        programs: hub?.programs,
        programsNote: hub?.programsNote,
        closing: hub?.closingCosts,
        closingSection,
      });
      assert.equal(copy.includes("$"), false, slug);
      assert.equal(copy.includes("%"), false, slug);
      assert.equal(/\bAPR\b/.test(copy), false, slug);
    }
  });
});
