export const TAGLINE = "Where mortgage intelligence meets super intelligence.";

export const TAGLINE_SUPPORTING =
  "AI agents. Human supervision. Transparent workflow, costs, and pricing.";

export const AI_DISCLOSURE = "You'll be working with AI agents, supervised by people.";

export const FORM_AI_DISCLOSURE =
  "You'll be working with AI agents, supervised by people. Our phone line and parts of our process use AI; a licensed loan officer reviews your options and a human underwriter makes every credit decision.";

/** Borrower apply portal. Every "Get started" / apply CTA links here. */
export const APPLY_URL = "https://apply.homeloanagents.com";

/** Apply portal sign-in page. Every "Sign in" link goes here. */
export const APPLY_LOGIN_URL = "https://apply.homeloanagents.com/login";

/** Apply portal links open in a new tab. */
export const APPLY_LINK_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;

/** New-tab props for absolute (off-site) hrefs such as APPLY_URL; none for site paths. */
export function linkTargetProps(href: string) {
  return /^https?:\/\//.test(href) ? APPLY_LINK_PROPS : {};
}

export const NMLS_CONSUMER_ACCESS =
  "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/34381";

export const FLAT_ORIGINATION_FEE = 3500;

export const FLAT_FEE_LABEL = "Flat lender origination fee.";

export const COMPANY_NMLS = "34381";
export const MLO_NMLS = "1192984";
export const MLO_NAME = "Mark Ramirez";

export const UFF_PRINCIPAL_OFFICE = "1300 NW Briarcliff Pkwy, Ste 275, Kansas City, MO 64150";

/** Inbound voice agent line (HomeLoanAgents consumer contact). */
export const UFF_CONSUMER_PHONE = "(417) 5-AGENTS (417-524-3687)";
/** Shorter published label for the desktop header phone CTA. */
export const UFF_CONSUMER_PHONE_COMPACT = "(417) 5-AGENTS";
/** Dialable numeric format for header tooltip and accessibility. */
export const UFF_CONSUMER_PHONE_DIAL = "417-524-3687";
export const UFF_CONSUMER_PHONE_E164 = "+14175243687";
export const UFF_CONSUMER_PHONE_TEL = "tel:+14175243687";

/** UFF corporate number of record on file with some state regulators (not the inbound voice line). */
export const UFF_CORPORATE_PHONE_OF_RECORD = "(855) 953-2453";
export const UFF_CORPORATE_PHONE_TEL = "tel:+18559532453";

/** Consumer-facing phone on the site footer, /licensing, and recap mail. */
export const HLA_CONSUMER_PHONE = "(417) 524-3687";
export const HLA_CONSUMER_PHONE_TEL = "tel:+14175243687";

/** Day-to-day outbound borrower updates (not live phone calls). */
export const BORROWER_CONTACT_CHANNELS = "email or text";

export const BORROWER_OUTBOUND_SUMMARY =
  "We reach you by email or text for updates—no live calls to reach you.";

/** CTA copy for the inbound line, answered by our voice agent. */
export const INBOUND_VOICE_AGENT_LABEL = "Call anytime";

export const INBOUND_VOICE_AGENT_ARIA_LABEL = `Call our voice agent anytime at ${UFF_CONSUMER_PHONE}`;

/** Header and primary phone CTAs: label plus published consumer number. */
export const INBOUND_VOICE_AGENT_CTA = `${INBOUND_VOICE_AGENT_LABEL} · ${UFF_CONSUMER_PHONE}`;

/** Desktop site header: compact published number; full dial string on hover (title). */
export const INBOUND_VOICE_AGENT_HEADER_CTA = UFF_CONSUMER_PHONE_COMPACT;
export const INBOUND_VOICE_AGENT_HEADER_ARIA_LABEL = `Call HomeLoanAgents at ${UFF_CONSUMER_PHONE_DIAL}`;

export const BORROWER_COMMUNICATION_POLICY =
  "We communicate with clients by email or text. Prefer not to get texts? We'll follow up by email. If you call our inbound voice agent and decline texting, we use email instead. The only time you ever get a call from us is an automated voice message, in an AI-generated voice, to your phone (only if you agreed when you applied) when your loan is officially locked and when it officially closes. You can call our inbound line anytime with questions or concerns; it is answered by our voice agent.";

export const BORROWER_CONTACT_CHANNELS_DETAIL =
  "Outbound status and follow-up by email or text; inbound questions on our voice-agent line anytime.";
/** Google Analytics 4 measurement ID, loaded on every page by app/layout.tsx. */
export const GA_MEASUREMENT_ID = "G-XHQV9YX4GB";
