import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  amortizationGuide,
  debtToIncomeGuide,
  downPaymentGuide,
  learnGuideByPath,
  learnHubArticles,
  type LearnGuideConfig,
} from "./learnGuideContent";

const guides: LearnGuideConfig[] = [downPaymentGuide, amortizationGuide, debtToIncomeGuide];

const sourceRoots = ["app", "components", "lib"];
const bannedPhrases = [/plain[-\s]english/i, /plain language/i];

function walkSource(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      if (entry === "node_modules") continue;
      walkSource(full, files);
      continue;
    }
    if (!/\.(ts|tsx|js|jsx)$/.test(entry)) continue;
    if (/\.test\.(ts|tsx|js|jsx)$/.test(entry)) continue;
    files.push(full);
  }
  return files;
}

function copyStrings(config: LearnGuideConfig): string[] {
  const strings: string[] = [
    config.path,
    config.metadata.title,
    config.metadata.description,
    config.crumbLabel,
    config.eyebrow,
    config.h1,
    config.lead,
    config.metaLine,
    ...config.toc.flatMap((item) => [item.id, item.label]),
    ...(config.tldr ?? []),
    ...config.related.flatMap((item) => [item.href, item.title]),
    config.sideCta.eyebrow,
    config.sideCta.title,
    config.sideCta.body,
    config.sideCta.href,
    config.sideCta.linkLabel,
  ];
  for (const block of config.blocks) {
    if (block.type === "h2") strings.push(block.id, block.title, ...block.paragraphs);
    if (block.type === "ul" || block.type === "ol") strings.push(...block.items);
    if (block.type === "callout") strings.push(block.title, block.body);
  }
  return strings;
}

describe("new learn guides", () => {
  for (const guide of guides) {
    it(`${guide.path} is registered and the route uses it`, () => {
      assert.equal(learnGuideByPath[guide.path], guide);
      assert.ok(learnHubArticles.some((article) => article.href === guide.path));
      const pagePath = path.join(process.cwd(), "app", guide.path.replace(/^\//, ""), "page.tsx");
      const pageSource = readFileSync(pagePath, "utf8");
      assert.match(pageSource, /createLearnGuidePage/);
    });

    it(`${guide.path} toc ids match h2 block ids`, () => {
      const h2Ids = guide.blocks.filter((block) => block.type === "h2").map((block) => block.id);
      assert.deepEqual(
        guide.toc.map((item) => item.id),
        h2Ids,
      );
    });

    it(`${guide.path} copy has no em or en dashes`, () => {
      for (const line of copyStrings(guide)) {
        assert.equal(line.includes("\u2014"), false, line);
        assert.equal(line.includes("\u2013"), false, line);
      }
    });
  }
});

describe("banned plain-language phrases", () => {
  it("does not appear in app, components, or lib source", () => {
    const hits: string[] = [];
    for (const root of sourceRoots) {
      for (const file of walkSource(path.join(process.cwd(), root))) {
        const source = readFileSync(file, "utf8");
        for (const pattern of bannedPhrases) {
          if (pattern.test(source)) hits.push(`${file}: ${pattern}`);
        }
      }
    }
    assert.deepEqual(hits, []);
  });
});
