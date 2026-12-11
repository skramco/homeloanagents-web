import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isFeeCopyConfirmed } from "./feeExampleConfig";

function atPacific(dateTime: string): Date {
  return new Date(dateTime);
}

describe("isFeeCopyConfirmed", () => {
  it("returns true on the confirmed Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-11T12:00:00-08:00")), true);
  });

  it("returns true on the Saturday after the confirmed Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-12T12:00:00-08:00")), true);
  });

  it("returns true on the Sunday after the confirmed Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-13T12:00:00-08:00")), true);
  });

  it("returns false on the Thursday before the confirmed Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-10T12:00:00-08:00")), false);
  });

  it("returns false on the Monday after the confirmed Friday", () => {
    assert.equal(isFeeCopyConfirmed(atPacific("2026-12-14T12:00:00-08:00")), false);
  });
});
