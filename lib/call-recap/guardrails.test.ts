import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  AI_PREPARED_LINE,
  MARK_FOLLOW_UP_LINE,
  RECAP_SUBJECT,
  buildRecapEmailDocument,
  buildRecapPlainText,
  recapFieldsAiText,
} from "./emailTemplate";
import {
  NAMING_LINE,
  RECAP_PHONE,
  UNKNOWN_STATE_FALLBACK,
  marketingFooterHtml,
  marketingFooterText,
  transactionalFooterHtml,
  transactionalFooterText,
} from "./footers";
import { genericRecapFields } from "./genericRecap";
import { generationFromModelText } from "./generateRecap";
import { findRecapGuardrailTerm, planRecapSend } from "./guardrails";

const cleanFields = {
  askedAbout: "buying a home",
  propertyState: "Missouri",
  followUp: "by email",
};

describe("recap output check", () => {
  it("allows a clean three-field summary", () => {
    const ai = recapFieldsAiText(cleanFields);
    assert.equal(findRecapGuardrailTerm(ai), null);
    assert.deepEqual(planRecapSend(ai), { action: "send" });
  });

  it("blocks dollar amounts, percents, and qualify without scanning the footer", () => {
    assert.equal(findRecapGuardrailTerm("a fee of $3500"), "$");
    assert.equal(findRecapGuardrailTerm("about 6%"), "%");
    assert.equal(findRecapGuardrailTerm("the APR was discussed"), "APR");
    assert.equal(findRecapGuardrailTerm("asked about the rate"), "rate");
    assert.equal(findRecapGuardrailTerm("you are approved"), "approved");
    assert.equal(findRecapGuardrailTerm("pre-approved yesterday"), "pre-approved");
    assert.equal(findRecapGuardrailTerm("preapproved already"), "pre-approved");
    assert.equal(findRecapGuardrailTerm("do I qualify"), "qualify");
    assert.equal(findRecapGuardrailTerm("we guarantee a result"), "guarantee");
    assert.equal(findRecapGuardrailTerm("guarantees and guaranteed"), "guarantee");

    const footer = transactionalFooterText();
    assert.match(footer, /\brate\b/i);
    assert.match(footer, /approval/i);
    assert.equal(planRecapSend(recapFieldsAiText(cleanFields)).action, "send");
    assert.equal(planRecapSend("What you asked about: the rate").action, "block");
  });

  it("blocks first-person Mark and does not send that sentence from model JSON", () => {
    const posed = generationFromModelText(
      JSON.stringify({
        askedAbout: "This is Mark Ramirez, your licensed loan officer",
        propertyState: "Texas",
        followUp: "by email",
      }),
    );
    assert.equal(posed.blockedTerm, null);
    assert.equal(posed.aiText, "");
    assert.equal(posed.fields.askedAbout, genericRecapFields().askedAbout);
    assert.equal(
      planRecapSend("This is Mark Ramirez and I am Mark").action,
      "block",
    );
  });
});

describe("recap template", () => {
  it("puts the AI line first, then the 7.1 body and transactional footer", () => {
    const html = buildRecapEmailDocument(cleanFields, "Jordan Lee");
    const text = buildRecapPlainText(cleanFields, "Jordan Lee");

    assert.equal(RECAP_SUBJECT, "Summary of your call with HomeLoanAgents");
    assert.ok(html.indexOf(AI_PREPARED_LINE) < html.indexOf("Hi Jordan"));
    assert.ok(text.startsWith(AI_PREPARED_LINE));
    assert.match(html, /What you asked about:/);
    assert.match(html, /buying a home/);
    assert.match(html, /Property state:/);
    assert.match(text, /Missouri/);
    assert.match(html, new RegExp(MARK_FOLLOW_UP_LINE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(html, /United Fidelity Funding Corp\. d\/b\/a HomeLoanAgents, NMLS ID # 34381/);
    assert.match(text, /United Fidelity Funding Corp\. d\/b\/a HomeLoanAgents, NMLS ID # 34381/);
    assert.match(html, /\(417\) 524-3687/);
    assert.match(text, /\(417\) 524-3687/);
    assert.match(text, /Please do not reply with your Social Security number/);
    assert.match(text, /This summary is not a Loan Estimate/);
    assert.doesNotMatch(html, /licensed loan officer/);
    assert.doesNotMatch(text, /licensed loan officer/);
    assert.doesNotMatch(html, /temporary authority/i);
    assert.doesNotMatch(text, /temporary authority/i);
    assert.doesNotMatch(text, /\bpending\b/i);
    assert.doesNotMatch(html, /Plain English/);
    assert.doesNotMatch(text, /855/);
    assert.doesNotMatch(html, /855/);
    assert.doesNotMatch(html, /3,500|3500/);
    assert.equal(html.includes("—") || text.includes("—"), false);
    assert.ok(text.includes(transactionalFooterText(cleanFields.propertyState)));
    assert.match(text, /Missouri: Mortgage Company License No\. 34381/);
    assert.doesNotMatch(text, /Alabama: Consumer Credit License/);
    assert.equal(NAMING_LINE.includes("d/b/a HomeLoanAgents"), true);
    assert.equal(NAMING_LINE.includes("NMLS ID # 34381"), true);
    assert.equal(RECAP_PHONE, "(417) 524-3687");
  });

  it("prints one property-state line, the Washington loan officer line, or the unknown fallback", () => {
    const ca = transactionalFooterText("California");
    const tx = transactionalFooterText("TX");
    const wa = transactionalFooterText("Washington");
    const unknown = transactionalFooterText("not provided on the call");
    const missing = transactionalFooterText(genericRecapFields().propertyState);

    assert.match(ca, /California: Loans made or arranged pursuant to a California Financing Law license\./);
    assert.doesNotMatch(ca, /Texas: Mortgage Banker/);
    assert.doesNotMatch(ca, /Alabama: Consumer Credit/);
    assert.match(tx, /Texas: Mortgage Banker Registration/);
    assert.match(tx, /https:\/\/homeloanagents\.com\/licensing#texas/);
    assert.doesNotMatch(tx, /Florida: Mortgage Lender/);
    assert.match(wa, /Washington: Consumer Loan Company License No\. CL-34381/);
    assert.match(wa, /Loan officer: Mark Ramirez, NMLS #1192984 \(WA MLO-1192984\)/);
    assert.doesNotMatch(wa, /California: Loans made or arranged/);
    assert.equal(unknown, missing);
    assert.ok(unknown.includes(UNKNOWN_STATE_FALLBACK));
    assert.doesNotMatch(unknown, /Alabama: Consumer Credit License No\. 23184, issued by the Alabama/);
    assert.match(unknown, /\(417\) 524-3687/);
    assert.doesNotMatch(unknown, /855/);

    const waHtml = buildRecapEmailDocument(
      { ...cleanFields, propertyState: "WA" },
      "Jordan Lee",
    );
    const waText = buildRecapPlainText(
      { ...cleanFields, propertyState: "Washington" },
      "Jordan Lee",
    );
    assert.match(waHtml, /Mark Ramirez, NMLS #1192984 \(WA MLO-1192984\), is the loan officer/);
    assert.match(waText, /Mark Ramirez, NMLS #1192984 \(WA MLO-1192984\), is the loan officer/);
    assert.match(waHtml, /<a href="https:\/\/www\.nmlsconsumeraccess\.org\/EntityDetails\.aspx\/COMPANY\/34381"/);
    assert.doesNotMatch(waText, /licensed loan officer/);
    assert.doesNotMatch(waHtml, /855/);

    const txHtml = transactionalFooterHtml("Texas");
    assert.match(txHtml, /<a href="https:\/\/homeloanagents\.com\/licensing#texas"/);
    assert.equal((txHtml.match(/Consumer Credit License|Mortgage Banker License No\. BK|Mortgage Lender License No\. MLD/g) ?? []).length, 0);
  });

  it("keeps a marketing footer helper with the Resend unsubscribe tag", () => {
    const html = marketingFooterHtml({ propertyState: "California" });
    const text = marketingFooterText({ propertyState: "California" });
    assert.match(html, /Rates, terms and programs are subject to change/);
    assert.match(text, /\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}/);
    assert.match(html, /\(417\) 524-3687/);
    assert.match(text, /Loans available in AL, AZ, CA, CO, FL, ID, IL, IN, KY, MA, MO, NV, NJ, NM, OR, SD, TX, VA, WA and WI\./);
    assert.match(text, /California: Loans made or arranged pursuant to a California Financing Law license\./);
    assert.doesNotMatch(text, /Alabama: Consumer Credit/);
    const unknownMarketing = marketingFooterText();
    assert.doesNotMatch(unknownMarketing, /California: Loans made or arranged/);
    assert.equal(unknownMarketing.includes(UNKNOWN_STATE_FALLBACK), false);
    assert.doesNotMatch(html, /855/);
    assert.doesNotMatch(text, /3,500|3500/);
  });
});
