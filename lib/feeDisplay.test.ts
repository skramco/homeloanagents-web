import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import "./reactGlobalForTests";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FEE_GATE_MODES, FeeGate } from "../components/marketing/FeeDisclosure";
import { FeeCalculator } from "../components/marketing/FeeCalculator";
import { FLAT_ORIGINATION_FEE } from "./constants";
import { flatFeeAmountLabel } from "./pricingCopy";
import * as programPages from "./programTrustContent";
import type { ProgramTrustConfig } from "./programTrustContent";
import * as processPages from "./processTrustContent";
import { feeExampleConfig, formatFeeDollars } from "./feeExampleConfig";

const FEE = formatFeeDollars(FLAT_ORIGINATION_FEE);

/** Visible text of rendered markup, tags stripped. */
function textOf(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}

/** "Flat" standing alone where an amount belongs, e.g. <b>Flat</b> (CSS shows it as FLAT). */
function hasFlatPlaceholder(html: string): boolean {
  return />\s*flat\s*</i.test(html);
}

describe("fee display", () => {
  it("uses one fee amount everywhere", () => {
    assert.equal(feeExampleConfig.flatOriginationFee, FLAT_ORIGINATION_FEE);
    for (const example of feeExampleConfig.examples) {
      assert.equal(example.lenderOriginationFee, FLAT_ORIGINATION_FEE, example.label);
    }
  });

  it("every program and process page shows the dollar fee, never Flat", () => {
    const allowed = new Set([flatFeeAmountLabel]);
    const isPage = (value: unknown): value is ProgramTrustConfig =>
      !!value && typeof value === "object" && "keyFacts" in value && "fees" in value;
    const pages = Object.entries({ ...programPages, ...processPages }).filter(
      (entry): entry is [string, ProgramTrustConfig] => isPage(entry[1]),
    );
    assert.ok(pages.length > 10, "expected the program and process pages");
    for (const [name, page] of pages) {
      for (const fact of page.keyFacts) {
        if (fact.k === "Lender fee") assert.ok(allowed.has(fact.v), `${name} lender fee fact: ${fact.v}`);
      }
      assert.ok(allowed.has(page.fees.amount), `${name} fee box: ${page.fees.amount}`);
      assert.equal(page.fees.feeDisclosure, true, `${name} fee box needs the APR line`);
    }
  });

  for (const mode of FEE_GATE_MODES) {
    it(`"${mode}" shows the dollar fee on the first (server) render, never a FLAT placeholder`, () => {
      const html = renderToStaticMarkup(createElement(FeeGate, { mode }));
      assert.equal(hasFlatPlaceholder(html), false, html);
      assert.ok(textOf(html).includes(FEE), `${mode} should show ${FEE}: ${textOf(html)}`);
    });
  }

  it("server-renders the fee calculator with the dollar fee", () => {
    const html = renderToStaticMarkup(createElement(FeeCalculator, {}));
    assert.ok(textOf(html).includes(FEE), "calculator should render with the fee");
  });

  it("has no hard-coded Flat placeholders or stray fee amounts in source", () => {
    const roots = ["components", "app", "lib"];
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(tsx|ts)$/.test(name)) {
          const source = readFileSync(path, "utf8");
          if (path.endsWith(".test.ts")) continue;
          if (hasFlatPlaceholder(source) || /(["'`])Flat\1/.test(source)) offenders.push(`${path}: Flat placeholder`);
          if (path !== join("lib", "constants.ts") && /\$3,500|\b3_?500\b/.test(source)) {
            offenders.push(`${path}: hard-coded fee, use FLAT_ORIGINATION_FEE`);
          }
        }
      }
    };
    roots.forEach(walk);
    assert.deepEqual(offenders, []);
  });
});
