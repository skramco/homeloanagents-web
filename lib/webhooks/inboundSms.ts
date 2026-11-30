export const INBOUND_SMS_FROM = "HomeLoanAgents <notifications@mail.homeloanagents.com>";
export const INBOUND_SMS_TO = "support@homeloanagents.com";

export const EMPTY_TWIML = '<?xml version="1.0" encoding="UTF-8"?><Response></Response>';

/** Twilio Advanced Opt-Out keywords. Stored, not emailed. */
const OPT_OUT_KEYWORDS = new Set([
  "STOP",
  "STOPALL",
  "UNSUBSCRIBE",
  "CANCEL",
  "END",
  "QUIT",
  "START",
  "UNSTOP",
  "HELP",
  "INFO",
]);

const MAX_MEDIA = 10;

export type LeadCandidate = {
  id: string;
  phone: string | null;
  name: string | null;
  email: string | null;
  created_at: string;
};

export type InboundSmsInsert = {
  message_sid: string;
  from_phone: string;
  to_phone: string;
  body: string;
  media_urls: string[];
  lead_id: string | null;
  received_at: string;
};

export type ReceiveInboundDeps = {
  findLead: (fromPhone: string) => Promise<LeadCandidate | null>;
  insert: (row: InboundSmsInsert) => Promise<"inserted" | "duplicate">;
  sendEmail: (message: { subject: string; text: string }) => Promise<void>;
  logError: (message: string, error: unknown) => void;
};

export type ReceiveInboundResult = {
  status: 200 | 400 | 500;
  twiml?: string;
  error?: string;
  emailed: boolean;
  duplicate: boolean;
};

export function isOptOutKeyword(body: string): boolean {
  return OPT_OUT_KEYWORDS.has(body.trim().toUpperCase());
}

/** US 10-digit numbers become +1xxxxxxxxxx. Numbers that already include a country code keep it. */
export function normalizeE164(phone: string | null | undefined): string | null {
  if (!phone) {
    return null;
  }
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 10) {
    return `+1${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return `+${digits}`;
  }
  if (trimmed.startsWith("+") && digits.length >= 8 && digits.length <= 15) {
    return `+${digits}`;
  }
  return null;
}

export function parseFormBody(rawBody: string): Record<string, string> {
  const params = new URLSearchParams(rawBody);
  const out: Record<string, string> = {};
  for (const [key, value] of params.entries()) {
    out[key] = value;
  }
  return out;
}

export function parseMediaUrls(params: Record<string, string>): string[] {
  const count = parseNumMedia(params.NumMedia);
  const urls: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const url = params[`MediaUrl${i}`]?.trim();
    if (url) {
      urls.push(url);
    }
  }
  return urls;
}

export function matchLeadByPhone(fromPhone: string, leads: LeadCandidate[]): LeadCandidate | null {
  const target = normalizeE164(fromPhone);
  if (!target) {
    return null;
  }
  const matches = leads.filter((lead) => normalizeE164(lead.phone) === target);
  if (matches.length === 0) {
    return null;
  }
  matches.sort((a, b) => {
    const byTime = b.created_at.localeCompare(a.created_at);
    if (byTime !== 0) {
      return byTime;
    }
    return a.id.localeCompare(b.id);
  });
  return matches[0] ?? null;
}

export function buildInboundSmsEmail(input: {
  fromPhone: string;
  lead: Pick<LeadCandidate, "name" | "email"> | null;
  body: string;
  receivedAt: Date;
  mediaUrls: string[];
}): { subject: string; text: string } {
  const subject = `New text from ${phoneLast4(input.fromPhone)}`;
  const lines = [
    `From: ${input.fromPhone}`,
    `Lead: ${formatLead(input.lead)}`,
    "Message:",
    input.body,
    `Received: ${formatPacific(input.receivedAt)}`,
  ];
  if (input.mediaUrls.length > 0) {
    lines.push("Media:");
    lines.push(...input.mediaUrls);
  }
  return { subject, text: lines.join("\n") };
}

export async function receiveInboundSms(
  params: Record<string, string>,
  deps: ReceiveInboundDeps,
  now: Date = new Date(),
): Promise<ReceiveInboundResult> {
  const parsed = parseInboundFields(params);
  if (!parsed.ok) {
    return { status: 400, error: parsed.error, emailed: false, duplicate: false };
  }

  let lead: LeadCandidate | null;
  try {
    lead = await deps.findLead(parsed.message.from);
  } catch (error) {
    deps.logError("inbound sms lead lookup failed", error);
    return { status: 500, error: "Database error", emailed: false, duplicate: false };
  }

  const row: InboundSmsInsert = {
    message_sid: parsed.message.messageSid,
    from_phone: parsed.message.from,
    to_phone: parsed.message.to,
    body: parsed.message.body,
    media_urls: parsed.message.mediaUrls,
    lead_id: lead?.id ?? null,
    received_at: now.toISOString(),
  };

  let outcome: "inserted" | "duplicate";
  try {
    outcome = await deps.insert(row);
  } catch (error) {
    deps.logError("inbound sms insert failed", error);
    return { status: 500, error: "Database error", emailed: false, duplicate: false };
  }

  if (outcome === "duplicate") {
    return { status: 200, twiml: EMPTY_TWIML, emailed: false, duplicate: true };
  }

  if (isOptOutKeyword(parsed.message.body)) {
    return { status: 200, twiml: EMPTY_TWIML, emailed: false, duplicate: false };
  }

  const email = buildInboundSmsEmail({
    fromPhone: parsed.message.from,
    lead,
    body: parsed.message.body,
    receivedAt: now,
    mediaUrls: parsed.message.mediaUrls,
  });

  try {
    await deps.sendEmail(email);
  } catch (error) {
    deps.logError("inbound sms email failed", error);
    return { status: 200, twiml: EMPTY_TWIML, emailed: false, duplicate: false };
  }

  return { status: 200, twiml: EMPTY_TWIML, emailed: true, duplicate: false };
}

function parseInboundFields(params: Record<string, string>):
  | {
      ok: true;
      message: { messageSid: string; from: string; to: string; body: string; mediaUrls: string[] };
    }
  | { ok: false; error: string } {
  const messageSid = params.MessageSid?.trim() ?? "";
  const from = params.From?.trim() ?? "";
  const to = params.To?.trim() ?? "";
  if (!messageSid || !from || !to) {
    return { ok: false, error: "Missing MessageSid, From, or To" };
  }
  return {
    ok: true,
    message: {
      messageSid,
      from,
      to,
      body: params.Body ?? "",
      mediaUrls: parseMediaUrls(params),
    },
  };
}

function parseNumMedia(value: string | undefined): number {
  if (!value) {
    return 0;
  }
  const count = Number.parseInt(value, 10);
  if (!Number.isFinite(count) || count <= 0) {
    return 0;
  }
  return Math.min(count, MAX_MEDIA);
}

function phoneLast4(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length >= 4) {
    return digits.slice(-4);
  }
  return digits || "unknown";
}

function formatLead(lead: Pick<LeadCandidate, "name" | "email"> | null): string {
  if (!lead) {
    return "none";
  }
  const name = lead.name?.trim() ?? "";
  const email = lead.email?.trim() ?? "";
  if (name && email) {
    return `${name}, ${email}`;
  }
  return name || email || "none";
}

function formatPacific(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}
