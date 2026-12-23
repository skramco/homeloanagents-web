import { FLAT_ORIGINATION_FEE } from "./constants";

/**
 * Daily fee-example figures. The fee itself comes from FLAT_ORIGINATION_FEE in
 * lib/constants.ts and always renders as a dollar amount; the APR examples
 * carry their as-of date. isFeeCopyConfirmed() reports whether the figures
 * are current: confirmedDate equals today in America/Los_Angeles, or today in
 * that zone is Saturday or Sunday and confirmedDate is the preceding Friday.
 * Weekday is taken from the Pacific date key, not the local clock. Edit this
 * file to update the day or the figures.
 * Figures confirmed 12/23/2026 from OptimalBlue production pricing on Vesta beta loan 1112344 (1a070f6a-1486-4608-a845-5e5d7f01086e); evidence /workspace/compliance/evidence/hla-pricing-2026-12-23/. Root Conv 30yr Fixed (DU & LPA) at 6.750%, 0 discount points: $300,000 on $428,572 at -0.387 pts (credit), quoted 7:52:57 AM PT (job e116c6b3-79e9-4337-942c-ca851cd4180d); $600,000 on $857,143 at -0.150 pts (credit), quoted 7:53:09 AM PT (job b119b585-56fd-4146-b9b6-b243294673ab); $832,750 on $1,189,643 at -0.150 pts (credit), quoted 7:53:19 AM PT (job fe6fb2ea-4219-444a-98c4-325a5cdb7ed5). APRs per Sentinel's recompute, APR fees unchanged.
 */
export const feeExampleConfig = {
  confirmedDate: "2026-12-23",

  asOfDate: "12/23/2026",
  asOfDateTime: "12/23/2026, 7:53 a.m. PT",

  flatOriginationFee: FLAT_ORIGINATION_FEE,
  sliderMin: 100_000,
  sliderMax: 832_750,
  sliderDefault: 600_000,
  sliderStep: 250,

  inlineAprMinPercent: 6.802,
  inlineAprMaxPercent: 6.895,
  loanAmountRangeLow: 300_000,
  loanAmountRangeHigh: 832_750,

  examples: [
    {
      id: 1,
      label: "Example 1",
      loanType: "UFF conventional conforming 30-year fixed-rate purchase",
      programName: "Root Conventional 30-Year Fixed",
      purchasePrice: 428_572,
      downPayment: 128_572,
      downPaymentPercent: 30,
      loanAmount: 300_000,
      ltvLabel: "70%",
      apr: 6.895,
      rate: 6.75,
      discountPoints: 0,
      lenderOriginationFee: FLAT_ORIGINATION_FEE,
      monthlyPI: 1945.79,
      termMonths: 360,
    },
    {
      id: 2,
      label: "Example 2 (calculator basis)",
      loanType: "UFF conventional conforming 30-year fixed-rate purchase",
      programName: "Root Conventional 30-Year Fixed",
      purchasePrice: 857_143,
      downPayment: 257_143,
      downPaymentPercent: 30,
      loanAmount: 600_000,
      ltvLabel: "70%",
      apr: 6.822,
      rate: 6.75,
      discountPoints: 0,
      lenderOriginationFee: FLAT_ORIGINATION_FEE,
      monthlyPI: 3891.59,
      termMonths: 360,
    },
    {
      id: 3,
      label: "Example 3",
      loanType: "UFF conventional conforming 30-year fixed-rate purchase",
      programName: "Root Conventional 30-Year Fixed",
      purchasePrice: 1_189_643,
      downPayment: 356_893,
      downPaymentPercent: 30,
      loanAmount: 832_750,
      ltvLabel: "70%",
      apr: 6.802,
      rate: 6.75,
      discountPoints: 0,
      lenderOriginationFee: FLAT_ORIGINATION_FEE,
      monthlyPI: 5401.20,
      termMonths: 360,
    },
  ],
} as const;

export type FeeExample = (typeof feeExampleConfig.examples)[number];

export function pacificDateKey(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const year = parts.find((part) => part.type === "year")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  return `${year}-${month}-${day}`;
}

function weekdayFromPacificDateKey(dateKey: string): number {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

function addDaysToDateKey(dateKey: string, days: number): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const shifted = new Date(Date.UTC(year, month - 1, day + days));
  const y = String(shifted.getUTCFullYear());
  const m = String(shifted.getUTCMonth() + 1).padStart(2, "0");
  const d = String(shifted.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isFeeCopyConfirmed(now = new Date()): boolean {
  const today = pacificDateKey(now);
  if (today === feeExampleConfig.confirmedDate) {
    return true;
  }

  const weekday = weekdayFromPacificDateKey(today);
  if (weekday === 6) {
    return addDaysToDateKey(today, -1) === feeExampleConfig.confirmedDate;
  }
  if (weekday === 0) {
    return addDaysToDateKey(today, -2) === feeExampleConfig.confirmedDate;
  }
  return false;
}

export function formatFeeDollars(amount: number): string {
  const cents = Math.round(amount * 100);
  const hasCents = cents % 100 !== 0;
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  });
}

export function formatFeePercent(amount: number): string {
  return `${amount.toFixed(3)}%`;
}

export function calculatorBasisExample(): FeeExample {
  const match = feeExampleConfig.examples.find((example) => example.id === 2);
  return match ?? feeExampleConfig.examples[1];
}
