import twilio from "twilio";

export type TwilioSignatureResult = { ok: true } | { ok: false; status: 403 | 503 };

/**
 * Twilio HMAC-SHA1 over the full public URL plus sorted POST params.
 * A missing auth token fails closed (503) and does not validate anything.
 */
export function checkTwilioSignature(input: {
  authToken: string | null | undefined;
  signature: string | null;
  url: string;
  params: Record<string, string>;
}): TwilioSignatureResult {
  const authToken = input.authToken?.trim() ?? "";
  if (!authToken) {
    return { ok: false, status: 503 };
  }

  const signature = input.signature?.trim() ?? "";
  if (!signature) {
    return { ok: false, status: 403 };
  }

  const valid = twilio.validateRequest(authToken, signature, input.url, input.params);
  if (!valid) {
    return { ok: false, status: 403 };
  }
  return { ok: true };
}

/** Public URL Twilio signed: forwarded proto and host when a proxy sits in front. */
export function publicWebhookUrl(request: {
  url: string;
  headers: { get(name: string): string | null };
}): string {
  const requestUrl = new URL(request.url);
  const proto = firstHeaderValue(request.headers.get("x-forwarded-proto"));
  const host =
    firstHeaderValue(request.headers.get("x-forwarded-host")) ??
    firstHeaderValue(request.headers.get("host"));
  if (proto && host) {
    return `${proto}://${host}${requestUrl.pathname}${requestUrl.search}`;
  }
  return `${requestUrl.origin}${requestUrl.pathname}${requestUrl.search}`;
}

function firstHeaderValue(value: string | null): string | null {
  if (!value) {
    return null;
  }
  const part = value.split(",")[0]?.trim() ?? "";
  return part || null;
}
