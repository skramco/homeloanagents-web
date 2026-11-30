import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EMPTY_TWIML,
  buildInboundSmsEmail,
  isOptOutKeyword,
  matchLeadByPhone,
  parseMediaUrls,
  receiveInboundSms,
  type InboundSmsInsert,
  type LeadCandidate,
  type ReceiveInboundDeps,
} from "./inboundSms";

const FROM = "+14155550100";
const TO = "+14175243687";
const NOW = new Date("2026-11-30T16:27:00.000Z");

function baseParams(overrides: Record<string, string> = {}): Record<string, string> {
  return {
    MessageSid: "SM123",
    From: FROM,
    To: TO,
    Body: "Can someone look at my file?",
    NumMedia: "0",
    ...overrides,
  };
}

function harness(options?: {
  lead?: LeadCandidate | null;
  failEmail?: boolean;
  failInsert?: boolean;
}) {
  const rows = new Map<string, InboundSmsInsert>();
  const emails: { subject: string; text: string }[] = [];
  const errors: string[] = [];
  const deps: ReceiveInboundDeps = {
    findLead: async () => options?.lead ?? null,
    insert: async (row) => {
      if (options?.failInsert) {
        throw new Error("db down");
      }
      if (rows.has(row.message_sid)) {
        return "duplicate";
      }
      rows.set(row.message_sid, row);
      return "inserted";
    },
    sendEmail: async (message) => {
      if (options?.failEmail) {
        throw new Error("resend down");
      }
      emails.push(message);
    },
    logError: (message) => {
      errors.push(message);
    },
  };
  return { rows, emails, errors, deps };
}

describe("isOptOutKeyword", () => {
  it("matches Twilio opt-out keywords case-insensitively after trim", () => {
    for (const word of ["STOP", "stop", "  StopAll ", "unsubscribe", "CANCEL", "end", "Quit", "START", "Unstop", "HELP", "info"]) {
      assert.equal(isOptOutKeyword(word), true, word);
    }
    assert.equal(isOptOutKeyword("stop please"), false);
    assert.equal(isOptOutKeyword("hello"), false);
    assert.equal(isOptOutKeyword(""), false);
  });
});

describe("receiveInboundSms keywords", () => {
  it("saves opt-out keywords and skips the email", async () => {
    const { rows, emails, deps } = harness();
    const result = await receiveInboundSms(baseParams({ Body: " STOP " }), deps, NOW);
    assert.equal(result.status, 200);
    assert.equal(result.emailed, false);
    assert.equal(result.twiml, EMPTY_TWIML);
    assert.equal(rows.size, 1);
    assert.equal(rows.get("SM123")?.body, " STOP ");
    assert.equal(emails.length, 0);
  });

  it("emails a normal message", async () => {
    const lead: LeadCandidate = {
      id: "lead-1",
      phone: "(415) 555-0100",
      name: "Alex Rivera",
      email: "alex@example.com",
      created_at: "2026-11-01T00:00:00.000Z",
    };
    const { rows, emails, deps } = harness({ lead });
    const result = await receiveInboundSms(
      baseParams({ NumMedia: "1", MediaUrl0: "https://example.com/photo.jpg" }),
      deps,
      NOW,
    );
    assert.equal(result.status, 200);
    assert.equal(result.emailed, true);
    assert.equal(rows.get("SM123")?.lead_id, "lead-1");
    assert.deepEqual(rows.get("SM123")?.media_urls, ["https://example.com/photo.jpg"]);
    assert.equal(emails.length, 1);
    assert.equal(emails[0]?.subject, "New text from 0100");
    assert.match(emails[0]?.text ?? "", /From: \+14155550100/);
    assert.match(emails[0]?.text ?? "", /Lead: Alex Rivera, alex@example.com/);
    assert.match(emails[0]?.text ?? "", /Can someone look at my file\?/);
    assert.match(emails[0]?.text ?? "", /Received: Nov 30, 2026, 8:27 AM PST/);
    assert.match(emails[0]?.text ?? "", /https:\/\/example.com\/photo.jpg/);
    assert.equal(emails[0]?.text.includes("\u2014"), false);
    assert.equal(emails[0]?.text.includes("\u2013"), false);
    assert.equal(emails[0]?.subject.includes("\u2014"), false);
  });

  it("still returns empty TwiML when the email send fails", async () => {
    const { rows, emails, errors, deps } = harness({ failEmail: true });
    const result = await receiveInboundSms(baseParams(), deps, NOW);
    assert.equal(result.status, 200);
    assert.equal(result.emailed, false);
    assert.equal(result.twiml, EMPTY_TWIML);
    assert.equal(rows.size, 1);
    assert.equal(emails.length, 0);
    assert.deepEqual(errors, ["inbound sms email failed"]);
  });
});

describe("receiveInboundSms idempotency", () => {
  it("stores one row and sends one email when the same MessageSid is posted twice", async () => {
    const { rows, emails, deps } = harness();
    const first = await receiveInboundSms(baseParams(), deps, NOW);
    const second = await receiveInboundSms(baseParams({ Body: "retry" }), deps, NOW);
    assert.equal(first.status, 200);
    assert.equal(first.emailed, true);
    assert.equal(first.duplicate, false);
    assert.equal(second.status, 200);
    assert.equal(second.duplicate, true);
    assert.equal(second.emailed, false);
    assert.equal(second.twiml, EMPTY_TWIML);
    assert.equal(rows.size, 1);
    assert.equal(rows.get("SM123")?.body, "Can someone look at my file?");
    assert.equal(emails.length, 1);
  });

  it("does not email when the insert fails", async () => {
    const { emails, deps } = harness({ failInsert: true });
    const result = await receiveInboundSms(baseParams(), deps, NOW);
    assert.equal(result.status, 500);
    assert.equal(result.emailed, false);
    assert.equal(emails.length, 0);
  });
});

describe("matchLeadByPhone", () => {
  it("matches a normalized E.164 number and keeps the newest lead", () => {
    const older: LeadCandidate = {
      id: "older",
      phone: "+14155550100",
      name: "Older",
      email: "older@example.com",
      created_at: "2026-10-01T00:00:00.000Z",
    };
    const newer: LeadCandidate = {
      id: "newer",
      phone: "415-555-0100",
      name: "Newer",
      email: "newer@example.com",
      created_at: "2026-11-01T00:00:00.000Z",
    };
    const other: LeadCandidate = {
      id: "other",
      phone: "+14155550199",
      name: "Other",
      email: "other@example.com",
      created_at: "2026-12-01T00:00:00.000Z",
    };
    assert.equal(matchLeadByPhone("+1 (415) 555-0100", [older, other, newer])?.id, "newer");
    assert.equal(matchLeadByPhone("+14155550999", [older, newer]), null);
  });
});

describe("parseMediaUrls", () => {
  it("collects MediaUrl0 through N when NumMedia is set", () => {
    assert.deepEqual(
      parseMediaUrls({
        NumMedia: "2",
        MediaUrl0: "https://example.com/a",
        MediaUrl1: " https://example.com/b ",
      }),
      ["https://example.com/a", "https://example.com/b"],
    );
    assert.deepEqual(parseMediaUrls({ NumMedia: "0", MediaUrl0: "https://example.com/a" }), []);
  });
});

describe("buildInboundSmsEmail", () => {
  it("omits a lead line value when nobody matched", () => {
    const email = buildInboundSmsEmail({
      fromPhone: "555",
      lead: null,
      body: "Hi",
      receivedAt: NOW,
      mediaUrls: [],
    });
    assert.equal(email.subject, "New text from 555");
    assert.match(email.text, /Lead: none/);
    assert.equal(email.text.includes("Media:"), false);
  });
});
