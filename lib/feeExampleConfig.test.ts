import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isFeeCopyConfirmed } from "./feeExampleConfig";

function atPacific(dateTime: string): Date {
  return new Date(dateTime);
}

describe("isFeeCopyConfirmed", () => {
  it("returns true on the confirmed Monday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-11-30T12:00:00-08:00")), true);
  });

  it("returns false on the Saturday before the confirmed Monday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-11-28T12:00:00-08:00")), false);
  });

  it("returns false on the Sunday before the confirmed Monday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-11-29T12:00:00-08:00")), false);
  });

  it("returns false on Tuesday after the confirmed Monday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-01T12:00:00-08:00")), false);
  });

  it("returns false on Saturday when confirmedDate is an older Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-05T12:00:00-08:00")), false);
  });
});
