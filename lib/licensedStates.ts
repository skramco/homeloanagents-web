/** Per-state availability. `live` stays true for all 20. It can pull a state from availability copy later. It does not hide a /licensing block. */
export type LicensedStateCode =
  | "AL"
  | "AZ"
  | "CA"
  | "CO"
  | "FL"
  | "ID"
  | "IL"
  | "IN"
  | "KY"
  | "MA"
  | "MO"
  | "NV"
  | "NJ"
  | "NM"
  | "OR"
  | "SD"
  | "TX"
  | "VA"
  | "WA"
  | "WI";

export type LicensedStateConfig = {
  code: LicensedStateCode;
  /** False would mean the state is pulled. All 20 start live. */
  live: boolean;
  /** HomeLoanAgents is not on the NMLS trade name until this is true. */
  tradeNameApproved: boolean;
};

export const licensedStates: LicensedStateConfig[] = [
  { code: "AL", live: true, tradeNameApproved: false },
  { code: "AZ", live: true, tradeNameApproved: false },
  { code: "CA", live: true, tradeNameApproved: false },
  { code: "CO", live: true, tradeNameApproved: false },
  { code: "FL", live: true, tradeNameApproved: false },
  { code: "ID", live: true, tradeNameApproved: false },
  { code: "IL", live: true, tradeNameApproved: false },
  { code: "IN", live: true, tradeNameApproved: false },
  { code: "KY", live: true, tradeNameApproved: false },
  { code: "MA", live: true, tradeNameApproved: false },
  { code: "MO", live: true, tradeNameApproved: false },
  { code: "NV", live: true, tradeNameApproved: false },
  { code: "NJ", live: true, tradeNameApproved: false },
  { code: "NM", live: true, tradeNameApproved: false },
  { code: "OR", live: true, tradeNameApproved: false },
  { code: "SD", live: true, tradeNameApproved: false },
  { code: "TX", live: true, tradeNameApproved: false },
  { code: "VA", live: true, tradeNameApproved: false },
  { code: "WA", live: true, tradeNameApproved: false },
  { code: "WI", live: true, tradeNameApproved: false },
];

export function liveLicensedStateCodes(): LicensedStateCode[] {
  return licensedStates.filter((s) => s.live).map((s) => s.code);
}

/** Raw code join. Not the public availability sentence. */
export function licensedStatesDisplayList(): string {
  return liveLicensedStateCodes().join(", ");
}

export function isTradeNameApproved(code: LicensedStateCode): boolean {
  return licensedStates.find((s) => s.code === code)?.tradeNameApproved ?? false;
}

/** Site footer and any site sentence that lists where loans are available. */
export const LOANS_AVAILABLE_LINE =
  "Loans available in AL, AZ, CA, CO, FL, ID, IL, IN, KY, MA, MO, NJ, NM, NV, OR, SD, TX, VA, WA and WI. Not all products are available in all states.";

/**
 * Marketing footer list only. Order is fixed in the cleared marketing copy
 * (NV before NJ). Do not reuse this for the site footer.
 */
export const MARKETING_STATES_AVAILABLE =
  "AL, AZ, CA, CO, FL, ID, IL, IN, KY, MA, MO, NV, NJ, NM, OR, SD, TX, VA, WA and WI";
