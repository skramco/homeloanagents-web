import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loansForCaller } from "./existingLoan";

const loans = [
  { vestaLoanId: "a", borrowers: [{ emailAddress: "Alice@Example.com", phoneNumbers: [{ number: "(415) 555-0101" }] }] },
  { vestaLoanId: "b", borrowers: [{ emailAddress: "bob@example.com", phoneNumbers: [] }] },
  { vestaLoanId: "c", borrowers: null },
];

describe("loansForCaller", () => {
  it("matches the phone on a loan", () => {
    assert.deepEqual(loansForCaller("+1 415 555 0101", null, loans), ["a"]);
  });
  it("matches the email on a loan, any case", () => {
    assert.deepEqual(loansForCaller(null, "BOB@example.com", loans), ["b"]);
  });
  it("a new caller matches nothing", () => {
    assert.deepEqual(loansForCaller("+13125550000", "new@example.com", loans), []);
    assert.deepEqual(loansForCaller(null, null, loans), []);
  });
});
