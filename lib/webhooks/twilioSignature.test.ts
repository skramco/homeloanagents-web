import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { describe, it } from "node:test";
import { checkTwilioSignature, publicWebhookUrl } from "./twilioSignature";

const TOKEN = "unit-test-token";
const URL = "https://homeloanagents.com/api/twilio/inbound-sms";
const PARAMS = {
  Body: "Hello there",
  From: "+14155550100",
  MessageSid: "SM123",
  To: "+14175243687",
};

function sign(url: string, params: Record<string, string>, token: string): string {
  const data = Object.keys(params)
    .sort()
    .reduce((acc, key) => acc + key + params[key], url);
  return createHmac("sha1", token).update(Buffer.from(data, "utf-8")).digest("base64");
}

describe("checkTwilioSignature", () => {
  it("accepts a valid HMAC-SHA1 signature over the public URL and sorted params", () => {
    const result = checkTwilioSignature({
      authToken: TOKEN,
      signature: sign(URL, PARAMS, TOKEN),
      url: URL,
      params: PARAMS,
    });
    assert.deepEqual(result, { ok: true });
  });

  it("rejects an invalid signature", () => {
    const result = checkTwilioSignature({
      authToken: TOKEN,
      signature: sign(URL, PARAMS, "other-token"),
      url: URL,
      params: PARAMS,
    });
    assert.deepEqual(result, { ok: false, status: 403 });
  });

  it("rejects a missing signature", () => {
    const result = checkTwilioSignature({
      authToken: TOKEN,
      signature: null,
      url: URL,
      params: PARAMS,
    });
    assert.deepEqual(result, { ok: false, status: 403 });
  });

  it("fails closed when the auth token is missing", () => {
    const signature = sign(URL, PARAMS, TOKEN);
    for (const authToken of [undefined, null, "", "   "]) {
      const result = checkTwilioSignature({
        authToken,
        signature,
        url: URL,
        params: PARAMS,
      });
      assert.deepEqual(result, { ok: false, status: 503 });
    }
  });
});

describe("publicWebhookUrl", () => {
  it("uses the forwarded public host and path", () => {
    const url = publicWebhookUrl({
      url: "http://internal.local/api/twilio/inbound-sms?x=1",
      headers: {
        get(name: string) {
          if (name === "x-forwarded-proto") return "https";
          if (name === "x-forwarded-host") return "homeloanagents.com, internal.local";
          return null;
        },
      },
    });
    assert.equal(url, "https://homeloanagents.com/api/twilio/inbound-sms?x=1");
  });
});
