import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { UFF_CONSUMER_PHONE_E164 } from "../constants";
import { deriveCallId, parseCallEndedPayload } from "./parseCallEndedPayload";

describe("parseCallEndedPayload", () => {
  const fixedNow = new Date("2026-11-26T15:00:00.000Z");
  const laterNow = new Date("2026-11-27T18:00:00.000Z");

  it("accepts xAI Builder flat JSON", () => {
    const parsed = parseCallEndedPayload(
      {
        call_id: "call-abc",
        phone: UFF_CONSUMER_PHONE_E164,
        name: "Alex",
        email: "alex@example.com",
        transcript: "Discussed refinance goals and document list.",
      },
      { now: fixedNow },
    );
    assert(parsed);
    assert.equal(parsed.callId, "call-abc");
    assert.equal(parsed.callIdDerived, false);
    assert.equal(parsed.callSummary, "Discussed refinance goals and document list.");
  });

  it("accepts wrapped realtime.call.ended events", () => {
    const parsed = parseCallEndedPayload({
      type: "realtime.call.ended",
      data: {
        call_id: "uuid-1",
        email: "Borrower@Example.com",
        transcript: "Agent summary here.",
      },
    });
    assert(parsed);
    assert.equal(parsed.callId, "uuid-1");
    assert.equal(parsed.callIdDerived, false);
    assert.equal(parsed.email, "borrower@example.com");
  });

  it("derives a stable id when call_id is missing", () => {
    const body = {
      phone: UFF_CONSUMER_PHONE_E164,
      email: "alex@example.com",
      name: "Alex",
      transcript: "Summary",
    };
    const parsed = parseCallEndedPayload(body, { now: fixedNow });
    assert(parsed);
    assert.equal(parsed.callIdDerived, true);
    assert.equal(
      parsed.callId,
      deriveCallId({
        email: "alex@example.com",
        phone: UFF_CONSUMER_PHONE_E164,
        name: "Alex",
        callSummary: "Summary",
      }),
    );
    assert.equal(parsed.callId.startsWith("derived_"), true);
    assert.equal(parsed.callId.includes("unknown"), false);
  });

  it("derives when call_id is empty", () => {
    const parsed = parseCallEndedPayload({
      call_id: "   ",
      phone: UFF_CONSUMER_PHONE_E164,
      transcript: "Empty id summary",
    });
    assert(parsed);
    assert.equal(parsed.callIdDerived, true);
    assert.equal(parsed.callId.startsWith("derived_"), true);
  });

  it("treats placeholder call_ids as missing", () => {
    for (const callId of ["unknown", "Unknown", "n/a", "none", "null"]) {
      const parsed = parseCallEndedPayload({
        call_id: callId,
        phone: UFF_CONSUMER_PHONE_E164,
        transcript: `Placeholder ${callId}`,
      });
      assert(parsed);
      assert.equal(parsed.callIdDerived, true);
      assert.equal(parsed.callId === callId, false);
      assert.equal(parsed.callId.toLowerCase().includes("unknown"), false);
      assert.equal(parsed.callId.startsWith("derived_"), true);
    }
  });

  it("derives different ids for same phone and different transcripts", () => {
    const first = parseCallEndedPayload(
      {
        call_id: "unknown",
        phone: UFF_CONSUMER_PHONE_E164,
        transcript: "Caller mentioned tea.",
      },
      { now: fixedNow },
    );
    const second = parseCallEndedPayload(
      {
        call_id: "unknown",
        phone: UFF_CONSUMER_PHONE_E164,
        transcript: "Caller asked about documents.",
      },
      { now: fixedNow },
    );
    assert(first);
    assert(second);
    assert.equal(first.email, null);
    assert.equal(second.email, null);
    assert.notEqual(first.callId, second.callId);
  });

  it("derives the same id when the same payload is retried", () => {
    const body = {
      call_id: "unknown",
      phone: UFF_CONSUMER_PHONE_E164,
      name: "Alex",
      transcript: "Same summary on retry.",
    };
    const first = parseCallEndedPayload(body, { now: fixedNow });
    const second = parseCallEndedPayload(body, { now: laterNow });
    const third = parseCallEndedPayload(body);
    assert(first);
    assert(second);
    assert(third);
    assert.equal(first.callId, second.callId);
    assert.equal(second.callId, third.callId);
  });

  it("keeps a real call id", () => {
    const parsed = parseCallEndedPayload({
      call_id: "call-abc",
      phone: UFF_CONSUMER_PHONE_E164,
      transcript: "Kept id.",
    });
    assert(parsed);
    assert.equal(parsed.callId, "call-abc");
    assert.equal(parsed.callIdDerived, false);
  });

  it("normalizes spoken email forms", () => {
    const cases: Array<[string, string]> = [
      ["Name@Example.COM", "name@example.com"],
      ["name at example dot com", "name@example.com"],
      ["name at example.com", "name@example.com"],
      ["name at example dot co dot uk", "name@example.co.uk"],
      ["  Name AT Example DOT COM  ", "name@example.com"],
    ];
    for (const [raw, expected] of cases) {
      const parsed = parseCallEndedPayload({
        call_id: "call-abc",
        email: raw,
      });
      assert(parsed);
      assert.equal(parsed.email, expected);
    }
  });

  it("returns null when the email field has no address", () => {
    const parsed = parseCallEndedPayload({
      call_id: "call-abc",
      email: "example.com",
      transcript: "No address in this summary.",
    });
    assert(parsed);
    assert.equal(parsed.email, null);

    const empty = parseCallEndedPayload({
      call_id: "call-abc",
      email: "   ",
      transcript: "Still no address.",
    });
    assert(empty);
    assert.equal(empty.email, null);
  });

  it("fills email from a confirmed line when the field is empty", () => {
    const parsed = parseCallEndedPayload({
      call_id: "call-abc",
      email: "",
      transcript: "Discussed documents. Confirmed email: name@example.com",
    });
    assert(parsed);
    assert.equal(parsed.email, "name@example.com");
  });

  it("fills email from a spoken confirmed line", () => {
    const parsed = parseCallEndedPayload({
      type: "realtime.call.ended",
      data: {
        call_id: "call-wrap",
        transcript: "Confirmed email: name at example dot com. Ready for the recap.",
      },
    });
    assert(parsed);
    assert.equal(parsed.email, "name@example.com");
    assert.equal(parsed.callId, "call-wrap");
  });

  it("leaves email null when the transcript has two different addresses", () => {
    const parsed = parseCallEndedPayload({
      call_id: "call-abc",
      transcript: "One note listed name@example.com and another listed other@example.com.",
    });
    assert(parsed);
    assert.equal(parsed.email, null);
  });

  it("rejects unknown shapes", () => {
    assert.equal(parseCallEndedPayload({ type: "other.event" }), null);
    assert.equal(parseCallEndedPayload({}), null);
  });
});
