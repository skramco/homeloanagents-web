import { createHash } from "node:crypto";
import { parseCallerPhoneFromSipHeaders } from "./verifyXaiWebhook";

export type ParsedCallEndedPayload = {
  callId: string;
  callIdDerived: boolean;
  phone: string | null;
  email: string | null;
  name: string | null;
  /** Short call summary from the voice agent (not a raw transcript). */
  callSummary: string | null;
};

type EmailSource =
  | "email_field"
  | "email_spoken_normalized"
  | "email_confirmed_line"
  | "email_summary_single"
  | "email_missing";

type FlatCallEndedBody = {
  call_id?: string | null;
  phone?: string | null;
  email?: string | null;
  name?: string | null;
  transcript?: string | null;
};

type WrappedCallEndedBody = {
  type?: string;
  data?: {
    call_id?: string | null;
    phone?: string | null;
    email?: string | null;
    name?: string | null;
    transcript?: string | null;
    sip_headers?: { name: string; value: string }[];
  };
};

const PLACEHOLDER_CALL_IDS = new Set([
  "",
  "unknown",
  "n/a",
  "na",
  "none",
  "null",
  "undefined",
  "placeholder",
  "-",
  "0",
]);

/** `now` is accepted so callers can pass a clock, and ignored so retries hash the same body. */
export function parseCallEndedPayload(
  body: unknown,
  options?: { now?: Date },
): ParsedCallEndedPayload | null {
  void options;

  if (!body || typeof body !== "object") {
    return null;
  }

  const wrapped = body as WrappedCallEndedBody;
  const flat = body as FlatCallEndedBody;

  let callIdRaw: string | null | undefined;
  let phone: string | null = null;
  let emailRaw: string | null | undefined;
  let name: string | null = null;
  let callSummary: string | null = null;

  const isWrapped =
    wrapped.type === "realtime.call.ended" &&
    wrapped.data &&
    typeof wrapped.data === "object";

  if (isWrapped) {
    callIdRaw = wrapped.data!.call_id;
    phone = wrapped.data!.phone?.trim() || parseCallerPhoneFromSipHeaders(wrapped.data!.sip_headers) || null;
    emailRaw = wrapped.data!.email;
    name = wrapped.data!.name?.trim() || null;
    callSummary = wrapped.data!.transcript?.trim() || null;
  } else if (isFlatCallEndedBody(flat)) {
    callIdRaw = flat.call_id;
    phone = flat.phone?.trim() || null;
    emailRaw = flat.email;
    name = flat.name?.trim() || null;
    callSummary = flat.transcript?.trim() || null;
  } else {
    return null;
  }

  const emailResult = resolveEmail(emailRaw, callSummary);
  const email = emailResult.email;
  console.info("call_ended email source", { email_source: emailResult.source });

  const explicitId = callIdRaw?.trim() ?? "";
  const rawWasPlaceholder = isPlaceholderCallId(explicitId);
  let callIdDerived = false;
  let callId = explicitId;
  if (rawWasPlaceholder) {
    callId = deriveCallId({ email, phone, name, callSummary });
    callIdDerived = true;
    console.info("call_ended derived call_id", {
      call_id_derived: true,
      raw_was_placeholder: explicitId.length > 0,
    });
  }

  return {
    callId,
    callIdDerived,
    phone,
    email,
    name,
    callSummary,
  };
}

function isFlatCallEndedBody(body: FlatCallEndedBody): boolean {
  const keys = ["call_id", "phone", "email", "name", "transcript"] as const;
  return keys.some((key) => key in body);
}

function isPlaceholderCallId(value: string): boolean {
  return PLACEHOLDER_CALL_IDS.has(value.trim().toLowerCase());
}

export function deriveCallId(input: {
  email: string | null;
  phone: string | null;
  name: string | null;
  callSummary: string | null;
}): string {
  const digits = (input.phone ?? "").replace(/\D/g, "");
  const phoneLast10 = digits.slice(-10);
  const canonical = JSON.stringify([
    phoneLast10,
    input.email ?? "",
    (input.name ?? "").trim(),
    input.callSummary ?? "",
  ]);
  const hash = createHash("sha256").update(canonical, "utf8").digest("hex");
  return `derived_${hash}`;
}

function resolveEmail(
  emailRaw: string | null | undefined,
  callSummary: string | null,
): { email: string | null; source: EmailSource } {
  const fromField = normalizeEmail(emailRaw);
  if (fromField.email) {
    return {
      email: fromField.email,
      source: fromField.spoken ? "email_spoken_normalized" : "email_field",
    };
  }

  if (callSummary) {
    const confirmed = emailFromConfirmedLine(callSummary);
    if (confirmed) {
      return { email: confirmed, source: "email_confirmed_line" };
    }
    const found = collectDistinctEmails(callSummary);
    if (found.length === 1) {
      return { email: found[0], source: "email_summary_single" };
    }
  }

  return { email: null, source: "email_missing" };
}

function emailFromConfirmedLine(text: string): string | null {
  const match = text.match(/confirmed email:\s*([^\n]+)/i);
  if (!match) {
    return null;
  }
  const found = collectDistinctEmails(match[1]);
  return found[0] ?? null;
}

function collectDistinctEmails(text: string): string[] {
  const spoken = applySpokenEmailTokens(text.toLowerCase());
  const matches = spoken.match(
    /[a-z0-9][a-z0-9._%+-]*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+/g,
  );
  const unique = new Set<string>();
  for (const match of matches ?? []) {
    const normalized = normalizeEmail(match);
    if (normalized.email) {
      unique.add(normalized.email);
    }
  }
  return [...unique];
}

/** Same confirmed-address check the call-ended parser uses for stored and spoken emails. */
export function normalizeConfirmedEmail(value: string | null | undefined): string | null {
  return normalizeEmail(value).email;
}

function normalizeEmail(value: string | null | undefined): { email: string | null; spoken: boolean } {
  if (!value || !value.trim()) {
    return { email: null, spoken: false };
  }
  const collapsed = value.trim().toLowerCase().replace(/\s+/g, " ");
  const spoken = /\sat\s/.test(collapsed) || /\sdot\s/.test(collapsed);
  const candidate = (spoken ? applySpokenEmailTokens(collapsed) : collapsed).replace(/\s+/g, "");
  if (!isValidEmail(candidate)) {
    return { email: null, spoken };
  }
  return { email: candidate, spoken };
}

function applySpokenEmailTokens(value: string): string {
  return value.replace(/\sdot\s/g, ".").replace(/\sat\s/g, "@");
}

function isValidEmail(value: string): boolean {
  const at = value.indexOf("@");
  if (at <= 0 || at !== value.lastIndexOf("@")) {
    return false;
  }
  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (!local || !domain.includes(".")) {
    return false;
  }
  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) {
    return false;
  }
  return true;
}
