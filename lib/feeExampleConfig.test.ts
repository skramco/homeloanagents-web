import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isFeeCopyConfirmed } from "./feeExampleConfig";

function atPacific(dateTime: string): Date {
  return new Date(dateTime);
}

describe("isFeeCopyConfirmed", () => {
  it("returns true on the confirmed Wednesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-02T12:00:00-08:00")), true);
  });

  it("returns false on the Tuesday before the confirmed Wednesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-01T12:00:00-08:00")), false);
  });

  it("returns false on Thursday after the confirmed Wednesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-03T12:00:00-08:00")), false);
  });

  it("returns false on Saturday when confirmedDate is an older weekday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-05T12:00:00-08:00")), false);
  });
});
