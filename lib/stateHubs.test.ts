import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  filterLiveStateHubs,
  getLiveStateHubs,
  getStateHub,
  liveStateSlugs,
  MORTGAGE_INDEX_PATH,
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

  it("uses production canonical paths", () => {
    assert.equal(MORTGAGE_INDEX_PATH, "/mortgage");
    for (const hub of getLiveStateHubs()) {
      assert.equal(hub.canonicalPath, `/mortgage/${hub.slug}`);
      assert.equal(hub.canonicalPath.includes("netlify.app"), false);
      assert.equal(hub.canonicalPath.startsWith("http"), false);
    }
  });
});
