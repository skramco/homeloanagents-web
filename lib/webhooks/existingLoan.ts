import { phoneLast10 } from "./resolveRecapEmail";

/**
 * Whether a caller already has a loan with HomeLoanAgents: their phone or email is on a borrower
 * of a loan in the admin app's saved Vesta copy (public.vesta_loan_cache, same Supabase project).
 *
 * Such a caller is not a new lead. The admin app shows the call on their loan and drafts a status
 * email to the email on file for a person to approve, so this webhook does not send the new-lead
 * recap. Any lookup error falls back to the normal recap.
 */

type Json = Record<string, unknown>;
const isObj = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);

export type LoanBorrowers = { vestaLoanId: string; borrowers: unknown };

const emailKey = (v: unknown) => {
  const s = String(v ?? "").trim().toLowerCase();
  return /^[^@\s]+@[^@\s]+$/.test(s) ? s : null;
};

/** The Vesta loan ids whose borrowers have this phone (last 10 digits) or email. */
export function loansForCaller(phone: string | null, email: string | null, loans: LoanBorrowers[]): string[] {
  const p = phoneLast10(phone);
  const e = emailKey(email);
  if (!p && !e) return [];
  const hits: string[] = [];
  for (const loan of loans) {
    const borrowers = Array.isArray(loan.borrowers) ? loan.borrowers.filter(isObj) : [];
    const match = borrowers.some((b) => {
      if (e && emailKey(b.emailAddress) === e) return true;
      const phones = Array.isArray(b.phoneNumbers) ? b.phoneNumbers.filter(isObj) : [];
      return Boolean(p && phones.some((n) => phoneLast10(String(n.number ?? "")) === p));
    });
    if (match) hits.push(loan.vestaLoanId);
  }
  return hits;
}
