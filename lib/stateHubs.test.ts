import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { existsSync } from "node:fs";
import { TEXAS_SML_NOTICE } from "./licenseStates";
import {
  filterLiveStateHubs,
  getLiveStateHubs,
  getStateHub,
  hubLicenseCard,
  liveStateSlugs,
  MORTGAGE_INDEX_PATH,
  type RichBlock,
  type RichPart,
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

  it("includes Arizona, California, Florida, Nevada, Texas, and Washington as live licensed hubs", () => {
    const slugs = liveStateSlugs();
    assert.deepEqual(slugs, ["arizona", "california", "florida", "nevada", "texas", "washington"]);
    for (const slug of slugs) {
      const hub = getStateHub(slug);
      assert.equal(hub?.status, "licensed");
      assert.equal(hub?.live, true);
    }
  });

  it("excludes a not-live slug", () => {
    assert.equal(getStateHub("alabama"), undefined);
    assert.equal(liveStateSlugs().includes("alabama"), false);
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

  it("builds future-state license cards without changing short loan-officer lines", () => {
    for (const code of ["AL", "CO", "KY", "NJ", "NM", "MA", "MO", "VA"] as const) {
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
    for (const slug of ["washington", "nevada"] as const) {
      assert.equal(existsSync(`public/images/states/${slug}-og.jpg`), true);
      assert.equal(existsSync(`public/images/states/${slug}-hero-wide-1280.avif`), true);
    }
  });

  it("keeps amounts, rates, and temporary-authority wording off Washington and Nevada hub copy", () => {
    for (const slug of ["washington", "nevada"] as const) {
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
