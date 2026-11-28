import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isFeeCopyConfirmed } from "./feeExampleConfig";

function atPacific(dateTime: string): Date {
  return new Date(dateTime);
}

describe("isFeeCopyConfirmed", () => {
  it("returns true on the confirmed Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-11-27T12:00:00-08:00")), true);
  });

  it("returns true on Saturday when confirmedDate is the preceding Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-11-28T12:00:00-08:00")), true);
  });

  it("returns true on Sunday when confirmedDate is the preceding Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-11-29T12:00:00-08:00")), true);
  });

  it("returns false on Monday after the confirmed Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-11-30T12:00:00-08:00")), false);
  });

  it("returns false on Saturday when confirmedDate is an older Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-05T12:00:00-08:00")), false);
  });
});
