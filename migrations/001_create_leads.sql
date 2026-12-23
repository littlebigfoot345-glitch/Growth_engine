create table if not exists leads (
  id uuid primary key,
  kind text not null,
  name text,
  email text not null,
  company text,
  team_size text,
  bottleneck text,
  preferred_window text,
  checklist_payload jsonb,
  top_workflow text,
  top_score integer,
  guardrail_count integer,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  referrer text,
  landing_path text,
  ip_hash text,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_email_idx on leads (email);
create index if not exists leads_ip_hash_created_idx on leads (ip_hash, created_at desc);
