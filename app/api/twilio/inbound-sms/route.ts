import { Resend } from "resend";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import {
  EMPTY_TWIML,
  INBOUND_SMS_FROM,
  INBOUND_SMS_TO,
  matchLeadByPhone,
  normalizeE164,
  parseFormBody,
  receiveInboundSms,
  type InboundSmsInsert,
  type LeadCandidate,
} from "@/lib/webhooks/inboundSms";
import { checkTwilioSignature, publicWebhookUrl } from "@/lib/webhooks/twilioSignature";

export const runtime = "nodejs";

const LEAD_MATCH_LIMIT = 200;

export async function POST(request: Request) {
  const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  if (!authToken) {
    return Response.json({ error: "Webhook not configured" }, { status: 503 });
  }

  const params = parseFormBody(await request.text());
  const checked = checkTwilioSignature({
    authToken,
    signature: request.headers.get("x-twilio-signature"),
    url: publicWebhookUrl(request),
    params,
  });
  if (!checked.ok) {
    const error = checked.status === 503 ? "Webhook not configured" : "Invalid signature";
    return Response.json({ error }, { status: checked.status });
  }

  const result = await receiveInboundSms(params, {
    findLead,
    insert: insertInboundSms,
    sendEmail,
    logError: (message, error) => {
      console.error(message, error);
    },
  });

  if (result.status !== 200 || !result.twiml) {
    return Response.json({ error: result.error ?? "Request failed" }, { status: result.status });
  }

  return new Response(result.twiml || EMPTY_TWIML, {
    status: 200,
    headers: { "Content-Type": "text/xml" },
  });
}

async function findLead(fromPhone: string): Promise<LeadCandidate | null> {
  const e164 = normalizeE164(fromPhone);
  if (!e164) {
    return null;
  }
  const last4 = e164.replace(/\D/g, "").slice(-4);
  if (last4.length < 4) {
    return null;
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("call_leads")
    .select("id, phone, name, email, created_at")
    .not("phone", "is", null)
    .ilike("phone", `%${last4}%`)
    .order("created_at", { ascending: false })
    .limit(LEAD_MATCH_LIMIT);

  if (error) {
    throw new Error(error.message);
  }

  return matchLeadByPhone(fromPhone, (data ?? []) as LeadCandidate[]);
}

async function insertInboundSms(row: InboundSmsInsert): Promise<"inserted" | "duplicate"> {
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("inbound_sms").insert(row);
  if (!error) {
    return "inserted";
  }
  if (error.code === "23505") {
    return "duplicate";
  }
  throw new Error(error.message);
}

async function sendEmail(message: { subject: string; text: string }): Promise<void> {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    throw new Error("RESEND_API_KEY is not set");
  }
  const resend = new Resend(resendKey);
  const { error } = await resend.emails.send({
    from: INBOUND_SMS_FROM,
    to: [INBOUND_SMS_TO],
    subject: message.subject,
    text: message.text,
  });
  if (error) {
    throw error;
  }
}
