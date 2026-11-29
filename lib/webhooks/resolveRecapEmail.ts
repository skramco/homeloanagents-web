import { normalizeConfirmedEmail } from "./parseCallEndedPayload";

export type PhoneMatchSource = "call_leads" | "borrower_profiles" | "both";

export type CallLeadEmailCandidate = {
  callId: string;
  phone: string | null;
  email: string | null;
};

export type BorrowerProfileEmailCandidate = {
  phone: string | null;
  email: string | null;
};

export type ResolveRecapEmailInput = {
  capturedEmail: string | null;
  phone: string | null;
  currentCallId: string;
  callLeads: CallLeadEmailCandidate[];
  borrowerProfiles: BorrowerProfileEmailCandidate[];
};

export type RecapEmailPath =
  | "captured"
  | "phone_match"
  | "phone_match_none"
  | "phone_match_ambiguous"
  | "phone_missing_or_invalid";

export type ResolveRecapEmailResult = {
  path: RecapEmailPath;
  email: string | null;
  source: PhoneMatchSource | null;
  phoneLast4: string | null;
  matchCount: number;
  distinctEmailCount: number;
};

/**
 * Last 10 digits after stripping non-digits.
 * An 11-digit value that starts with 1 uses those last 10.
 * Any other length is not a match key.
 */
export function phoneLast10(phone: string | null | undefined): string | null {
  if (!phone) {
    return null;
  }
  const digits = phone.replace(/\D/g, "");
  const normalized = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return normalized.length === 10 ? normalized : null;
}

export function resolveRecapEmail(input: ResolveRecapEmailInput): ResolveRecapEmailResult {
  const captured = input.capturedEmail?.trim() ?? "";
  if (captured) {
    return {
      path: "captured",
      email: captured,
      source: null,
      phoneLast4: null,
      matchCount: 0,
      distinctEmailCount: 0,
    };
  }

  const last10 = phoneLast10(input.phone);
  if (!last10) {
    const digits = (input.phone ?? "").replace(/\D/g, "");
    return {
      path: "phone_missing_or_invalid",
      email: null,
      source: null,
      phoneLast4: digits.length >= 4 ? digits.slice(-4) : null,
      matchCount: 0,
      distinctEmailCount: 0,
    };
  }

  const owners = new Map<string, { callLeads: boolean; borrowerProfiles: boolean }>();
  let matchCount = 0;

  const consider = (
    phone: string | null,
    email: string | null,
    source: "call_leads" | "borrower_profiles",
  ) => {
    if (phoneLast10(phone) !== last10) {
      return;
    }
    const raw = email?.trim() ?? "";
    if (!raw) {
      return;
    }
    matchCount += 1;
    const normalized = normalizeConfirmedEmail(raw);
    if (!normalized) {
      return;
    }
    const existing = owners.get(normalized) ?? { callLeads: false, borrowerProfiles: false };
    if (source === "call_leads") {
      existing.callLeads = true;
    } else {
      existing.borrowerProfiles = true;
    }
    owners.set(normalized, existing);
  };

  for (const row of input.callLeads) {
    if (row.callId === input.currentCallId) {
      continue;
    }
    consider(row.phone, row.email, "call_leads");
  }

  for (const row of input.borrowerProfiles) {
    consider(row.phone, row.email, "borrower_profiles");
  }

  const distinct = [...owners.entries()];
  const phoneLast4 = last10.slice(-4);

  if (distinct.length === 1) {
    const [email, flags] = distinct[0];
    const source: PhoneMatchSource =
      flags.callLeads && flags.borrowerProfiles
        ? "both"
        : flags.callLeads
          ? "call_leads"
          : "borrower_profiles";
    return {
      path: "phone_match",
      email,
      source,
      phoneLast4,
      matchCount,
      distinctEmailCount: 1,
    };
  }

  if (distinct.length === 0) {
    return {
      path: "phone_match_none",
      email: null,
      source: null,
      phoneLast4,
      matchCount,
      distinctEmailCount: 0,
    };
  }

  return {
    path: "phone_match_ambiguous",
    email: null,
    source: null,
    phoneLast4,
    matchCount,
    distinctEmailCount: distinct.length,
  };
}
