import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isFeeCopyConfirmed } from "./feeExampleConfig";

function atPacific(dateTime: string): Date {
  return new Date(dateTime);
}

describe("isFeeCopyConfirmed", () => {
  it("returns true on the confirmed Tuesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-08T12:00:00-08:00")), true);
  });

  it("returns false on the Monday before the confirmed Tuesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-07T12:00:00-08:00")), false);
  });

  it("returns false on the Wednesday after the confirmed Tuesday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-09T12:00:00-08:00")), false);
  });

  it("returns false on the Saturday after a Tuesday confirmation", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-12T12:00:00-08:00")), false);
  });

  it("returns false on the Sunday after a Tuesday confirmation", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-13T12:00:00-08:00")), false);
  });
});
