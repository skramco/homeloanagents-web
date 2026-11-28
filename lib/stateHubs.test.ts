import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  filterLiveStateHubs,
  getLiveStateHubs,
  getStateHub,
  liveStateSlugs,
  MORTGAGE_INDEX_PATH,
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
});
