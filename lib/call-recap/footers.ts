/**
 * Sentinel email footers (transactional Section 2.4 and marketing Section 2.6).
 * Phone in these templates is the HomeLoanAgents consumer line, (417) 524-3687.
 * Marketing helpers are not wired to a send path.
 */

import { HLA_CONSUMER_PHONE } from "@/lib/constants";
import { MARKETING_STATES_AVAILABLE, type LicensedStateCode } from "@/lib/licensedStates";

export const NAMING_LINE =
  "United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS ID # 34381 (www.nmlsconsumeraccess.org)";

export const RECAP_PHONE = HLA_CONSUMER_PHONE;

export const LOAN_OFFICER_LINE = "Loan officer: Mark Ramirez, NMLS #1192984";

export const WA_LOAN_OFFICER_LINE =
  "Loan officer: Mark Ramirez, NMLS #1192984 (WA MLO-1192984)";

export const ADDRESS_LINE = "1300 NW Briarcliff Pkwy, Ste 275, Kansas City, MO 64150";

const NMLS_URL = "https://www.nmlsconsumeraccess.org/";
const PRIVACY_URL = "https://homeloanagents.com/privacy";
const LICENSING_URL = "https://homeloanagents.com/licensing";
const TEXAS_NOTICE_URL = "https://homeloanagents.com/licensing#texas";
const WA_NMLS_URL = "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/34381";
const SITE_URL = "https://homeloanagents.com";

/** Resend merge tag for marketing unsubscribe links. */
export const RESEND_UNSUBSCRIBE_TAG = "{{{RESEND_UNSUBSCRIBE_URL}}}";

export const ADVERTISEMENT_LINE =
  "Advertisement from United Fidelity Funding Corp. d/b/a HomeLoanAgents.";

export const UNKNOWN_STATE_FALLBACK =
  "CA: Loans made or arranged pursuant to a California Financing Law license. CO: Regulated by the Division of Real Estate. NJ: Licensed by the N.J. Department of Banking and Insurance. AZ: Mortgage Banker License No. BK-2015110. MA: Mortgage Lender License No. ML34381. OR: Mortgage Lending License No. 34381. WA: Consumer Loan Company License No. CL-34381.";

const STATE_LINES: Record<LicensedStateCode, string> = {
  AL: "Alabama: Consumer Credit License No. 23184, issued by the Alabama State Banking Department.",
  AZ: "Arizona: Mortgage Banker License No. BK-2015110, issued by the Arizona Department of Insurance and Financial Institutions.",
  CA: "California: Loans made or arranged pursuant to a California Financing Law license.",
  CO: "Colorado: Mortgage Company Registration. Regulated by the Division of Real Estate.",
  FL: "Florida: Mortgage Lender License No. MLD506, issued by the Florida Office of Financial Regulation.",
  ID: "Idaho: Mortgage Broker/Lender License No. MBL-2080034381, issued by the Idaho Department of Finance.",
  IL: "Illinois: Residential Mortgage License No. MB.6760568, issued by the Illinois Department of Financial and Professional Regulation.",
  IN: "Indiana: Mortgage Lending License No. 11139, issued by the Indiana Department of Financial Institutions.",
  KY: "Kentucky: Mortgage Company License No. MC23287, issued by the Kentucky Department of Financial Institutions.",
  MA: "Massachusetts: Mortgage Lender License No. ML34381, issued by the Massachusetts Division of Banks.",
  MO: "Missouri: Mortgage Company License No. 34381, issued by the Missouri Division of Finance.",
  NV: "Nevada: Mortgage Company License No. NMC-1197589, issued by the Nevada Division of Mortgage Lending.",
  NJ: "New Jersey: Residential Mortgage Lender License. Licensed by the N.J. Department of Banking and Insurance.",
  NM: "New Mexico: Mortgage Loan Company License, issued by the New Mexico Regulation and Licensing Department, Financial Institutions Division.",
  OR: "Oregon: Mortgage Lending License No. 34381, issued by the Oregon Division of Financial Regulation.",
  SD: "South Dakota: Mortgage Lender License No. 34381.ML, issued by the South Dakota Division of Banking.",
  TX: `Texas: Mortgage Banker Registration with the Texas Department of Savings and Mortgage Lending. Texas Consumer Complaint Notice: ${TEXAS_NOTICE_URL}`,
  VA: "Virginia: Lender License No. MC-7052, licensed by the Virginia State Corporation Commission.",
  WA: `Washington: Consumer Loan Company License No. CL-34381, issued by the Washington Department of Financial Institutions. NMLS Consumer Access: ${WA_NMLS_URL}`,
  WI: "Wisconsin: Mortgage Banker License No. 34381BA, issued by the Wisconsin Department of Financial Institutions.",
};

const STATE_NAMES: Record<string, LicensedStateCode> = {
  al: "AL",
  alabama: "AL",
  az: "AZ",
  arizona: "AZ",
  ca: "CA",
  california: "CA",
  co: "CO",
  colorado: "CO",
  fl: "FL",
  florida: "FL",
  id: "ID",
  idaho: "ID",
  il: "IL",
  illinois: "IL",
  in: "IN",
  indiana: "IN",
  ky: "KY",
  kentucky: "KY",
  ma: "MA",
  massachusetts: "MA",
  mo: "MO",
  missouri: "MO",
  nv: "NV",
  nevada: "NV",
  nj: "NJ",
  "new jersey": "NJ",
  nm: "NM",
  "new mexico": "NM",
  or: "OR",
  oregon: "OR",
  sd: "SD",
  "south dakota": "SD",
  tx: "TX",
  texas: "TX",
  va: "VA",
  virginia: "VA",
  wa: "WA",
  washington: "WA",
  wi: "WI",
  wisconsin: "WI",
};

const LINK_COLOR = "color:#595959;";

export function resolvePropertyStateCode(value: string | null | undefined): LicensedStateCode | null {
  if (!value) return null;
  const key = value.trim().toLowerCase().replace(/\./g, "");
  if (!key || key === "not provided on the call") return null;
  return STATE_NAMES[key] ?? null;
}

export function loanOfficerLineForState(propertyState: string | null | undefined): string {
  return resolvePropertyStateCode(propertyState) === "WA" ? WA_LOAN_OFFICER_LINE : LOAN_OFFICER_LINE;
}

export function transactionalStateLine(propertyState: string | null | undefined): string {
  const code = resolvePropertyStateCode(propertyState);
  if (!code) return UNKNOWN_STATE_FALLBACK;
  return STATE_LINES[code];
}

function marketingRateCaveat(code: LicensedStateCode | null, rateAppears: boolean): string {
  if (!rateAppears || !code) return "";
  if (code === "FL") return " The rate could change or not be available at commitment or closing.";
  if (code === "VA") {
    return " The stated rate may change or not be available at the time of loan commitment or lock-in.";
  }
  return "";
}

export function marketingStateLine(
  propertyState: string | null | undefined,
  rateAppears = false,
): string | null {
  const code = resolvePropertyStateCode(propertyState);
  if (!code) return null;
  return `${STATE_LINES[code]}${marketingRateCaveat(code, rateAppears)}`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function stateLineHtml(plain: string): string {
  return escapeHtml(plain)
    .replaceAll(
      TEXAS_NOTICE_URL,
      `<a href="${TEXAS_NOTICE_URL}" style="${LINK_COLOR}">${TEXAS_NOTICE_URL}</a>`,
    )
    .replaceAll(
      WA_NMLS_URL,
      `<a href="${WA_NMLS_URL}" style="${LINK_COLOR}">${WA_NMLS_URL}</a>`,
    );
}

const AI_FOOTER_PARAGRAPH =
  "This message was prepared with AI assistance and may contain mistakes. It is general information. It is not a Loan Estimate, a rate or fee quote, or a loan approval. Not a commitment to lend. All loans are subject to credit and property approval. To reach your loan officer, reply to this email or call (417) 524-3687.";

const SMS_BLOCK =
  "We send texts only to people who opted in. Message frequency varies. Msg & data rates may apply. Reply STOP to opt out or HELP for help. SMS terms: https://homeloanagents.com/sms-terms";

export type FooterOptions = {
  /** Property state from the call. Unknown and "not provided on the call" use the fallback. */
  propertyState?: string | null;
  /** When false, both AI sentences are omitted. Recap mail leaves this true. */
  aiWritten?: boolean;
  /** Include the optional SMS paragraph. */
  mentionsTexts?: boolean;
};

function footerShell(inner: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border-top:1px solid #cccccc;">
  <tr><td style="padding-top:12px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#595959;">
    ${inner}
  </td></tr>
</table>`;
}

function identityHtml(loLine: string): string {
  return `<p style="margin:0 0 8px 0;"><strong>United Fidelity Funding Corp. d/b/a HomeLoanAgents, NMLS ID # 34381 (<a href="${NMLS_URL}" style="${LINK_COLOR}">www.nmlsconsumeraccess.org</a>)</strong><br>
    ${escapeHtml(loLine)}<br>
    ${ADDRESS_LINE} | ${RECAP_PHONE} | <a href="${SITE_URL}" style="${LINK_COLOR}">homeloanagents.com</a><br>
    For licensing information, go to: <a href="${NMLS_URL}" style="${LINK_COLOR}">www.nmlsconsumeraccess.org</a></p>`;
}

/** Section 2.4 transactional footer (HTML). One property-state line, or the unknown-state fallback. */
export function transactionalFooterHtml(propertyState?: string | null, options?: FooterOptions): string {
  const state = options?.propertyState ?? propertyState;
  const aiWritten = options?.aiWritten ?? true;
  const mentionsTexts = options?.mentionsTexts ?? false;
  const lo = loanOfficerLineForState(state);
  const line = transactionalStateLine(state);
  const ai = aiWritten
    ? `<p style="margin:0 0 8px 0;">${escapeHtml(AI_FOOTER_PARAGRAPH)}</p>`
    : "";
  const sms = mentionsTexts
    ? `<p style="margin:0 0 8px 0;">${escapeHtml(SMS_BLOCK)}</p>`
    : "";
  return footerShell(
    `${identityHtml(lo)}
    <p style="margin:0 0 8px 0;">${stateLineHtml(line)}</p>
    ${ai}
    ${sms}
    <p style="margin:0;">Equal Housing Lender | <a href="${PRIVACY_URL}" style="${LINK_COLOR}">Privacy Notice</a> | <a href="${LICENSING_URL}" style="${LINK_COLOR}">Licensing in all states</a><br>
    To stop receiving emails from us, reply with the word unsubscribe.</p>`,
  );
}

/** Section 2.4 transactional footer (plain text). */
export function transactionalFooterText(propertyState?: string | null, options?: FooterOptions): string {
  const state = options?.propertyState ?? propertyState;
  const aiWritten = options?.aiWritten ?? true;
  const mentionsTexts = options?.mentionsTexts ?? false;
  const lo = loanOfficerLineForState(state);
  const line = transactionalStateLine(state);
  const ai = aiWritten ? `\n${AI_FOOTER_PARAGRAPH}\n` : "";
  const sms = mentionsTexts ? `\n${SMS_BLOCK}\n` : "";
  return `--
${NAMING_LINE}
${lo}
${ADDRESS_LINE} | ${RECAP_PHONE} | homeloanagents.com
For licensing information, go to: www.nmlsconsumeraccess.org
${line}
${ai}${sms}
Equal Housing Lender | Privacy Notice: ${PRIVACY_URL} | Licensing in all states: ${LICENSING_URL}
To stop receiving emails from us, reply with the word unsubscribe.`;
}

export type MarketingFooterOptions = {
  propertyState?: string | null;
  aiWritten?: boolean;
  whyReceived?: string;
  /** Adds the FL or VA rate caveat on that state's line when a rate appears in the message. */
  rateAppears?: boolean;
  mentionsTexts?: boolean;
};

const MARKETING_WHY_DEFAULT = "you asked about a home loan on homeloanagents.com";

/** Section 2.6 marketing footer (HTML). Not used by the call-recap send path. */
export function marketingFooterHtml(options: MarketingFooterOptions = {}): string {
  const line = marketingStateLine(options.propertyState, options.rateAppears);
  const lo = loanOfficerLineForState(options.propertyState);
  const why = options.whyReceived ?? MARKETING_WHY_DEFAULT;
  const ai = options.aiWritten
    ? " This message was prepared with AI assistance and may contain mistakes."
    : "";
  const statePara = line ? `<p style="margin:0 0 8px 0;">${stateLineHtml(line)}</p>` : "";
  const sms = options.mentionsTexts
    ? `<p style="margin:0 0 8px 0;">${escapeHtml(SMS_BLOCK)}</p>`
    : "";
  return footerShell(
    `${identityHtml(lo)}
    ${statePara}
    <p style="margin:0 0 8px 0;">This is an advertisement. You are receiving it because ${escapeHtml(why)}.${escapeHtml(ai)}</p>
    ${sms}
    <p style="margin:0 0 8px 0;">Not a commitment to lend. All loans are subject to credit, income and property approval. Rates, terms and programs are subject to change without notice and may not be available at commitment, lock-in or closing. Not all products are available in all states. Loans available in ${MARKETING_STATES_AVAILABLE}. Loan amounts from $100,000. To reach your loan officer, reply to this email or call ${RECAP_PHONE}.</p>
    <p style="margin:0 0 8px 0;">Equal Housing Lender | <a href="${PRIVACY_URL}" style="${LINK_COLOR}">Privacy Notice</a> | <a href="${LICENSING_URL}" style="${LINK_COLOR}">Licensing in all states</a></p>
    <p style="margin:0;"><a href="${RESEND_UNSUBSCRIBE_TAG}" style="${LINK_COLOR}text-decoration:underline;">Unsubscribe</a> or reply to this email with the word unsubscribe. We process requests within 10 business days (we aim for 2). Unsubscribing from advertisements does not stop messages about a loan you have asked us about, such as documents and status.</p>`,
  );
}

/** Section 2.6 marketing footer (plain text). Not used by the call-recap send path. */
export function marketingFooterText(options: MarketingFooterOptions = {}): string {
  const line = marketingStateLine(options.propertyState, options.rateAppears);
  const lo = loanOfficerLineForState(options.propertyState);
  const why = options.whyReceived ?? MARKETING_WHY_DEFAULT;
  const ai = options.aiWritten
    ? "This message was prepared with AI assistance and may contain mistakes.\n"
    : "";
  const stateBlock = line ? `${line}\n` : "";
  const sms = options.mentionsTexts ? `${SMS_BLOCK}\n` : "";
  return `--
${NAMING_LINE}
${lo}
${ADDRESS_LINE} | ${RECAP_PHONE} | homeloanagents.com
For licensing information, go to: www.nmlsconsumeraccess.org
${stateBlock}
This is an advertisement. You are receiving it because ${why}.
${ai}${sms}
Not a commitment to lend. All loans are subject to credit, income and property approval. Rates, terms and programs are subject to change without notice and may not be available at commitment, lock-in or closing. Not all products are available in all states. Loans available in ${MARKETING_STATES_AVAILABLE}. Loan amounts from $100,000. To reach your loan officer, reply to this email or call ${RECAP_PHONE}.

Equal Housing Lender | Privacy Notice: ${PRIVACY_URL} | Licensing in all states: ${LICENSING_URL}

Unsubscribe: ${RESEND_UNSUBSCRIBE_TAG}
Or reply to this email with the word unsubscribe. We process requests within 10 business days (we aim for 2) and will not email you advertisements after that.
Unsubscribing from advertisements does not stop messages about a loan you have asked us about, such as documents and status.`;
}
