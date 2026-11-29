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

  it("includes California and Texas as live licensed hubs", () => {
    const slugs = liveStateSlugs();
    assert.deepEqual(slugs, ["california", "texas"]);
    for (const slug of slugs) {
      const hub = getStateHub(slug);
      assert.equal(hub?.status, "licensed");
      assert.equal(hub?.live, true);
    }
  });

  it("excludes a not-live slug", () => {
    assert.equal(getStateHub("florida"), undefined);
    assert.equal(liveStateSlugs().includes("florida"), false);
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
    assert.match(washington, /Mark Ramirez, MLO-1192984, NMLS #1192984/);
    assert.equal(hubLicenseCard("CA").length, 3);
  });
});
