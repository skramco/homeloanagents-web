-- Inbound texts Twilio forwards for the HomeLoanAgents number.
-- Access: service role only (RLS enabled, no policies).
-- lead_id matches public.call_leads (the voice-agent leads table) by phone in the app.

create table if not exists public.inbound_sms (
  id uuid primary key default gen_random_uuid(),
  message_sid text not null unique,
  from_phone text not null,
  to_phone text not null,
  body text not null default '',
  media_urls text[] not null default '{}',
  lead_id uuid references public.call_leads (id) on delete set null,
  received_at timestamptz not null default now()
);

create index if not exists inbound_sms_received_at_idx on public.inbound_sms (received_at desc);
create index if not exists inbound_sms_lead_id_idx on public.inbound_sms (lead_id) where lead_id is not null;

alter table public.inbound_sms enable row level security;

revoke all on table public.inbound_sms from anon, authenticated;
grant select, insert, update, delete on table public.inbound_sms to service_role;

comment on table public.inbound_sms is
  'Inbound Twilio SMS; written by homeloanagents-web webhook (service role). No public policies.';
