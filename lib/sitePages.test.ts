import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { NOT_IN_SITEMAP, SITEMAP_PATHS } from "./sitePages";

const APP_DIR = join(__dirname, "..", "app");

function pageRoutes(dir: string): string[] {
  const routes: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === "api") continue;
      routes.push(...pageRoutes(full));
    } else if (name === "page.tsx") {
      const rel = relative(APP_DIR, dir).split(sep).join("/");
      routes.push(rel === "" ? "" : `/${rel}`);
    }
  }
  return routes;
}

describe("sitemap pages", () => {
  const listed = new Set<string>(SITEMAP_PATHS);

  it("lists or excludes every page under app/", () => {
    const missing = pageRoutes(APP_DIR).filter((r) => !listed.has(r) && !(r in NOT_IN_SITEMAP));
    assert.deepEqual(missing, [], "add these to SITEMAP_PATHS or NOT_IN_SITEMAP in lib/sitePages.ts");
  });

  it("lists only pages that exist", () => {
    const routes = new Set(pageRoutes(APP_DIR));
    assert.deepEqual(SITEMAP_PATHS.filter((p) => !routes.has(p)), []);
  });

  it("lists no excluded page and no duplicates", () => {
    assert.equal(listed.size, SITEMAP_PATHS.length);
    assert.deepEqual(SITEMAP_PATHS.filter((p) => p in NOT_IN_SITEMAP), []);
  });
});
