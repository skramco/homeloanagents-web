import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SCAN_ROOTS = ["app", "components", "lib"] as const;
const NEEDLES = ["953-2453", "8559532453"] as const;
const PRIVACY_PAGE = "app/privacy/page.tsx";
const REQUEST_PARAGRAPH = /<strong>How to make a request\.<\/strong>[\s\S]*?<\/p>/;

function walk(dir: string, out: string[]) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
}

function isExcluded(rel: string) {
  return rel.endsWith(".test.ts") || rel.endsWith(".test.tsx") || rel === "lib/constants.ts";
}

describe("consumer phone", () => {
  it("keeps (855) 953-2453 only on the California privacy request line", () => {
    const files: string[] = [];
    for (const root of SCAN_ROOTS) walk(join(ROOT, root), files);

    const hits: string[] = [];
    let sawPrivacyPage = false;

    for (const file of files) {
      const rel = relative(ROOT, file);
      if (isExcluded(rel)) continue;

      let text = readFileSync(file, "utf8");
      if (rel === PRIVACY_PAGE) {
        sawPrivacyPage = true;
        assert.match(text, /Call us toll-free at/);
        assert.match(text, /UFF_CORPORATE_PHONE_TEL/);
        assert.match(text, /UFF_CORPORATE_PHONE_OF_RECORD/);
        const stripped = text.replace(REQUEST_PARAGRAPH, "");
        assert.notEqual(stripped, text);
        text = stripped;
      }

      for (const needle of NEEDLES) {
        if (text.includes(needle)) hits.push(`${rel}: ${needle}`);
      }
    }

    assert.equal(sawPrivacyPage, true);
    assert.deepEqual(hits, []);
  });
});
