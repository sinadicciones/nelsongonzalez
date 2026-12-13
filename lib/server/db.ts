import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { env } from "./env";

let _sql: NeonQueryFunction<false, false> | null = null;
let _schema: Promise<void> | null = null;

export function db() {
  if (!env.databaseUrl) throw new Error("DATABASE_URL no configurada");
  _sql ??= neon(env.databaseUrl);
  return _sql;
}

const SCHEMA = [
  `create table if not exists subscribers (
    id bigserial primary key,
    email text not null unique,
    name text,
    interests text[] not null default '{}',
    status text not null default 'pending',
    confirm_hash text,
    confirm_sent_at timestamptz,
    unsub_token text not null,
    consent_text text not null,
    consent_at timestamptz not null default now(),
    confirmed_at timestamptz,
    unsubscribed_at timestamptz,
    last_marketing_at timestamptz,
    source text,
    variant text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`,
  `create table if not exists flow_runs (
    id bigserial primary key,
    email text not null,
    flow text not null,
    ref text not null default '',
    status text not null default 'scheduled',
    scheduled_for timestamptz not null,
    sent_at timestamptz,
    resend_id text,
    attempts int not null default 0,
    last_error text,
    created_at timestamptz not null default now(),
    unique (email, flow, ref)
  )`,
  `create index if not exists flow_runs_due on flow_runs (scheduled_for) where status = 'scheduled'`,
  `create table if not exists bookings (
    id bigserial primary key,
    token text not null unique,
    email text not null,
    name text not null,
    company text,
    role text,
    preferred text,
    message text,
    status text not null default 'started',
    reminder_consent boolean not null default false,
    created_at timestamptz not null default now(),
    completed_at timestamptz
  )`,
  `create table if not exists email_log (
    id bigserial primary key,
    email text not null,
    flow text not null,
    subject text,
    variant text,
    resend_id text,
    status text not null,
    created_at timestamptz not null default now()
  )`,
  `create table if not exists email_events (
    id bigserial primary key,
    svix_id text unique,
    type text not null,
    resend_id text,
    email text,
    created_at timestamptz not null default now()
  )`,
  `create table if not exists rate_events (
    id bigserial primary key,
    key text not null,
    created_at timestamptz not null default now()
  )`,
  `create index if not exists rate_events_key on rate_events (key, created_at)`,
  `create table if not exists events (
    id bigserial primary key,
    sid text not null,
    name text not null,
    path text,
    variant text,
    props jsonb,
    created_at timestamptz not null default now()
  )`,
  `create index if not exists events_name_time on events (name, created_at)`,
  `create index if not exists events_sid on events (sid)`,
  `create table if not exists assistant_log (
    id bigserial primary key,
    created_at timestamptz not null default now(),
    status text not null,
    model text,
    input_tokens int not null default 0,
    output_tokens int not null default 0,
    cache_read_tokens int not null default 0,
    cache_write_tokens int not null default 0
  )`,
  `create index if not exists assistant_log_time on assistant_log (created_at)`,
  `create table if not exists leads (
    id bigserial primary key,
    token text not null unique,
    modality text not null,
    name text not null,
    email text not null,
    company text not null,
    role text,
    phone text,
    website text,
    industry text,
    audience text,
    team text,
    need text not null,
    challenge text,
    goal text,
    timeline text,
    budget text,
    work_mode text,
    consent_text text not null,
    consent_at timestamptz not null default now(),
    status text not null default 'nuevo',
    variant text,
    created_at timestamptz not null default now(),
    booked_at timestamptz
  )`,
  `create index if not exists leads_created on leads (created_at)`,
  `alter table leads add column if not exists reminder_consent boolean not null default false`,
  `create table if not exists diagnoses (
    id bigserial primary key,
    token text not null unique,
    answers jsonb not null,
    report jsonb not null,
    model text,
    created_at timestamptz not null default now(),
    sent_at timestamptz
  )`,
  `create table if not exists geo_audits (
    id bigserial primary key,
    token text not null unique,
    input jsonb not null,
    scan jsonb not null,
    answers jsonb not null default '[]',
    report jsonb,
    created_at timestamptz not null default now(),
    sent_at timestamptz
  )`,
  `create table if not exists prospects (
    id bigserial primary key,
    url text not null,
    domain text not null,
    contact_name text,
    contact_email text,
    notes text,
    fingerprint jsonb not null,
    analysis jsonb,
    email jsonb,
    credits int not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`,
  `create index if not exists prospects_created on prospects (created_at)`,
];

/** Crea las tablas si no existen (idempotente, una vez por instancia). */
export function ensureSchema() {
  _schema ??= (async () => {
    const sql = db();
    for (const q of SCHEMA) await sql.query(q);
  })().catch((e) => {
    _schema = null;
    throw e;
  });
  return _schema;
}
