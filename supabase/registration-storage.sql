-- Run in Supabase SQL Editor before enabling the new registration handler.
begin;
create table if not exists public.ffb_registrations (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 1 and 100),
 email text not null check (char_length(email) between 3 and 254),
 phone text not null check (char_length(phone) between 1 and 30),
 resource_consent boolean not null check (resource_consent),
 email_consent boolean not null,
 sms_consent boolean not null,
 consent_version text not null,
 created_at timestamptz not null default now(),
 admin_notified_at timestamptz,
 welcome_sent_at timestamptz
);
alter table public.ffb_registrations enable row level security;
revoke all on public.ffb_registrations from public, anon, authenticated;
grant select, insert, update on public.ffb_registrations to service_role;
commit;