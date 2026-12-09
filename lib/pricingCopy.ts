import { FLAT_FEE_LABEL, FLAT_ORIGINATION_FEE } from "./constants";
import { formatFeeDollars } from "./feeExampleConfig";

/** The fee as shown on the site, as a dollar amount (never a no-dollar placeholder word). */
export const flatFeeAmountLabel = formatFeeDollars(FLAT_ORIGINATION_FEE);

/** The fee is the same on every loan program (Mark, 2026-12-09). */
export const flatFeeScope = "on every loan program we originate";

export const flatFeeWhyParagraph =
  "We charge one flat lender origination fee, not a percentage of your loan amount. With percentage pricing, larger loans paid more to originate, even when the work is similar. Many home loans are straightforward and large; we do not believe you should pay more to originate simply because of loan size.";

export const flatFeeCoverageParagraph = `${FLAT_FEE_LABEL} Covers underwriting, processing, and the credit report. Third-party costs (appraisal, title, escrow, government fees, prepaids, and similar charges) are separate and disclosed on your Loan Estimate.`;

export const flatFeeShortCallout = FLAT_FEE_LABEL;