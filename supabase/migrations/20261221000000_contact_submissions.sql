-- Smotiva website contact-form submissions.
-- Written only by the Vercel serverless endpoint using the service-role key.
-- RLS is enabled with no public policies, so anon/authenticated clients
-- cannot read or write enquiries.
create table if not exists public.contact_submissions (
  id uuid primary key,
  idempotency_key text not null unique,
  name text not null,
  email text not null,
  phone text,
  company text,
  service text,
  subject text,
  message text not null,
  delivery_status text not null default 'pending'
    check (delivery_status in ('pending', 'delivered', 'failed')),
  email_provider text,
  provider_message_id text,
  submitted_at timestamptz not null default now(),
  delivered_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists contact_submissions_submitted_at_idx
  on public.contact_submissions (submitted_at desc);
create index if not exists contact_submissions_delivery_status_idx
  on public.contact_submissions (delivery_status);

alter table public.contact_submissions enable row level security;
