import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { phoneLast10, resolveRecapEmail, type ResolveRecapEmailInput } from "./resolveRecapEmail";

const CURRENT = "current-call";

function resolve(overrides: Partial<ResolveRecapEmailInput> & Pick<ResolveRecapEmailInput, "phone">) {
  return resolveRecapEmail({
    capturedEmail: null,
    currentCallId: CURRENT,
    callLeads: [],
    borrowerProfiles: [],
    ...overrides,
  });
}

describe("phoneLast10", () => {
  it("treats 11-digit values starting with 1 and formatted 10-digit values as the same key", () => {
    const expected = "4155550100";
    for (const phone of [
      "4155550100",
      "14155550100",
      "+1 (415) 555-0100",
      "+14155550100",
      "415-555-0100",
      "(415) 555-0100",
      "415 555 0100",
      "1-415-555-0100",
    ]) {
      assert.equal(phoneLast10(phone), expected, phone);
    }
  });

  it("rejects missing, short, and non-NANP lengths", () => {
    assert.equal(phoneLast10(null), null);
    assert.equal(phoneLast10(""), null);
    assert.equal(phoneLast10("abc"), null);
    assert.equal(phoneLast10("555-0100"), null);
    assert.equal(phoneLast10("24155550100"), null);
    assert.equal(phoneLast10("141555550100"), null);
  });
});

describe("resolveRecapEmail", () => {
  it("resolves one email when two prior call leads share it", () => {
    const result = resolve({
      phone: "4155550100",
      callLeads: [
        { callId: "nov-27-a", phone: "(415) 555-0100", email: "Jane@Example.com" },
        { callId: "nov-27-b", phone: "1-415-555-0100", email: "jane at example dot com" },
      ],
    });

    assert.equal(result.path, "phone_match");
    assert.equal(result.email, "jane@example.com");
    assert.equal(result.source, "call_leads");
    assert.equal(result.matchCount, 2);
    assert.equal(result.distinctEmailCount, 1);
    assert.equal(result.phoneLast4, "0100");
  });

  it("does not send when two prior call leads have different emails", () => {
    const result = resolve({
      phone: "+1 (415) 555-0100",
      callLeads: [
        { callId: "a", phone: "415-555-0100", email: "one@example.com" },
        { callId: "b", phone: "4155550100", email: "two@example.com" },
      ],
    });

    assert.equal(result.path, "phone_match_ambiguous");
    assert.equal(result.email, null);
    assert.equal(result.source, null);
    assert.equal(result.distinctEmailCount, 2);
    assert.equal(result.matchCount, 2);
  });

  it("does not send when a call lead and a borrower profile disagree", () => {
    const result = resolve({
      phone: "4155550100",
      callLeads: [{ callId: "a", phone: "(415) 555-0100", email: "lead@example.com" }],
      borrowerProfiles: [{ phone: "+1 415 555 0100", email: "profile@example.com" }],
    });

    assert.equal(result.path, "phone_match_ambiguous");
    assert.equal(result.email, null);
    assert.equal(result.distinctEmailCount, 2);
  });

  it("reports both when the same email is on a call lead and a borrower profile", () => {
    const result = resolve({
      phone: "4155550100",
      callLeads: [{ callId: "a", phone: "415-555-0100", email: "Same@Example.com" }],
      borrowerProfiles: [{ phone: "14155550100", email: "same@example.com" }],
    });

    assert.equal(result.path, "phone_match");
    assert.equal(result.email, "same@example.com");
    assert.equal(result.source, "both");
    assert.equal(result.distinctEmailCount, 1);
  });

  it("matches a borrower profile when no call lead has an email", () => {
    const result = resolve({
      phone: "(415) 555-0100",
      borrowerProfiles: [{ phone: "415.555.0100", email: "profile@example.com" }],
    });

    assert.equal(result.path, "phone_match");
    assert.equal(result.email, "profile@example.com");
    assert.equal(result.source, "borrower_profiles");
  });

  it("returns phone_match_none when no last-10 match exists", () => {
    const result = resolve({
      phone: "4155550100",
      callLeads: [{ callId: "other", phone: "4155550199", email: "other@example.com" }],
      borrowerProfiles: [{ phone: "2125550100", email: "ny@example.com" }],
    });

    assert.equal(result.path, "phone_match_none");
    assert.equal(result.email, null);
    assert.equal(result.matchCount, 0);
    assert.equal(result.distinctEmailCount, 0);
  });

  it("returns phone_match_none when matching rows have no valid email", () => {
    const result = resolve({
      phone: "4155550100",
      callLeads: [{ callId: "a", phone: "4155550100", email: "not-an-email" }],
      borrowerProfiles: [{ phone: "415-555-0100", email: "missing-dot@localhost" }],
    });

    assert.equal(result.path, "phone_match_none");
    assert.equal(result.email, null);
    assert.equal(result.matchCount, 2);
    assert.equal(result.distinctEmailCount, 0);
  });

  it("returns phone_missing_or_invalid when the phone is missing or too short", () => {
    for (const phone of [null, "", "   ", "555-0100", "abc", "24155550100"]) {
      const result = resolve({ phone });
      assert.equal(result.path, "phone_missing_or_invalid", String(phone));
      assert.equal(result.email, null);
      assert.equal(result.matchCount, 0);
    }
  });

  it("treats 11-digit numbers starting with 1 as the same last 10", () => {
    const fromEleven = resolve({
      phone: "14155550100",
      callLeads: [{ callId: "prior", phone: "4155550100", email: "prior@example.com" }],
    });
    const fromTen = resolve({
      phone: "4155550100",
      callLeads: [{ callId: "prior", phone: "+1 (415) 555-0100", email: "prior@example.com" }],
    });

    assert.equal(fromEleven.path, "phone_match");
    assert.equal(fromEleven.email, "prior@example.com");
    assert.equal(fromTen.path, "phone_match");
    assert.equal(fromTen.email, "prior@example.com");
  });

  it("keeps a captured email and does not use phone matches", () => {
    const result = resolve({
      capturedEmail: "kept@example.com",
      phone: "+1 (415) 555-0100",
      callLeads: [
        { callId: "a", phone: "4155550100", email: "one@example.com" },
        { callId: "b", phone: "4155550100", email: "two@example.com" },
      ],
      borrowerProfiles: [{ phone: "4155550100", email: "three@example.com" }],
    });

    assert.equal(result.path, "captured");
    assert.equal(result.email, "kept@example.com");
    assert.equal(result.source, null);
    assert.equal(result.matchCount, 0);
    assert.equal(result.distinctEmailCount, 0);
  });

  it("matches phones that differ only by formatting", () => {
    const priorFormats = ["+1 (415) 555-0100", "+14155550100", "415-555-0100", "(415) 555-0100", "415 555 0100"];
    for (const priorPhone of priorFormats) {
      const result = resolve({
        phone: "1 415.555.0100",
        callLeads: [{ callId: "prior", phone: priorPhone, email: "prior@example.com" }],
      });
      assert.equal(result.path, "phone_match", priorPhone);
      assert.equal(result.email, "prior@example.com");
    }
  });

  it("does not count the current row empty email as a second person", () => {
    const result = resolve({
      phone: "(415) 555-0100",
      callLeads: [
        { callId: CURRENT, phone: "+1 (415) 555-0100", email: "" },
        { callId: CURRENT, phone: "4155550100", email: null },
        { callId: "prior", phone: "415-555-0100", email: "prior@example.com" },
      ],
    });

    assert.equal(result.path, "phone_match");
    assert.equal(result.email, "prior@example.com");
    assert.equal(result.source, "call_leads");
    assert.equal(result.matchCount, 1);
    assert.equal(result.distinctEmailCount, 1);
  });

  it("does not use the current row as its own email match", () => {
    const result = resolve({
      phone: "4155550100",
      callLeads: [{ callId: CURRENT, phone: "4155550100", email: "self@example.com" }],
    });

    assert.equal(result.path, "phone_match_none");
    assert.equal(result.email, null);
    assert.equal(result.matchCount, 0);
  });

  it("drops an invalid stored email so one valid address still matches", () => {
    const result = resolve({
      phone: "4155550100",
      callLeads: [
        { callId: "a", phone: "4155550100", email: "not-an-email" },
        { callId: "b", phone: "(415) 555-0100", email: "valid@example.com" },
      ],
    });

    assert.equal(result.path, "phone_match");
    assert.equal(result.email, "valid@example.com");
    assert.equal(result.distinctEmailCount, 1);
    assert.equal(result.matchCount, 2);
  });
});
