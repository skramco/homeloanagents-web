import {
  NAMING_LINE,
  RECAP_PHONE,
  loanOfficerLineForState,
  transactionalFooterHtml,
  transactionalFooterText,
} from "@/lib/call-recap/footers";

export const RECAP_SUBJECT = "Summary of your call with HomeLoanAgents";

export const AI_PREPARED_LINE =
  "This message was prepared by an AI assistant. It may contain mistakes. A loan officer is available to confirm anything in it.";

export const SSN_PARAGRAPH =
  "Please do not reply with your Social Security number, date of birth, income, account numbers or other financial details. Mark collects those securely when you are ready.";

export const SUMMARY_CLOSE =
  "This summary is not a Loan Estimate, a rate or fee quote, or a decision on any loan request. Not a commitment to lend. If you apply, your loan terms are disclosed on your Loan Estimate.";

export function markFollowUpSentence(propertyState: string | null | undefined): string {
  const lo = loanOfficerLineForState(propertyState).replace(/^Loan officer: /, "");
  return `${lo}, is the loan officer who will follow up with you about your question.`;
}

/** Non-Washington sentence. Washington property uses markFollowUpSentence. */
export const MARK_FOLLOW_UP_LINE = markFollowUpSentence(null);

export type RecapFields = {
  askedAbout: string;
  propertyState: string;
  followUp: string;
};

function mentionsTexts(fields: RecapFields): boolean {
  return /\btexts?\b/i.test(`${fields.askedAbout}\n${fields.followUp}`);
}

export function buildRecapEmailDocument(fields: RecapFields, recipientName: string | null): string {
  const salutation = recipientName ? escapeHtml(displayName(recipientName)) : "there";
  const followUp = markFollowUpSentence(fields.propertyState);
  const footer = transactionalFooterHtml(fields.propertyState, { mentionsTexts: mentionsTexts(fields) });

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(RECAP_SUBJECT)}</title>
  </head>
  <body style="margin:0;padding:0;background:#f4f6f8;font-family:Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1a1f2c;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
            <tr>
              <td style="padding:28px 28px 8px;">
                <img src="https://homeloanagents.com/brand/homeloanagents-wordmark-color.svg" alt="HomeLoanAgents" width="200" height="32" style="display:block;" />
              </td>
            </tr>
            <tr>
              <td style="padding:8px 28px 20px;font-size:15px;line-height:1.6;color:#334155;">
                <p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:#595959;">${escapeHtml(AI_PREPARED_LINE)}</p>
                <p style="margin:0 0 16px;">Hi ${salutation},</p>
                <p style="margin:0 0 8px;">Thank you for calling HomeLoanAgents. Here is a short summary of your call:</p>
                <p style="margin:0 0 8px;"><strong>What you asked about:</strong> ${escapeHtml(fields.askedAbout)}</p>
                <p style="margin:0 0 8px;"><strong>Property state:</strong> ${escapeHtml(fields.propertyState)}</p>
                <p style="margin:0 0 16px;"><strong>How we will follow up:</strong> ${escapeHtml(fields.followUp)}</p>
                <p style="margin:0 0 12px;">${escapeHtml(followUp)} You can reply to this email, write to <a href="mailto:support@homeloanagents.com" style="color:#0f4c81;">support@homeloanagents.com</a>, or call <a href="tel:+14175243687" style="color:#0f4c81;">${RECAP_PHONE}</a> at any time with questions or concerns.</p>
                <p style="margin:0 0 12px;">${escapeHtml(SSN_PARAGRAPH)}</p>
                <p style="margin:0;">${escapeHtml(SUMMARY_CLOSE)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 28px 28px;border-top:1px solid #e2e8f0;background:#ffffff;">
                ${footer}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildRecapPlainText(fields: RecapFields, recipientName: string | null): string {
  const salutation = recipientName ? displayName(recipientName) : "there";
  const followUp = markFollowUpSentence(fields.propertyState);

  return `${AI_PREPARED_LINE}

Hi ${salutation},

Thank you for calling HomeLoanAgents. Here is a short summary of your call:

- What you asked about: ${fields.askedAbout}
- Property state: ${fields.propertyState}
- How we will follow up: ${fields.followUp}

${followUp} You can reply to this email, write to support@homeloanagents.com, or call ${RECAP_PHONE} at any time with questions or concerns.

${SSN_PARAGRAPH}

${SUMMARY_CLOSE}

${transactionalFooterText(fields.propertyState, { mentionsTexts: mentionsTexts(fields) })}`;
}

/** The three summary lines the model is allowed to write. Guardrails run on this string only. */
export function recapFieldsAiText(fields: RecapFields): string {
  return [
    `What you asked about: ${fields.askedAbout}`,
    `Property state: ${fields.propertyState}`,
    `How we will follow up: ${fields.followUp}`,
  ].join("\n");
}

export function displayName(name: string): string {
  const first = name.trim().split(/\s+/)[0];
  return first || "there";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export { NAMING_LINE };
