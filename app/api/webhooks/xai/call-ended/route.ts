import { Resend } from "resend";
import {
  RECAP_SUBJECT,
  buildRecapEmailDocument,
  buildRecapPlainText,
} from "@/lib/call-recap/emailTemplate";
import { generateRecap } from "@/lib/call-recap/generateRecap";
import { planRecapSend } from "@/lib/call-recap/guardrails";
import { getSupabaseAdmin, type CallLeadRow } from "@/lib/supabase/admin";
import { parseCallEndedPayload } from "@/lib/webhooks/parseCallEndedPayload";
import {
  phoneLast10,
  resolveRecapEmail,
  type BorrowerProfileEmailCandidate,
  type CallLeadEmailCandidate,
  type ResolveRecapEmailResult,
} from "@/lib/webhooks/resolveRecapEmail";
import { verifyXaiWebhookRequest } from "@/lib/webhooks/verifyXaiWebhook";
import { loansForCaller, type LoanBorrowers } from "@/lib/webhooks/existingLoan";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.XAI_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json({ error: "Webhook not configured" }, { status: 503 });
  }

  const rawBody = await request.text();

  try {
    verifyXaiWebhookRequest({ rawBody, headers: request.headers, secret });
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody) as unknown;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = parseCallEndedPayload(json);
  if (!parsed) {
    return Response.json(
      {
        error: "Unsupported body shape",
        accepted: [
          "flat: { call_id?, phone?, name?, email?, transcript? }",
          'wrapped: { type: "realtime.call.ended", data: { … } }',
        ],
      },
      { status: 400 },
    );
  }

  const { callId, phone, email, name, callSummary } = parsed;

  const supabase = getSupabaseAdmin();

  const { data: existing, error: fetchError } = await supabase
    .from("call_leads")
    .select("*")
    .eq("call_id", callId)
    .maybeSingle<CallLeadRow>();

  if (fetchError) {
    console.error("call_leads fetch failed", fetchError);
    return Response.json({ error: "Database error" }, { status: 500 });
  }

  if (existing?.recap_sent_at) {
    return Response.json({ status: "already_sent", call_id: callId }, { status: 200 });
  }

  const generated = await generateRecap({ name, callSummary });
  const sendPlan = planRecapSend(generated.aiText);
  const summary = generated.blockedTerm || sendPlan.action === "block"
    ? generated.aiText
    : buildRecapPlainText(generated.fields, name);

  const upsertPayload = {
    call_id: callId,
    phone,
    email,
    name,
    transcript: callSummary,
    summary,
    recap_sent_at: null as string | null,
  };

  const { data: saved, error: upsertError } = await supabase
    .from("call_leads")
    .upsert(upsertPayload, { onConflict: "call_id" })
    .select("*")
    .single<CallLeadRow>();

  if (upsertError || !saved) {
    console.error("call_leads upsert failed", upsertError);
    return Response.json({ error: "Database error" }, { status: 500 });
  }

  // A borrower who already has a loan is calling about it, not a new lead: the admin app shows
  // the call on their loan and drafts a status email to the email on file. No new-lead recap.
  const existingLoans = await existingLoansForCaller(supabase, phone, email);
  if (existingLoans.length) {
    console.info("call recap skipped: existing borrower", { call_id: callId, loans: existingLoans.length });
    return Response.json({ status: "existing_borrower", call_id: callId }, { status: 200 });
  }

  if (generated.blockedTerm || sendPlan.action === "block") {
    const term = generated.blockedTerm ?? (sendPlan.action === "block" ? sendPlan.term : "guardrail");
    console.error("call recap blocked_by_guardrail", { term, content: generated.aiText, call_id: callId });
    return Response.json(
      { status: "blocked_by_guardrail", call_id: callId, matched_term: term },
      { status: 200 },
    );
  }

  let recipient = email;
  let emailFromPhoneMatch: string | null = null;

  if (!recipient) {
    const last10 = phoneLast10(phone);
    if (!last10) {
      const resolution = resolveRecapEmail({
        capturedEmail: null,
        phone,
        currentCallId: callId,
        callLeads: [],
        borrowerProfiles: [],
      });
      logRecapEmailResolution(callId, resolution);
      return Response.json(
        { status: "stored_without_email", call_id: callId },
        { status: 200 },
      );
    }

    const loaded = await loadPhoneMatchCandidates(supabase, last10, callId);
    if (loaded.error) {
      console.error("phone match lookup failed", {
        call_id: callId,
        phone_last4: last10.slice(-4),
        message: loaded.error,
      });
      return Response.json({ error: "Database error" }, { status: 500 });
    }

    const resolution = resolveRecapEmail({
      capturedEmail: null,
      phone,
      currentCallId: callId,
      callLeads: loaded.callLeads,
      borrowerProfiles: loaded.borrowerProfiles,
    });
    logRecapEmailResolution(callId, resolution);

    if (resolution.path !== "phone_match" || !resolution.email) {
      return Response.json(
        { status: "stored_without_email", call_id: callId },
        { status: 200 },
      );
    }

    recipient = resolution.email;
    emailFromPhoneMatch = resolution.email;
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return Response.json({ error: "Email not configured" }, { status: 503 });
  }

  const resend = new Resend(resendKey);
  const html = buildRecapEmailDocument(generated.fields, name);
  const text = buildRecapPlainText(generated.fields, name);

  const { error: sendError } = await resend.emails.send(
    {
      from: "HomeLoanAgents <notifications@mail.homeloanagents.com>",
      to: [recipient],
      replyTo: "support@homeloanagents.com",
      subject: RECAP_SUBJECT,
      html,
      text,
    },
    { idempotencyKey: `call-recap/${callId}` },
  );

  if (sendError) {
    console.error("Resend send failed", sendError);
    return Response.json({ error: "Failed to send recap email" }, { status: 502 });
  }

  const sentAt = new Date().toISOString();
  const sentPatch: { recap_sent_at: string; email?: string } = { recap_sent_at: sentAt };
  if (emailFromPhoneMatch) {
    sentPatch.email = emailFromPhoneMatch;
  }
  const { error: markSentError } = await supabase
    .from("call_leads")
    .update(sentPatch)
    .eq("call_id", callId)
    .is("recap_sent_at", null);

  if (markSentError) {
    console.error("recap_sent_at update failed", markSentError);
  }

  return Response.json(
    {
      status: "sent",
      call_id: callId,
      recap_sent_at: sentAt,
    },
    { status: 200 },
  );
}

/** Loans whose borrower has this phone or email. Empty on any error, so the recap still goes. */
async function existingLoansForCaller(
  supabase: ReturnType<typeof getSupabaseAdmin>,
  phone: string | null,
  email: string | null,
): Promise<string[]> {
  if (!phoneLast10(phone) && !email) return [];
  try {
    const { data, error } = await supabase
      .from("vesta_loan_cache")
      .select("vesta_loan_id, borrowers:loan->borrowers")
      .limit(5000);
    if (error) {
      console.warn("existing loan check skipped", error.message);
      return [];
    }
    const loans: LoanBorrowers[] = (data ?? []).map((row: Record<string, unknown>) => ({
      vestaLoanId: String(row.vesta_loan_id ?? ""),
      borrowers: row.borrowers,
    }));
    return loansForCaller(phone, email, loans);
  } catch (err) {
    console.warn("existing loan check skipped", err instanceof Error ? err.message : err);
    return [];
  }
}

const PHONE_MATCH_PAGE_SIZE = 1000;
const PHONE_MATCH_MAX_PAGES = 20;

function logRecapEmailResolution(callId: string, resolution: ResolveRecapEmailResult): void {
  const phoneLast4 = resolution.phoneLast4;
  const matchCount = resolution.matchCount;
  const distinctEmailCount = resolution.distinctEmailCount;

  if (resolution.path === "phone_match") {
    console.info("call recap phone_match", {
      call_id: callId,
      source: resolution.source,
      phone_last4: phoneLast4,
      match_count: matchCount,
      distinct_email_count: distinctEmailCount,
    });
    return;
  }

  if (resolution.path === "phone_match_none") {
    console.info("call recap phone_match_none", {
      call_id: callId,
      phone_last4: phoneLast4,
      match_count: matchCount,
      distinct_email_count: distinctEmailCount,
    });
    return;
  }

  if (resolution.path === "phone_match_ambiguous") {
    console.info("call recap phone_match_ambiguous", {
      call_id: callId,
      phone_last4: phoneLast4,
      match_count: matchCount,
      distinct_email_count: distinctEmailCount,
    });
    return;
  }

  if (resolution.path === "phone_missing_or_invalid") {
    console.info("call recap stored_without_email", {
      call_id: callId,
      reason: "phone_missing_or_invalid",
      phone_last4: phoneLast4,
    });
  }
}

async function loadPhoneMatchCandidates(
  supabase: ReturnType<typeof getSupabaseAdmin>,
  last10: string,
  currentCallId: string,
): Promise<{
  error: string | null;
  callLeads: CallLeadEmailCandidate[];
  borrowerProfiles: BorrowerProfileEmailCandidate[];
}> {
  const empty = { callLeads: [], borrowerProfiles: [] };
  if (!/^\d{10}$/.test(last10)) {
    return { error: "phone match key was not 10 digits", ...empty };
  }
  const last4 = last10.slice(-4);

  // Last-4 narrows the read. resolveRecapEmail keeps only an exact last-10 match.
  const leads = await loadPages(
    (from, to) =>
      supabase
        .from("call_leads")
        .select("id, call_id, phone, email")
        .not("email", "is", null)
        .not("phone", "is", null)
        .neq("call_id", currentCallId)
        .ilike("phone", `%${last4}%`)
        .order("id", { ascending: true })
        .range(from, to),
  );
  if ("error" in leads) {
    return { error: leads.error, ...empty };
  }

  const profiles = await loadPages(
    (from, to) =>
      supabase
        .from("borrower_profiles")
        .select("id, phone, email")
        .not("email", "is", null)
        .not("phone", "is", null)
        .ilike("phone", `%${last4}%`)
        .order("id", { ascending: true })
        .range(from, to),
  );
  if ("error" in profiles) {
    return { error: profiles.error, ...empty };
  }

  return {
    error: null,
    callLeads: leads.rows.map((row) => ({
      callId: String(row.call_id ?? ""),
      phone: row.phone == null ? null : String(row.phone),
      email: row.email == null ? null : String(row.email),
    })),
    borrowerProfiles: profiles.rows.map((row) => ({
      phone: row.phone == null ? null : String(row.phone),
      email: row.email == null ? null : String(row.email),
    })),
  };
}

async function loadPages(
  fetchPage: (
    from: number,
    to: number,
  ) => PromiseLike<{ data: Record<string, unknown>[] | null; error: { message: string } | null }>,
): Promise<{ rows: Record<string, unknown>[] } | { error: string }> {
  const rows: Record<string, unknown>[] = [];
  for (let page = 0; page < PHONE_MATCH_MAX_PAGES; page += 1) {
    const from = page * PHONE_MATCH_PAGE_SIZE;
    const { data, error } = await fetchPage(from, from + PHONE_MATCH_PAGE_SIZE - 1);
    if (error) {
      return { error: error.message };
    }
    const batch = data ?? [];
    rows.push(...batch);
    if (batch.length < PHONE_MATCH_PAGE_SIZE) {
      return { rows };
    }
  }
  return { error: "phone match candidate page limit reached" };
}