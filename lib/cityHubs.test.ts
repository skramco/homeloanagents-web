import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StateHubArticle, StateHubJsonLd } from "../components/StateHubArticle";
import { generateStaticParams } from "../app/mortgage/[state]/[city]/page";
import { flatFeeAmountLabel } from "./pricingCopy";
import { absoluteUrl } from "./seo";
import { SITEMAP_PATHS } from "./sitePages";
import { getLiveStateHubs, getStateHub, MORTGAGE_INDEX_PATH, type RichPart } from "./stateHubs";
import {
  cityStaticParams,
  getCityHub,
  getLiveCityHubs,
  getLiveCityHubsForState,
  sitemapPathsWithCities,
  type CityHub,
} from "./cityHubs";
import "./reactGlobalForTests";

const WIDE = [640, 960, 1280, 1600, 2240];
const TALL = [480, 800, 1170];
const CARD = [480, 720];

const ALLOWED_DOLLARS = new Set([
  "$832,750",
  "$1,066,250",
  "$1,288,800",
  "$1,601,750",
  "$855,400",
  "$1,095,250",
  "$1,323,900",
  "$1,645,350",
  flatFeeAmountLabel,
]);

const REQUIRED_HREFS = [
  "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026",
  "https://www.fhfa.gov/document/d/cll/fullcountyloanlimitlist2026_hera-based_final_flat.xlsx",
  "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027",
  "https://www.fhfa.gov/document/d/cll/fullcountyloanlimitlist2027_hera-based_final_flat.xlsx",
  "https://www.fhfa.gov/data/conforming-loan-limit",
  "https://www.phoenix.gov/newsroom/ced-news/city-of-phoenix-celebrates-tsmc-arizona-s-continued-expansion.html",
  "https://www.phoenix.gov/administration/departments/pdd/planning-zoning/villages.html",
  "https://pr.tsmc.com/english/news/3358",
  "https://www.tsmc.com/static/abouttsmcaz/index.htm",
  "https://www.realtor.com/news/local/phoenix-az/real-estate-market-phoenix-az-november-2026/",
  "https://www.azleg.gov/ars/11/01133.htm",
  "https://www.azleg.gov/ars/11/00475.htm",
];

function partsOf(city: CityHub): RichPart[] {
  const parts: RichPart[] = [];
  city.lead.forEach((part) => parts.push(part));
  for (const section of city.sections) {
    for (const block of section.blocks) {
      if (block.kind === "p") block.parts.forEach((part) => parts.push(part));
      if (block.kind === "ul") block.items.forEach((item) => item.forEach((part) => parts.push(part)));
    }
  }
  city.faqs.forEach((faq) => faq.a.forEach((part) => parts.push(part)));
  return parts;
}

function knownRoutes(): Set<string> {
  return new Set<string>([
    ...SITEMAP_PATHS,
    MORTGAGE_INDEX_PATH,
    ...getLiveStateHubs().map((hub) => hub.canonicalPath),
    ...getLiveCityHubs().map((city) => city.canonicalPath),
  ]);
}

describe("city hubs", () => {
  it("returns only Phoenix as a live city hub", () => {
    assert.deepEqual(
      getLiveCityHubs().map((city) => city.slug),
      ["phoenix"],
    );
    assert.ok(getCityHub("arizona", "phoenix"));
    assert.equal(getCityHub("california", "phoenix"), undefined);
    assert.equal(getCityHub("arizona", "tucson"), undefined);
    assert.deepEqual(
      getLiveCityHubsForState("arizona").map((city) => city.slug),
      ["phoenix"],
    );
    assert.deepEqual(getLiveCityHubsForState("texas"), []);
  });

  it("ties each city to a live state hub and a production path", () => {
    for (const city of getLiveCityHubs()) {
      const state = getStateHub(city.stateSlug);
      assert.ok(state, city.slug);
      assert.equal(city.stateCode, state?.code);
      assert.equal(city.canonicalPath, `/mortgage/${city.stateSlug}/${city.slug}`);
      assert.equal(city.canonicalPath.includes("http"), false);
      assert.equal(city.canonicalPath.includes("netlify.app"), false);
      assert.ok(city.description.length < 160, String(city.description.length));
    }
  });

  it("has the Phoenix image set on disk", () => {
    const city = getCityHub("arizona", "phoenix");
    assert.ok(city);
    const base = `public${city.hero.base}`;
    assert.equal(existsSync(`public/images/cities/${city.slug}-og.jpg`), true);
    for (const width of WIDE) {
      assert.equal(existsSync(`${base}-wide-${width}.avif`), true);
      assert.equal(existsSync(`${base}-wide-${width}.webp`), true);
    }
    for (const width of TALL) {
      assert.equal(existsSync(`${base}-tall-${width}.avif`), true);
      assert.equal(existsSync(`${base}-tall-${width}.webp`), true);
    }
    for (const width of CARD) {
      assert.equal(existsSync(`${base}-card-${width}.avif`), true);
      assert.equal(existsSync(`${base}-card-${width}.webp`), true);
    }
    assert.equal(existsSync(`${base}-wide-1280.avif`), true);
    assert.equal(existsSync(`${base}-tall-800.webp`), true);
    assert.equal(existsSync(`${base}-card-720.avif`), true);
  });

  it("uses the Arizona license card without the loan officer state number", () => {
    const city = getCityHub("arizona", "phoenix");
    assert.ok(city);
    const json = JSON.stringify(city);
    assert.equal(json.includes("NMLS #34381"), true);
    assert.equal(json.includes("BK-2015110"), true);
    assert.equal(
      city.license.find((row) => row.label === "Loan officer")?.value,
      "Mark Ramirez, NMLS #1192984.",
    );
    assert.equal(json.includes("LO-1034683"), false);
  });

  it("keeps banned phrases, dashes, rates, and the 855 phone off city copy", () => {
    for (const city of getLiveCityHubs()) {
      const json = JSON.stringify(city);
      assert.equal(json.includes("\u2014"), false, city.slug);
      assert.equal(json.includes("\u2013"), false, city.slug);
      assert.equal(json.includes("Plain English"), false);
      assert.equal(json.includes("in plain language"), false);
      assert.equal(json.includes("Clozable"), false);
      assert.equal(json.includes("100520774"), false);
      assert.equal(/\(?855\)?[\s.-]?\d{3}/.test(json), false, city.slug);
      assert.equal(json.includes("%"), false);
      assert.equal(json.includes("APR"), false);
      assert.equal(json.toLowerCase().includes("guarantee"), false);
      assert.equal(json.toLowerCase().includes("lowest"), false);
      assert.equal(json.toLowerCase().includes("best rate"), false);
      assert.equal(json.toLowerCase().includes("pre-approved"), false);
      assert.equal(json.toLowerCase().includes("family-friendly"), false);
      assert.equal(json.toLowerCase().includes("safe"), false);
      assert.equal(json.toLowerCase().includes("desirable"), false);
      for (const part of partsOf(city)) {
        if (part.kind === "text") {
          assert.equal(part.text.includes("(417)"), false, part.text);
          assert.equal(part.text.includes("524-3687"), false, part.text);
        }
      }
      assert.ok(partsOf(city).some((part) => part.kind === "phone"));
    }
  });

  it("allows only the Maricopa limits and the flat origination fee as dollar amounts", () => {
    const city = getCityHub("arizona", "phoenix");
    assert.ok(city);
    const json = JSON.stringify(city);
    const amounts = json.match(/\$\d{1,3}(?:,\d{3})*/g) ?? [];
    assert.ok(amounts.length > 0);
    for (const amount of amounts) {
      assert.equal(ALLOWED_DOLLARS.has(amount), true, amount);
    }
    assert.equal(
      json.includes(
        "2026: one unit $832,750, two units $1,066,250, three units $1,288,800, four units $1,601,750.",
      ),
      true,
    );
    assert.equal(
      json.includes(
        "2027: one unit $855,400, two units $1,095,250, three units $1,323,900, four units $1,645,350.",
      ),
      true,
    );
    assert.equal(
      json.includes("one-unit limit of $832,750 for 2026 and $855,400 for 2027"),
      true,
    );
  });

  it("labels external links and includes the Phoenix source list", () => {
    for (const city of getLiveCityHubs()) {
      for (const part of partsOf(city)) {
        if (part.kind !== "external") continue;
        assert.equal(part.href.startsWith("https://"), true, part.href);
        assert.equal(part.label.startsWith("http"), false, part.href);
      }
    }
    const hrefs = new Set(
      partsOf(getCityHub("arizona", "phoenix") as CityHub)
        .filter((part) => part.kind === "external")
        .map((part) => (part.kind === "external" ? part.href : "")),
    );
    for (const href of REQUIRED_HREFS) {
      assert.equal(hrefs.has(href), true, href);
    }
  });

  it("links Phoenix back to Arizona and to real routes", () => {
    const city = getCityHub("arizona", "phoenix");
    assert.ok(city);
    const internals = partsOf(city).filter((part) => part.kind === "internal");
    const hrefs = internals.map((part) => (part.kind === "internal" ? part.href : ""));
    assert.equal(hrefs.includes("/mortgage/arizona"), true);
    assert.equal(hrefs.includes("/mortgage/arizona#programs"), true);
    assert.equal(hrefs.includes("/mortgage/arizona#closing"), true);
    const routes = knownRoutes();
    for (const href of hrefs) {
      if (!href.startsWith("/")) continue;
      const [path, hash] = href.split("#");
      assert.equal(routes.has(path), true, href);
      if (!hash) continue;
      const state = getLiveStateHubs().find((hub) => hub.canonicalPath === path);
      if (!state) continue;
      const ids = new Set([...state.sections.map((section) => section.id), "faq", "cities"]);
      assert.equal(ids.has(hash), true, href);
    }
  });

  it("lists the Phoenix URL once in the sitemap and in static params", () => {
    const paths = sitemapPathsWithCities(
      SITEMAP_PATHS,
      MORTGAGE_INDEX_PATH,
      getLiveStateHubs().map((hub) => hub.canonicalPath),
    );
    const urls = paths.map((path) => absoluteUrl(path));
    const phoenix = urls.filter((url) => url === "https://homeloanagents.com/mortgage/arizona/phoenix");
    assert.deepEqual(phoenix, ["https://homeloanagents.com/mortgage/arizona/phoenix"]);
    assert.deepEqual(generateStaticParams(), [{ state: "arizona", city: "phoenix" }]);
    assert.deepEqual(cityStaticParams(), [{ state: "arizona", city: "phoenix" }]);
  });

  it("links Arizona down to Phoenix and Phoenix up through the breadcrumb", () => {
    const arizona = getStateHub("arizona");
    const texas = getStateHub("texas");
    const phoenix = getCityHub("arizona", "phoenix");
    assert.ok(arizona && texas && phoenix);
    const arizonaHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: arizona,
        cities: getLiveCityHubsForState("arizona"),
      }),
    );
    assert.equal(arizonaHtml.includes('href="/mortgage/arizona/phoenix"'), true);
    assert.equal(arizonaHtml.includes("Cities in Arizona"), true);
    assert.equal(arizonaHtml.includes('href="#cities"'), true);
    const texasHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: texas,
        cities: getLiveCityHubsForState("texas"),
      }),
    );
    assert.equal(texasHtml.includes("Cities in"), false);
    const phoenixHtml = renderToStaticMarkup(
      createElement(StateHubArticle, {
        hub: phoenix,
        eyebrow: phoenix.eyebrow,
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Mortgage", href: "/mortgage" },
          { label: "Arizona", href: "/mortgage/arizona" },
          { label: "Phoenix" },
        ],
      }),
    );
    const homeAt = phoenixHtml.indexOf(">Home<");
    const mortgageAt = phoenixHtml.indexOf(">Mortgage<");
    const arizonaAt = phoenixHtml.indexOf('href="/mortgage/arizona"');
    const phoenixAt = phoenixHtml.indexOf('aria-current="page">Phoenix<');
    assert.ok(homeAt >= 0 && mortgageAt > homeAt && arizonaAt > mortgageAt && phoenixAt > arizonaAt);
    const jsonHtml = renderToStaticMarkup(
      createElement(StateHubJsonLd, {
        hub: phoenix,
        canonicalPath: phoenix.canonicalPath,
        crumbs: [
          { name: "Home", href: "/" },
          { name: "Mortgage", href: "/mortgage" },
          { name: "Arizona", href: "/mortgage/arizona" },
          { name: "Phoenix", href: phoenix.canonicalPath },
        ],
      }),
    );
    assert.equal(jsonHtml.includes("BreadcrumbList"), true);
    assert.equal(jsonHtml.includes("FAQPage"), true);
    assert.equal(jsonHtml.split('"@type":"ListItem"').length - 1, 4);
    const stateHtml = renderToStaticMarkup(createElement(StateHubJsonLd, { hub: arizona }));
    assert.equal(stateHtml.includes("State guides"), true);
    assert.equal(stateHtml.includes("Cities in"), false);
    assert.equal(stateHtml.split('"@type":"ListItem"').length - 1, 2);
  });
});
