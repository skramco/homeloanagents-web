import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isFeeCopyConfirmed } from "./feeExampleConfig";

function atPacific(dateTime: string): Date {
  return new Date(dateTime);
}

describe("isFeeCopyConfirmed", () => {
  it("returns true on the confirmed Wednesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-16T12:00:00-08:00")), true);
  });

  it("returns false on the Tuesday before the confirmed Wednesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-15T12:00:00-08:00")), false);
  });

  it("returns false on the Thursday after the confirmed Wednesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-17T12:00:00-08:00")), false);
  });

  it("returns false on the Saturday after the confirmed Wednesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-19T12:00:00-08:00")), false);
  });

  it("returns false on the Sunday after the confirmed Wednesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-20T12:00:00-08:00")), false);
  });
});
